import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules: CurriculumModule[] = buildRichCourseModules('Dockerfile', 'simulated', [
  {
    id: 'docker-m1-foundations',
    title: 'Module 1: Beginner Foundations',
    description: 'Images vs containers, Dockerfile layer anatomy, base image selection, COPY vs ADD, and build context ignore rules.',
    topics: [
      {
        id: 'docker-basic',
        title: 'Containers, Images & First Dockerfile',
        chapterTitle: 'OCI Image Layers & Build Basics',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Immutable image layers', 'Copy-on-write containers', 'WORKDIR ordering', 'Dependency cache layering'],
        shortSummary: 'Package applications cleanly into layered OCI images by ordering stable dependency installs ahead of volatile source edits.',
        whyImportant: 'Proper layer ordering turns 3-minute rebuilds into sub-second incremental updates while eliminating works-on-my-machine drift.',
        realWorldUse: 'Standardized Node, Python, and Go microservice builds from laptop through CI to production clusters.',
        explanation: [
          'A container image stacks read-only filesystem layers plus runtime metadata, while running containers add one thin writable layer.',
          'Whenever an instruction changes, Docker invalidates its cache and rebuilds every instruction below it.'
        ],
        howItWorks: 'Copy dependency manifests first, run installs cleanly, and copy application source code last.',
        syntax: 'FROM node:22-alpine\nWORKDIR /app\nCOPY . .\nCMD ["node", "server.js"]',
        keyRules: [
          'Pin explicit minor/patch base tags rather than floating :latest.',
          'Order steps from least-frequently changed to most-frequently changed.',
          'Use WORKDIR instead of chaining fragile cd instructions.'
        ],
        commonMistakes: [
          'Using FROM node:latest exposes builds to silent breaking major upgrades.',
          'Copying all source files before npm ci rebuilds every package on a single line change.'
        ],
        terminology: [
          { term: 'Image Layer', definition: 'Read-only filesystem diff committed by Dockerfile instructions such as RUN or COPY.' },
          { term: 'WORKDIR', definition: 'Persistent active working folder created automatically if missing.' }
        ],
        code: `FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm ci --omit=dev
COPY src/ ./src/
CMD ["node", "src/server.js"]`,
        expectedOutput: 'Image built: sha256:9f2a4c8d (6 layers cached)',
        lineByLine: [
          { line: 'FROM node:22-alpine', explanation: 'Selects deterministic slim Node runtime.' },
          { line: 'COPY package.json ./', explanation: 'Anchors dependency manifest before source copy.' },
          { line: 'RUN npm ci --omit=dev', explanation: 'Installs production packages inside cached layer.' }
        ],
        exercise: {
          title: 'Build Cache Layer Ordering',
          question: 'Set WORKDIR /srv between FROM alpine:3.20 and CMD ["sh", "-c", "echo ready"].',
          requirements: ['Add WORKDIR /srv', 'Keep JSON array CMD'],
          starterCode: 'FROM alpine:3.20\n\nCMD ["sh", "-c", "echo ready"]',
          hint: 'Insert WORKDIR /srv on line 2.',
          testCases: [{ input: '', expectedOutput: 'ready' }],
          solutionCode: `FROM alpine:3.20
WORKDIR /srv
CMD ["sh", "-c", "echo ready"]`,
          solutionExplanation: 'Sets persistent working directory cleanly prior to execution.'
        },
        mcqs: [
          { q: 'What happens when two containers boot from the same image?', opts: ['Share writable disk', 'Share read-only base layers and isolate separate writable upper layers', 'Duplicate full disk size', 'Fail port binding'], ans: 1, exp: 'OverlayFS shares read-only base blobs cleanly.' },
          { q: 'Why copy package.json and run npm ci BEFORE COPY src/?', opts: ['npm requirement', 'Prevents source code edits from busting the dependency install cache', 'Shrinks Alpine OS', 'Blocks directories'], ans: 1, exp: 'Cache busting cascades downward.' },
          { q: 'Which instruction sets and creates an active directory persistently?', opts: ['CD /app', 'WORKDIR /app', 'RUN cd /app', 'DIR /app'], ans: 1, exp: 'WORKDIR applies across subsequent steps.' },
          { q: 'Why avoid FROM python:latest in production?', opts: ['Debug symbols', 'Silent upstream bumps break builds unpredictably', 'Blocks multi-stage', 'Throttles registry'], ans: 1, exp: 'Explicit tags enforce repeatability.' },
          { q: 'How does RUN differ from CMD?', opts: ['CMD runs during build', 'RUN commits build-time image layers; CMD sets default container startup', 'Both run on start only', 'CMD snapshots RAM'], ans: 1, exp: 'RUN runs during docker build; CMD launches runtime.' }
        ],
        relatedTopicIds: ['docker-layers-ignore', 'docker-multistage']
      },
      {
        id: 'docker-layers-ignore',
        title: 'Layer Caching & .dockerignore',
        chapterTitle: 'Build Context Hygiene & Speed',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['.dockerignore rules', 'Secret exclusion (.env/.git)', 'Single-layer apt cleanup', '--no-cache-dir flags'],
        shortSummary: 'Shrink build contexts and block local .env leaks with .dockerignore while cleaning package caches in the same RUN step.',
        whyImportant: 'Files removed in a later RUN line stay embedded inside earlier immutable image layers.',
        realWorldUse: 'Accelerating CI uploads and keeping macOS native host node_modules out of Linux containers.',
        explanation: [
          'Before building line 1, the CLI archives and transmits the build context directory filtered by .dockerignore.',
          'Always chain update, install, and cache cleanup inside ONE RUN instruction so temporary indexes never bloat image layers.'
        ],
        howItWorks: 'List .git, node_modules, .env*, and build folders in .dockerignore alongside single-RUN package installs.',
        syntax: '# .dockerignore\n.git\nnode_modules\n.env*\ndist/',
        keyRules: [
          'Maintain a .dockerignore alongside every Dockerfile.',
          'Chain apt-get update && apt-get install && rm -rf /var/lib/apt/lists/* in one RUN.',
          'Pass --no-cache-dir to pip and --no-cache to apk.'
        ],
        commonMistakes: [
          'Deleting temporary installer tarballs in a second RUN instruction keeps bloated bytes inside layer 1.',
          'Separating RUN apt-get update causes stale cache 404 failures.'
        ],
        terminology: [
          { term: 'Build Context', definition: 'Local folder sent to BuildKit when invoking docker build .' },
          { term: '.dockerignore', definition: 'Exclusion manifest stripping local secrets, VCS history, and host vendor artifacts.' }
        ],
        code: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .`,
        expectedOutput: 'Context sent: 4.2KB (excluded .git, .env, __pycache__)',
        lineByLine: [
          { line: 'COPY requirements.txt .', explanation: 'Copies minimal Python manifest.' },
          { line: 'RUN pip install --no-cache-dir -r requirements.txt', explanation: 'Installs packages without caching downloaded wheels inside the layer.' }
        ],
        exercise: {
          title: 'Clean Pip Installation',
          question: 'Complete RUN pip install --no-cache-dir -r requirements.txt on python:3.12-slim.',
          requirements: ['Use --no-cache-dir', 'Install requirements.txt'],
          starterCode: 'FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN ',
          hint: 'Run pip install --no-cache-dir -r requirements.txt.',
          testCases: [{ input: '', expectedOutput: 'Installed requirements cleanly without wheel cache' }],
          solutionCode: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt`,
          solutionExplanation: 'Prevents wheel archives from consuming layer bytes needlessly.'
        },
        mcqs: [
          { q: 'Why does RUN rm /tmp/pkg.tgz in a DIFFERENT RUN line NOT reduce image size?', opts: ['rm fails', 'Previous layers stay immutable; deletions add whiteout entries only', 'tmp shrinks itself', 'Auto-deleted'], ans: 1, exp: 'Clean temporary archives within the same RUN command.' },
          { q: 'What security risk comes from missing .env in .dockerignore?', opts: ['Exposes SSH', 'Bakes local API secrets permanently into image history', 'Breaks TLS', 'Corrupts WORKDIR'], ans: 1, exp: 'COPY . . uploads unignored secrets.' },
          { q: 'Why chain apt-get update && apt-get install together?', opts: ['apt crashes', 'Prevents stale cached package indexes from returning 404 errors', 'Zero bandwidth', 'Parallel installs'], ans: 1, exp: 'Keep index refresh paired with package installation.' },
          { q: 'When does Docker upload build context?', opts: ['Only on COPY . .', 'At the start of docker build (filtered by .dockerignore)', 'After all RUN steps', 'Linux skips it'], ans: 1, exp: 'Context uploads before Dockerfile execution starts.' },
          { q: 'What does pip install --no-cache-dir avoid?', opts: ['Installing wheels', 'Storing downloaded wheel archives inside the layer', 'Upgrading pip', 'TLS verification'], ans: 1, exp: 'Keeps Python runtime layers trim.' }
        ],
        relatedTopicIds: ['docker-basic', 'docker-copy-base']
      },
      {
        id: 'docker-copy-base',
        title: 'COPY vs ADD & Base Image Selection',
        chapterTitle: 'Slim, Alpine & Distroless Trade-offs',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['COPY vs ADD semantics', 'glibc vs Alpine musl', 'Distroless attack surface', 'COPY --chown optimization'],
        shortSummary: 'Choose slim, Alpine, or Distroless base images wisely and assign ownership cleanly using COPY --chown.',
        whyImportant: 'Blindly picking Alpine breaks prebuilt glibc Python wheels, while RUN chown duplicates every copied file in a second layer.',
        realWorldUse: 'Running Distroless static binaries for Go/Rust and Debian slim for Python ML workloads.',
        explanation: [
          'COPY explicitly transfers local artifacts without ADD tarball/URL side effects.',
          'Assigning ownership via COPY --chown avoids copying every file again inside a subsequent RUN chown layer.'
        ],
        howItWorks: 'Match glibc/musl needs to runtime requirements and pass --chown directly on COPY.',
        syntax: 'COPY --chown=nonroot:nonroot ./bin/api /usr/local/bin/api',
        keyRules: [
          'Prefer COPY over ADD unless explicitly unpacking verified local tar archives.',
          'Pick Debian -slim for glibc binaries; pick Distroless or Alpine for static Go/Rust.',
          'Use COPY --chown=uid:gid instead of separate RUN chown -R.'
        ],
        commonMistakes: [
          'Running RUN chown -R after COPY doubles image storage for those files.',
          'Using Alpine for pandas/numpy forces slow C compilation due to musl libc.'
        ],
        terminology: [
          { term: 'Distroless', definition: 'Minimal production runtime image omitting shells, package managers, and unused tools.' },
          { term: 'COPY --chown', definition: 'Flag assigning file ownership metadata inline during layer creation.' }
        ],
        code: `FROM gcr.io/distroless/static-debian12:nonroot
COPY --chown=nonroot:nonroot server /server
ENTRYPOINT ["/server"]`,
        expectedOutput: 'Distroless runtime active (size=2.4MB, shell=none)',
        lineByLine: [
          { line: 'FROM gcr.io/distroless/static-debian12:nonroot', explanation: 'Pulls shell-less non-root static runtime.' },
          { line: 'COPY --chown=nonroot:nonroot server /server', explanation: 'Sets non-root ownership without duplicating layers.' }
        ],
        exercise: {
          title: 'Single-Layer Ownership Copy',
          question: 'Copy app.bin into /app/app.bin owned by 1001:1001 via COPY --chown.',
          requirements: ['Use COPY --chown=1001:1001', 'Preserve source and dest paths'],
          starterCode: 'FROM debian:bookworm-slim\nCOPY  app.bin /app/app.bin',
          hint: 'Insert --chown=1001:1001 after COPY.',
          testCases: [{ input: '', expectedOutput: 'Copied app.bin owned by 1001:1001 in single layer' }],
          solutionCode: `FROM debian:bookworm-slim
COPY --chown=1001:1001 app.bin /app/app.bin`,
          solutionExplanation: 'Avoids copy-on-write duplication created by separate chown layers.'
        },
        mcqs: [
          { q: 'Why choose COPY over ADD for ordinary files?', opts: ['ADD skips folders', 'COPY is explicit with zero auto-untar or network surprises', 'ADD disables caching', 'COPY zips files'], ans: 1, exp: 'Predictable copying improves security clarity.' },
          { q: 'Why does COPY --chown save disk over RUN chown -R?', opts: ['Skips subdirs', 'RUN chown duplicates modified files into a fresh layer via copy-on-write', '--chown drops metadata', 'Runs unbuffered'], ans: 1, exp: 'Inline chown avoids double storage.' },
          { q: 'Why can python:3.12-alpine build numpy/pandas slower than slim?', opts: ['Blocks pip', 'musl libc misses prebuilt glibc manylinux wheels, forcing source compilation', 'Lacks DNS', 'slim bundles numpy'], ans: 1, exp: 'Standard wheels target glibc.' },
          { q: 'What defense does Distroless add?', opts: ['TLS firewall', 'Removes /bin/sh and curl/apk tools from production runtime', 'Auto root rotation', 'RAM encryption'], ans: 1, exp: 'Zero shell hinders post-exploit tool abuse.' },
          { q: 'Which libc library powers Debian slim images?', opts: ['musl', 'glibc', 'uClibc', 'bionic'], ans: 1, exp: 'Debian ships GNU glibc.' }
        ],
        relatedTopicIds: ['docker-layers-ignore', 'docker-multistage']
      },
      {
        id: 'docker-cmd-entrypoint',
        title: 'CMD vs ENTRYPOINT & Signal Handling',
        chapterTitle: 'Exec Form, PID 1 & Graceful Shutdown',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['JSON exec array form', 'PID 1 SIGTERM behavior', 'Combining ENTRYPOINT + CMD', 'exec "$@" scripts'],
        shortSummary: 'Launch processes cleanly as PID 1 using exec JSON arrays so SIGTERM drains connections without 10-second SIGKILL delays.',
        whyImportant: 'Shell form CMD node app.js spawns /bin/sh as PID 1, swallowing SIGTERM until forced SIGKILL hits.',
        realWorldUse: 'Zero-downtime Kubernetes rolling upgrades and clean HTTP request draining.',
        explanation: [
          'Exec array notation ["node", "server.js"] invokes your binary directly as PID 1 without an intermediate shell wrapper.',
          'Pairing ENTRYPOINT for the executable and CMD for default flags lets docker run overrides pass cleanly.'
        ],
        howItWorks: 'Write both ENTRYPOINT and CMD as JSON string arrays, and terminate wrapper scripts with exec "$@".',
        syntax: 'ENTRYPOINT ["./service"]\nCMD ["--port", "8080"]',
        keyRules: [
          'Always prefer JSON exec arrays over bare shell commands.',
          'Use ENTRYPOINT for the fixed binary and CMD for overridable arguments.',
          'Finish custom entrypoint.sh scripts with exec "$@".'
        ],
        commonMistakes: [
          'Shell form CMD runs /bin/sh -c and breaks graceful shutdown signals.',
          'Using exec-form ["echo", "$VAR"] without sh -c does not expand $VAR.'
        ],
        terminology: [
          { term: 'Exec Form', definition: 'JSON string-array invocation executing directly via execve without /bin/sh.' },
          { term: 'exec "$@"', definition: 'Shell idiom replacing sh PID 1 with the target runtime process.' }
        ],
        code: `FROM node:22-alpine
WORKDIR /app
COPY server.js .
ENTRYPOINT ["node", "server.js"]
CMD ["--port=8080"]`,
        expectedOutput: 'PID 1 = node server.js --port=8080 (SIGTERM ready)',
        lineByLine: [
          { line: 'ENTRYPOINT ["node", "server.js"]', explanation: 'Fixes node executable as PID 1.' },
          { line: 'CMD ["--port=8080"]', explanation: 'Supplies default overridable CLI flags.' }
        ],
        exercise: {
          title: 'Exec-Form Startup Contract',
          question: 'Set ENTRYPOINT ["/usr/bin/env"] and CMD ["python3", "-m", "http.server"] in JSON exec form.',
          requirements: ['JSON arrays on ENTRYPOINT and CMD', 'Exact argument order'],
          starterCode: 'FROM python:3.12-slim\nENTRYPOINT \nCMD ',
          hint: 'Double-quote each element inside [...] brackets.',
          testCases: [{ input: '', expectedOutput: 'Serving HTTP on 0.0.0.0 port 8000' }],
          solutionCode: `FROM python:3.12-slim
ENTRYPOINT ["/usr/bin/env"]
CMD ["python3", "-m", "http.server"]`,
          solutionExplanation: 'Executes Python directly as PID 1 with cleanly overridable flags.'
        },
        mcqs: [
          { q: 'Why does CMD ["node", "server.js"] handle SIGTERM promptly?', opts: ['Faster JSON', 'Exec form promotes node to PID 1 directly rather than burying it under /bin/sh -c', 'Disables sockets', 'Adds watchers'], ans: 1, exp: '/bin/sh fails to forward signals cleanly.' },
          { q: 'With ENTRYPOINT ["./app"] and CMD ["--dev"], what runs on docker run img --prod?', opts: ['Both flags', '["./app", "--prod"]', 'Replaces ENTRYPOINT', 'Flag error'], ans: 1, exp: 'Runtime CLI args replace CMD only.' },
          { q: 'Why end entrypoint.sh with exec "$@"?', opts: ['Saves ENV', 'Replaces sh PID 1 with the target app binary', 'Logs args', 'Backgrounds task'], ans: 1, exp: 'Ensures signals reach your app directly.' },
          { q: 'What happens if multiple CMD lines appear?', opts: ['All run', 'Only the final CMD persists', 'Build crashes', 'Parallel execution'], ans: 1, exp: 'Last instruction overrides earlier CMD.' },
          { q: 'Does CMD ["echo", "$HOME"] expand $HOME natively?', opts: ['Yes', 'No, exec form skips shell interpolation unless wrapping sh -c', 'With ENV only', 'On Alpine only'], ans: 1, exp: 'No shell runs without explicitly invoking sh -c.' }
        ],
        relatedTopicIds: ['docker-basic', 'docker-health-logs']
      },
      {
        id: 'docker-env-args',
        title: 'ARG vs ENV & Build-Time Configuration',
        chapterTitle: 'Build Variables vs Runtime Config',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Build-time ARG scope', 'Runtime ENV persistence', 'Pre-FROM ARG reset', 'Leak-free BuildKit secrets'],
        shortSummary: 'Distinguish ephemeral build-time ARGs from runtime ENVs and keep private tokens out of image metadata.',
        whyImportant: 'ARG and ENV values stay visible in docker history; passing secrets via --build-arg leaks credentials permanently.',
        realWorldUse: 'Injecting release SHAs during CI builds while loading private npm/pip tokens via BuildKit secret mounts.',
        explanation: [
          'ARG applies only during docker build (and resets after each FROM line unless redeclared), while ENV persists into runtime containers.',
          'Never store secrets inside ARG or ENV; use RUN --mount=type=secret for temporary authenticated steps.'
        ],
        howItWorks: 'Declare ARG defaults cleanly, promote non-secret metadata into ENV, and mount build credentials via BuildKit secrets.',
        syntax: 'ARG APP_VERSION=1.0.0\nENV RELEASE_TAG=$APP_VERSION',
        keyRules: [
          'Keep secrets strictly out of ARG and ENV.',
          'Redeclare pre-FROM ARGs after FROM whenever needed inside stage steps.',
          'Use docker build --secret alongside --mount=type=secret for private registries.'
        ],
        commonMistakes: [
          'Passing --build-arg NPM_TOKEN=xxx exposes secrets via docker image history.',
          'Referencing pre-FROM ARGs inside RUN without re-declaring ARG NAME.'
        ],
        terminology: [
          { term: 'ARG', definition: 'Build-only variable injected via --build-arg and discarded from final runtime containers.' },
          { term: 'ENV', definition: 'Persistent environment setting baked into image config and inherited at runtime.' }
        ],
        code: `FROM node:22-alpine
ARG APP_VERSION=1.0.0
ENV APP_VERSION=\${APP_VERSION}
CMD ["node", "-e", "console.log('ver=' + process.env.APP_VERSION)"]`,
        expectedOutput: 'ver=1.0.0',
        lineByLine: [
          { line: 'ARG APP_VERSION=1.0.0', explanation: 'Defines build-time overrideable default.' },
          { line: 'ENV APP_VERSION=${APP_VERSION}', explanation: 'Persists version metadata into runtime.' }
        ],
        exercise: {
          title: 'Promote Build SHA to Runtime',
          question: 'Declare ENV GIT_SHA=$BUILD_SHA after ARG BUILD_SHA=local so CMD prints "sha=local".',
          requirements: ['Define ENV GIT_SHA=$BUILD_SHA', 'Preserve CMD output'],
          starterCode: 'FROM alpine:3.20\nARG BUILD_SHA=local\n\nCMD ["sh", "-c", "echo sha=$GIT_SHA"]',
          hint: 'Insert ENV GIT_SHA=$BUILD_SHA on line 3.',
          testCases: [{ input: '', expectedOutput: 'sha=local' }],
          solutionCode: `FROM alpine:3.20
ARG BUILD_SHA=local
ENV GIT_SHA=$BUILD_SHA
CMD ["sh", "-c", "echo sha=$GIT_SHA"]`,
          solutionExplanation: 'Persists build-time metadata explicitly into container runtime environment.'
        },
        mcqs: [
          { q: 'Which persists inside containers launched via docker run?', opts: ['ARG', 'ENV', 'LABEL only', 'FROM'], ans: 1, exp: 'ENV becomes part of the runtime environment.' },
          { q: 'Why NEVER pass private tokens via ARG or ENV?', opts: ['64-byte cap', 'Plaintext values linger in docker image history metadata', 'Mac-only encryption', 'Drops lowercase'], ans: 1, exp: 'Any image puller can inspect build args and ENV.' },
          { q: 'What happens to an ARG declared BEFORE FROM?', opts: ['Becomes ENV', 'Falls out of scope after FROM unless re-declared inside the stage', 'Global across stages', 'Syntax error'], ans: 1, exp: 'Re-declare ARG NAME inside the stage.' },
          { q: 'Which feature exposes private build credentials safely without committing layers?', opts: ['ADD --secret', 'RUN --mount=type=secret', 'ARG --hidden', 'ENV --mask'], ans: 1, exp: 'Tmpfs secret mounts vanish once RUN ends.' },
          { q: 'Can docker run -e KEY=new override baked ENV KEY=old?', opts: ['Immutable', 'Yes, runtime -e overrides baked defaults', 'Numeric only', 'Privileged only'], ans: 1, exp: 'Baked ENV serves as overridable defaults.' }
        ],
        relatedTopicIds: ['docker-buildkit-mounts', 'docker-multistage']
      }
    ]
  },
  {
    id: 'docker-m2-core',
    title: 'Module 2: Core Container Architecture & Lifecycle',
    description: 'Multi-stage builds, non-root hardening, healthchecks, persistent volumes, and OCI ports/metadata.',
    topics: [
      {
        id: 'docker-multistage',
        title: 'Multi-Stage Builds & Minimal Images',
        chapterTitle: 'Separating Build Toolchains from Runtime',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Named AS builder stages', 'COPY --from=builder', '--target CI stages', 'Static binary linking'],
        shortSummary: 'Compile heavy toolchains in builder stages while shipping tiny production artifacts cleanly via COPY --from=builder.',
        whyImportant: 'Slashes image footprints from gigabytes to tens of megabytes and eliminates compilers from production containers.',
        realWorldUse: 'Building Go, Rust, Next.js standalone, and Java containers cleanly across CI.',
        explanation: [
          'Multiple FROM blocks define independent filesystem stages within one cohesive Dockerfile.',
          'Only the final FROM stage becomes the published image, leaving compilers, header files, and tests behind.'
        ],
        howItWorks: 'Name the build stage AS builder and selectively pull compiled binaries with COPY --from=builder.',
        syntax: 'FROM golang:1.23 AS builder\nRUN go build -o /out/app .\nFROM alpine:3.20\nCOPY --from=builder /out/app /app',
        keyRules: [
          'Name builder stages clearly with AS builder instead of fragile numeric --from=0.',
          'Use docker build --target test in CI to inspect or verify intermediate stages.',
          'Compile static binaries (CGO_ENABLED=0) when targeting minimal Alpine or Distroless scratch images.'
        ],
        commonMistakes: [
          'Shipping GCC, Node SDKs, and devDependencies into production containers.',
          'Assuming ENV variables set inside builder transfer automatically to runtime stages.'
        ],
        terminology: [
          { term: 'Multi-Stage Build', definition: 'Single Dockerfile containing multiple FROM targets to separate build dependencies from runtime.' },
          { term: 'CGO_ENABLED=0', definition: 'Go compiler setting generating fully self-contained static binaries.' }
        ],
        code: `FROM golang:1.23-alpine AS builder
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 go build -o /app/api ./cmd/api

FROM alpine:3.20
RUN adduser -D -u 10001 appuser
USER appuser
COPY --from=builder /app/api /usr/local/bin/api
ENTRYPOINT ["api"]`,
        expectedOutput: 'Multi-stage runtime built: 14.2MB (builder SDK excluded)',
        lineByLine: [
          { line: 'FROM golang:1.23-alpine AS builder', explanation: 'Provides complete Go SDK inside temporary builder.' },
          { line: 'COPY --from=builder /app/api /usr/local/bin/api', explanation: 'Transfers strictly the compiled binary across stage boundaries.' }
        ],
        exercise: {
          title: 'Cross-Stage Artifact Copy',
          question: 'Transfer /out/worker from builder stage into /usr/local/bin/worker cleanly.',
          requirements: ['Use COPY --from=builder', 'Preserve target path'],
          starterCode: 'FROM rust:1.80 AS builder\nRUN cp /bin/true /out/worker\nFROM debian:bookworm-slim\nCOPY \nENTRYPOINT ["worker"]',
          hint: 'Complete COPY --from=builder /out/worker /usr/local/bin/worker.',
          testCases: [{ input: '', expectedOutput: 'Transferred /out/worker across stages' }],
          solutionCode: `FROM rust:1.80 AS builder
RUN cp /bin/true /out/worker
FROM debian:bookworm-slim
COPY --from=builder /out/worker /usr/local/bin/worker
ENTRYPOINT ["worker"]`,
          solutionExplanation: 'Excludes Rust compiler toolchain from final production image.'
        },
        mcqs: [
          { q: 'What happens to builder source files and compilers after multi-stage build finishes?', opts: ['Zipped into /var', 'Excluded cleanly unless copied with COPY --from', 'Kept in ENV', 'Deployed as sidecar'], ans: 1, exp: 'Final stage layers exclude unused builder files.' },
          { q: 'Which flag stops builds cleanly at a specific test stage in CI?', opts: ['--stage', '--target', '--only', '--stop-at'], ans: 1, exp: 'docker build --target test builds up to that named stage.' },
          { q: 'Why prefer --from=builder over numeric --from=0?', opts: ['Faster CPU', 'Adding earlier stages shifts numbers and breaks --from=0 silently', 'Banned in Compose', 'Auto-compresses'], ans: 1, exp: 'Named stages stay refactor-safe.' },
          { q: 'Which Go setting builds static ELF binaries requiring zero glibc?', opts: ['CGO_ENABLED=1', 'CGO_ENABLED=0', 'GOOS=windows', 'GO_TRIM=0'], ans: 1, exp: 'Static linking eliminates C shared library errors.' },
          { q: 'Can COPY --from extract files directly from an external tagged image?', opts: ['Local only', 'Yes, e.g. COPY --from=nginx:1.27-alpine /etc/nginx ...', 'Privileged only', 'Compose only'], ans: 1, exp: 'BuildKit supports copying straight out of registry images.' }
        ],
        relatedTopicIds: ['docker-copy-base', 'docker-nonroot-user']
      },
      {
        id: 'docker-nonroot-user',
        title: 'Non-Root Users & File Ownership',
        chapterTitle: 'Least-Privilege Runtime Containers',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Numeric UID USER 1001', 'COPY --chown ordering', 'Unprivileged high ports', 'Kubernetes runAsNonRoot'],
        shortSummary: 'Eliminate root privileges inside containers using numeric USER switches, matching file ownership, and ports >= 1024.',
        whyImportant: 'Enterprise container admissions and Pod Security Standards block images running processes as UID 0.',
        realWorldUse: 'Securing customer-facing APIs, React Nginx servers, and backend workers across Kubernetes.',
        explanation: [
          'Containers default to root (UID 0). Creating a dedicated low-privilege UID and invoking USER 1001 confines potential exploits.',
          'Numeric UIDs allow orchestrators like Kubernetes to verify runAsNonRoot statically without reading /etc/passwd.'
        ],
        howItWorks: 'Install OS packages as root, transfer files using COPY --chown, switch to numeric USER, and listen on port 8080+.',
        syntax: 'RUN addgroup -S app && adduser -S app -G app\nCOPY --chown=app:app . /app\nUSER app',
        keyRules: [
          'Use numeric USER 1001 before CMD/ENTRYPOINT so admissions confirm UID > 0.',
          'Bind unprivileged ports (>= 1024, such as 8080) inside non-root containers.',
          'Execute system package installs before dropping root privileges.'
        ],
        commonMistakes: [
          'Switching USER before running apk/apt install blocks package management.',
          'Binding port 80 inside UID 1001 fails with permission denied.'
        ],
        terminology: [
          { term: 'runAsNonRoot', definition: 'Kubernetes security check rejecting images whose numeric UID defaults to 0.' },
          { term: 'Privileged Port', definition: 'TCP/UDP ports below 1024 requiring root/CAP_NET_BIND_SERVICE in Linux.' }
        ],
        code: `FROM node:22-alpine
WORKDIR /app
RUN addgroup -g 1001 -S app && adduser -u 1001 -S app -G app
COPY --chown=app:app server.js ./
USER 1001
CMD ["node", "server.js"]`,
        expectedOutput: 'Container process running as uid=1001(app) gid=1001(app)',
        lineByLine: [
          { line: 'COPY --chown=app:app server.js ./', explanation: 'Grants app user read ownership inline.' },
          { line: 'USER 1001', explanation: 'Drops root privilege numerically before execution.' }
        ],
        exercise: {
          title: 'Configure Non-Root Numeric User',
          question: 'Copy app.py owned by 10001:10001 and add USER 10001 before CMD.',
          requirements: ['Pass --chown=10001:10001 to COPY', 'Set USER 10001'],
          starterCode: 'FROM python:3.12-slim\nWORKDIR /app\nCOPY  app.py .\n\nCMD ["python3", "app.py"]',
          hint: 'Combine COPY --chown=10001:10001 with USER 10001.',
          testCases: [{ input: '', expectedOutput: 'Running non-root uid=10001' }],
          solutionCode: `FROM python:3.12-slim
WORKDIR /app
COPY --chown=10001:10001 app.py .
USER 10001
CMD ["python3", "app.py"]`,
          solutionExplanation: 'Satisfies strict non-root admissions with clean file ownership.'
        },
        mcqs: [
          { q: 'Why does Kubernetes prefer numeric USER 1001 over USER appuser?', opts: ['Names banned', 'Confirms non-zero UID statically without reading /etc/passwd', 'Disables DNS', 'Faster disk'], ans: 1, exp: 'Numeric IDs satisfy runAsNonRoot validation directly.' },
          { q: 'Why listen on port 8080 inside non-root containers instead of port 80?', opts: ['Docker blocks 80', 'Ports < 1024 require elevated capabilities in Linux', 'Reserved for SSH', 'HTTP/2 rule'], ans: 1, exp: 'Map external 80 to internal 8080 at service/proxy edge.' },
          { q: 'Where should USER 1001 sit inside a Dockerfile?', opts: ['Before FROM', 'After all root setup steps and before CMD/ENTRYPOINT', 'Always line 2', 'Compose only'], ans: 1, exp: 'Drop privileges right before runtime launch.' },
          { q: 'What occurs if a root-owned volume mounts into UID 1001 container writes?', opts: ['Auto chmod 777', 'App encounters EACCES permission denied', 'Elevates UID', 'Silently drops'], ans: 1, exp: 'Volume ownership/GID must align with non-root UID.' },
          { q: 'Does node:22-alpine include an existing non-root user?', opts: ['No', 'Yes, the built-in node account (UID 1000)', 'Only root', 'Ubuntu only'], ans: 1, exp: 'Official Node images ship UID 1000 user node.' }
        ],
        relatedTopicIds: ['docker-multistage', 'docker-security-hardening']
      },
      {
        id: 'docker-health-logs',
        title: 'HEALTHCHECK, Logging & Runtime Lifecycle',
        chapterTitle: 'Readiness Probes & Container Diagnostics',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['HEALTHCHECK intervals & start-period', 'Compose service_healthy', 'Stdout/stderr twelve-factor logging', 'Log rotation caps'],
        shortSummary: 'Detect deadlocked or initializing containers cleanly using HEALTHCHECK probes and twelve-factor stdout logging.',
        whyImportant: 'Running PID 1 alone never proves database sockets or HTTP handlers are ready to serve traffic.',
        realWorldUse: 'Preventing API crash loops waiting on slow Postgres bootups and keeping disk usage capped via log rotation.',
        explanation: [
          'HEALTHCHECK runs an internal probe command periodically returning exit 0 (healthy) or 1 (unhealthy).',
          'Streaming application logs to stdout/stderr lets Docker log drivers enforce max-size rotation cleanly.'
        ],
        howItWorks: 'Ensure the probe tool (wget/curl) exists inside your final stage and configure --start-period for warmups.',
        syntax: 'HEALTHCHECK --interval=10s --timeout=3s --retries=3 \\\n  CMD wget -qO- http://127.0.0.1:8080/health || exit 1',
        keyRules: [
          'Use --start-period on JVM/heavy startups to avoid false unhealthy flips.',
          'Confirm curl/wget actually exists in your final stage before invoking them in HEALTHCHECK.',
          'Log structured output strictly to stdout/stderr (never inside container disk logs).'
        ],
        commonMistakes: [
          'Calling curl in HEALTHCHECK inside minimal Alpine images missing curl returns constant status 127.',
          'Writing unrotated logs inside /var/log in the writable layer fills host root partitions.'
        ],
        terminology: [
          { term: '--start-period', definition: 'Warmup grace duration during which failed health probes do not count against retries.' },
          { term: 'Twelve-Factor Logging', definition: 'Pattern emitting unbuffered event streams to stdout/stderr for external driver collection.' }
        ],
        code: `FROM nginx:1.27-alpine
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:80/ || exit 1`,
        expectedOutput: 'STATUS: Up 20 seconds (healthy)',
        lineByLine: [
          { line: 'HEALTHCHECK --interval=15s ...', explanation: 'Schedules periodic probe with 5s grace window.' },
          { line: 'CMD wget -q -O /dev/null ... || exit 1', explanation: 'Uses built-in Alpine wget returning clean 0/1 health status.' }
        ],
        exercise: {
          title: 'HTTP Health Probe Definition',
          question: 'Add a HEALTHCHECK with --interval=10s polling http://127.0.0.1:8080/health || exit 1.',
          requirements: ['Set --interval=10s', 'Include || exit 1'],
          starterCode: 'FROM alpine:3.20\nHEALTHCHECK ',
          hint: 'Include --interval=10s --timeout=2s CMD wget -qO- http://127.0.0.1:8080/health || exit 1.',
          testCases: [{ input: '', expectedOutput: 'Healthcheck registered (interval=10s)' }],
          solutionCode: `FROM alpine:3.20
HEALTHCHECK --interval=10s --timeout=2s CMD wget -qO- http://127.0.0.1:8080/health || exit 1`,
          solutionExplanation: 'Exposes deterministic readiness state to Compose and orchestration engines.'
        },
        mcqs: [
          { q: 'Which exit code marks a container healthy?', opts: ['200', '0', '1', '2'], ans: 1, exp: 'Exit 0 is healthy; exit 1 marks unhealthy.' },
          { q: 'What does --start-period=30s grant?', opts: ['Delays boot 30s', 'Exempts warmup failures for 30s from incrementing retry failure count', 'Reboots every 30s', 'DNS timeout'], ans: 1, exp: 'Protects slower warmups from premature unhealthy flags.' },
          { q: 'Why must container apps write logs to stdout/stderr?', opts: ['Cannot open files', 'Docker log drivers capture and rotate stdout/stderr automatically', 'Encrypts text', 'Bypasses overlayfs'], ans: 1, exp: 'Allows unified log collection without disk leaks.' },
          { q: 'Which log flags prevent container logs from filling host disks?', opts: ['--log-opt max-size=10m --log-opt max-file=3', 'RUN rm /var/log', 'Disable stdout', '/dev/null mount'], ans: 0, exp: 'Log rotation bounds container JSON log storage.' },
          { q: 'In Compose, how does api wait for Postgres readiness?', opts: ['sleep 5', 'depends_on with condition: service_healthy', 'links', 'host network'], ans: 1, exp: 'service_healthy awaits actual HEALTHCHECK pass.' }
        ],
        relatedTopicIds: ['docker-cmd-entrypoint', 'docker-compose-networks']
      },
      {
        id: 'docker-volumes-storage',
        title: 'Volumes, Bind Mounts & Tmpfs Persistence',
        chapterTitle: 'Stateful Data & Lifecycle Survival',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Named database volumes', 'Read-only bind mounts', 'In-memory tmpfs', 'Bind mount directory shadowing'],
        shortSummary: 'Persist stateful databases cleanly across container upgrades using named volumes, bind mounts, and tmpfs.',
        whyImportant: 'Deleting a container removes its writable layer forever; unmounted databases vanish on every deploy.',
        realWorldUse: 'Mounting Postgres data directories persistently while live-reloading local dev code cleanly.',
        explanation: [
          'Named volumes isolate database state under Docker storage management cleanly across restarts and version upgrades.',
          'Tmpfs mounts hold fast volatile scratch secrets strictly in host memory without touching persistent disk.'
        ],
        howItWorks: 'Bind named volumes onto /var/lib/postgresql/data and append :ro onto config bind mounts.',
        syntax: 'docker run -v pg_data:/var/lib/postgresql/data postgres:16\ndocker run -v "$(pwd)/src:/app/src:ro" node:22',
        keyRules: [
          'Use named volumes for stateful services and databases.',
          'Mount configs read-only with :ro wherever write access is unnecessary.',
          'Remember host bind mounts shadow existing files inside the image target directory.'
        ],
        commonMistakes: [
          'Mounting -v ./:/app hides image-installed /app/node_modules beneath host directories.',
          'Omitting volumes on stateful services destroys data on container recreate.'
        ],
        terminology: [
          { term: 'Named Volume', definition: 'Docker-managed persistent volume surviving container deletion and upgrades.' },
          { term: 'tmpfs', definition: 'RAM-backed ephemeral filesystem never written to disk.' }
        ],
        code: `FROM postgres:16-alpine
ENV POSTGRES_DB=appdb
VOLUME ["/var/lib/postgresql/data"]`,
        expectedOutput: 'Declared persistent volume mount at /var/lib/postgresql/data',
        lineByLine: [
          { line: 'ENV POSTGRES_DB=appdb', explanation: 'Sets initial schema name.' },
          { line: 'VOLUME ["/var/lib/postgresql/data"]', explanation: 'Ensures database storage never falls back to ephemeral writable layers.' }
        ],
        exercise: {
          title: 'Declare Stateful Volume Mount',
          question: 'Add VOLUME ["/data"] using JSON array syntax inside an Alpine Dockerfile.',
          requirements: ['Use JSON array syntax VOLUME ["/data"]', 'Keep CMD output'],
          starterCode: 'FROM alpine:3.20\n\nCMD ["sh", "-c", "echo Volume ready"]',
          hint: 'Insert VOLUME ["/data"] on line 2.',
          testCases: [{ input: '', expectedOutput: 'Volume ready' }],
          solutionCode: `FROM alpine:3.20
VOLUME ["/data"]
CMD ["sh", "-c", "echo Volume ready"]`,
          solutionExplanation: 'Creates persistent mount boundary decoupled from container lifecycle.'
        },
        mcqs: [
          { q: 'Which storage mount suits Postgres database files in Docker?', opts: ['tmpfs', 'Named volume', 'Writable upperdir', 'Read-only bind'], ans: 1, exp: 'Named volumes survive container upgrades reliably.' },
          { q: 'Where do tmpfs mounts store bytes?', opts: ['Host SSD', 'Volatile RAM never persisted to disk', 'Layer 0', 'Remote NFS'], ans: 1, exp: 'RAM-backed ephemeral mount clears on stop.' },
          { q: 'What does :ro enforce on a mounted nginx.conf?', opts: ['Rotates logs', 'Makes mounted config read-only inside container', 'Runs as root', 'Hot reloads'], ans: 1, exp: 'Blocks container mutation of host files.' },
          { q: 'What occurs when an empty host folder mounts onto baked /app?', opts: ['Merges folders', 'Host directory shadows /app, making image contents invisible', 'Copies back', 'Crash on boot'], ans: 1, exp: 'Mounts mask underlying container paths.' },
          { q: 'Which command cleans unreferenced volumes safely?', opts: ['docker rm -f', 'docker volume prune', 'docker system nuke', 'docker rmi --all'], ans: 1, exp: 'Targets orphaned anonymous volumes.' }
        ],
        relatedTopicIds: ['docker-compose-networks', 'docker-layers-ignore']
      },
      {
        id: 'docker-ports-oci',
        title: 'EXPOSE, Port Publishing & OCI Labels',
        chapterTitle: 'Port Contracts & Metadata Labels',
        difficulty: 'Beginner',
        estimatedMinutes: 13,
        subtopics: ['EXPOSE metadata role', '0.0.0.0 bind requirement', '127.0.0.1 localhost publishing', 'OCI org.opencontainers labels'],
        shortSummary: 'Publish container ports securely via 127.0.0.1 mappings while keeping EXPOSE and OCI labels strictly declarative.',
        whyImportant: 'EXPOSE alone never opens host ports, and servers bound to container 127.0.0.1 silently drop external bridge traffic.',
        realWorldUse: 'Linking built GHCR images cleanly back to repositories via OCI metadata labels.',
        explanation: [
          'Apps inside containers must listen on 0.0.0.0 so forwarded Docker bridge packets reach the socket.',
          'Mapping -p 127.0.0.1:5432:5432 restricts local dev databases strictly to localhost rather than public LAN interfaces.'
        ],
        howItWorks: 'Document internal ports via EXPOSE, bind sockets on 0.0.0.0, and map explicit host interfaces via -p.',
        syntax: 'EXPOSE 8080/tcp\nLABEL org.opencontainers.image.source="https://github.com/org/app"',
        keyRules: [
          'Bind servers to 0.0.0.0 inside containers.',
          'Prefix -p 127.0.0.1:host:container on sensitive local ports.',
          'Use standard org.opencontainers.image.* OCI labels over MAINTAINER.'
        ],
        commonMistakes: [
          'Expecting EXPOSE 3000 without -p to open localhost:3000.',
          'Dev servers defaulting to 127.0.0.1 refuse requests coming through Docker port forwarding.'
        ],
        terminology: [
          { term: 'EXPOSE', definition: 'Dockerfile documentation declaring listening container ports without publishing them on host.' },
          { term: 'OCI Label', definition: 'Standardized org.opencontainers.image.* key-value metadata read by registries.' }
        ],
        code: `FROM node:22-alpine
LABEL org.opencontainers.image.title="billing-api"
EXPOSE 8080
CMD ["node", "server.js"]`,
        expectedOutput: 'Exposed 8080/tcp with OCI image metadata',
        lineByLine: [
          { line: 'LABEL org.opencontainers.image.title="billing-api"', explanation: 'Attaches OCI registry label.' },
          { line: 'EXPOSE 8080', explanation: 'Documents port 8080 listening contract.' }
        ],
        exercise: {
          title: 'OCI Label & Port Contract',
          question: 'Add LABEL org.opencontainers.image.version="2.0" and EXPOSE 3000.',
          requirements: ['Set exact OCI version label', 'EXPOSE 3000'],
          starterCode: 'FROM node:22-alpine\nLABEL \nEXPOSE ',
          hint: 'Complete LABEL org.opencontainers.image.version="2.0" and EXPOSE 3000.',
          testCases: [{ input: '', expectedOutput: 'Port 3000 exposed on version 2.0' }],
          solutionCode: `FROM node:22-alpine
LABEL org.opencontainers.image.version="2.0"
EXPOSE 3000`,
          solutionExplanation: 'Records standardized image version alongside documented port.'
        },
        mcqs: [
          { q: 'Does EXPOSE 8080 automatically map port 8080 on host localhost?', opts: ['Yes', 'No, publishing requires runtime -p or Compose ports', 'Alpine only', 'Bridge only'], ans: 1, exp: 'EXPOSE is purely metadata.' },
          { q: 'Why must containerized servers listen on 0.0.0.0 instead of 127.0.0.1?', opts: ['127.0.0.1 banned', 'Forwarded host bridge traffic enters over container eth0, not loopback', '0.0.0.0 adds HTTPS', 'Loopback limits 1 socket'], ans: 1, exp: 'Binding loopback isolates traffic inside container only.' },
          { q: 'What protects -p 127.0.0.1:5432:5432 compared to -p 5432:5432?', opts: ['Faster SQL', 'Exposes Postgres strictly to local laptop rather than LAN/Wi-Fi', 'Changes IP', 'Disables TLS'], ans: 1, exp: 'Prevents unintended public exposure on local networks.' },
          { q: 'Which instruction replaces deprecated MAINTAINER?', opts: ['AUTHOR', 'LABEL org.opencontainers.image.authors="..."', 'META', 'ENV OWNER'], ans: 1, exp: 'OCI spec standardizes LABEL metadata.' },
          { q: 'What does docker run -P (uppercase) do?', opts: ['Privileged mode', 'Maps all EXPOSEd ports onto random high host ports', 'Pins CPU', 'Purges state'], ans: 1, exp: '-P auto-publishes documented ports to ephemeral host ports.' }
        ],
        relatedTopicIds: ['docker-compose-networks', 'docker-networking']
      }
    ]
  },
  {
    id: 'docker-m3-intermediate',
    title: 'Module 3: Intermediate Networking, Compose & BuildKit',
    description: 'User-defined bridge DNS, Compose multi-service orchestration, BuildKit cache mounts, and image optimization.',
    topics: [
      {
        id: 'docker-networking',
        title: 'Docker Networking, Bridges & DNS',
        chapterTitle: 'Container Isolation & Service Discovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['User-defined bridge DNS', 'internal: true DB networks', 'host.docker.internal', 'Isolated localhost namespaces'],
        shortSummary: 'Connect containers cleanly by service DNS over user-defined bridges while isolating databases inside internal networks.',
        whyImportant: 'Default bridge networking lacks automatic DNS resolution, breaking hard-coded IPs whenever containers restart.',
        realWorldUse: 'Isolating edge reverse proxies away from internal PostgreSQL and Redis bridge subnets.',
        explanation: [
          'User-defined bridges embed Docker DNS at 127.0.0.11 so containers dial http://api:8080 directly by service name.',
          'Marking a backend network internal: true strips outbound internet access cleanly from sensitive databases.'
        ],
        howItWorks: 'Always attach multi-service stacks to custom bridge networks rather than legacy default docker0.',
        syntax: 'docker network create app-net\ndocker run -d --name db --network app-net postgres:16',
        keyRules: [
          'Use user-defined bridge networks or Compose for built-in service DNS.',
          'Mark database networks internal: true whenever outbound egress is unnecessary.',
          'Remember localhost inside container A means container A itself, not peers or host.'
        ],
        commonMistakes: [
          'Expecting container DNS names to resolve on default docker0 bridge.',
          'Using --network host strips network namespace isolation on production services.'
        ],
        terminology: [
          { term: 'User-Defined Bridge', definition: 'Custom Docker network offering automatic embedded DNS service discovery.' },
          { term: 'host.docker.internal', definition: 'Special DNS hostname resolving to the developer host machine gateway.' }
        ],
        code: `FROM alpine:3.20
RUN apk add --no-cache bind-tools
CMD ["sh", "-c", "echo DNS service lookup: db:5432 -> 172.20.0.3"]`,
        expectedOutput: 'DNS service lookup: db:5432 -> 172.20.0.3',
        lineByLine: [
          { line: 'RUN apk add --no-cache bind-tools', explanation: 'Installs dig/nslookup cleanly with zero apk index leftovers.' },
          { line: 'CMD ...', explanation: 'Prints resolved bridge DNS lookup demo.' }
        ],
        exercise: {
          title: 'Install Slim Network Diagnostics',
          question: 'Install bind-tools via apk add --no-cache inside alpine:3.20 and print "net ready".',
          requirements: ['Include --no-cache on apk add', 'Output net ready'],
          starterCode: 'FROM alpine:3.20\nRUN \nCMD ["sh", "-c", "echo net ready"]',
          hint: 'Use apk add --no-cache bind-tools cleanly.',
          testCases: [{ input: '', expectedOutput: 'net ready' }],
          solutionCode: `FROM alpine:3.20
RUN apk add --no-cache bind-tools
CMD ["sh", "-c", "echo net ready"]`,
          solutionExplanation: 'Keeps Alpine images minimal without retaining package repository indexes.'
        },
        mcqs: [
          { q: 'Why does service DNS work automatically across Compose services?', opts: ['Edits host /etc/hosts', 'Custom bridge runs embedded DNS at 127.0.0.11 resolving service names', 'Broadcasts mDNS', 'Uses host network'], ans: 1, exp: 'User-defined bridges resolve container/service names.' },
          { q: 'What does internal: true prevent on a Docker network?', opts: ['Port 80', 'Outbound internet and external routing for attached containers', 'Loopback', 'IPv4'], ans: 1, exp: 'Confines database subnets strictly internal.' },
          { q: 'Which DNS name calls services running directly on your laptop from a container?', opts: ['localhost', 'host.docker.internal', '172.17.0.1 always', 'docker.local'], ans: 1, exp: 'Routes back cleanly to host machine services.' },
          { q: 'What does localhost refer to INSIDE container A?', opts: ['Host laptop', 'Strictly container A own loopback namespace', 'Peer container B', 'Docker Hub'], ans: 1, exp: 'Containers isolate separate network namespaces.' },
          { q: 'Why is --link deprecated?', opts: ['UDP only', 'User-defined bridge DNS replaces static /etc/hosts links dynamically', 'Breaks non-root', 'Drops ENV'], ans: 1, exp: 'Dynamic service DNS survives restarts cleanly.' }
        ],
        relatedTopicIds: ['docker-ports-oci', 'docker-compose-networks']
      },
      {
        id: 'docker-compose-networks',
        title: 'Docker Compose & Service Orchestration',
        chapterTitle: 'Multi-Container Stacks, Profiles & Watch',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['compose.yaml V2 spec', 'condition: service_healthy', 'Compose profiles', 'Volume-preserving down'],
        shortSummary: 'Orchestrate multi-container stacks declaratively using compose.yaml, health-gated startup order, and optional tool profiles.',
        whyImportant: 'Replaces dozens of fragile shell docker run calls while guarding services against database boot race conditions.',
        realWorldUse: 'Booting API + Postgres + Redis + proxy locally or inside ephemeral CI test suites.',
        explanation: [
          'Modern Compose Specification uses compose.yaml without obsolete top-level version keys.',
          'Pairing depends_on with condition: service_healthy waits until Postgres passes pg_isready instead of merely starting PID 1.'
        ],
        howItWorks: 'Gate dependencies with healthchecks, isolate networks, and guard optional UIs using profiles.',
        syntax: 'docker compose up -d --wait\ndocker compose logs -f api',
        keyRules: [
          'Use compose.yaml without deprecated version: "3.x" keys.',
          'Gate databases via condition: service_healthy.',
          'Avoid accidental -v on routine docker compose down calls.'
        ],
        commonMistakes: [
          'Bare depends_on: [db] never waits for SQL readiness.',
          'Running docker compose down -v casually wipes local database volumes.'
        ],
        terminology: [
          { term: 'service_healthy', definition: 'Compose dependency condition waiting until HEALTHCHECK passes before launching dependent apps.' },
          { term: 'profiles', definition: 'Service tags allowing optional dev tools (pgAdmin, mailhog) to start only on --profile requests.' }
        ],
        code: `FROM node:22-alpine
WORKDIR /app
COPY compose.yaml ./
CMD ["sh", "-c", "echo Compose stack verified: api -> db:5432 (healthy)"]`,
        expectedOutput: 'Compose stack verified: api -> db:5432 (healthy)',
        lineByLine: [
          { line: 'COPY compose.yaml ./', explanation: 'Bundles Compose V2 orchestration contract.' },
          { line: 'CMD ...', explanation: 'Reports verified service dependency readiness.' }
        ],
        exercise: {
          title: 'Compose Readiness Output',
          question: 'Emit "compose.yaml ready: 2 networks, 1 volume" cleanly from Alpine CMD.',
          requirements: ['Use sh -c echo', 'Match exact readiness line'],
          starterCode: 'FROM alpine:3.20\nCMD ["sh", "-c", "echo "]',
          hint: 'Print compose.yaml ready: 2 networks, 1 volume.',
          testCases: [{ input: '', expectedOutput: 'compose.yaml ready: 2 networks, 1 volume' }],
          solutionCode: `FROM alpine:3.20
CMD ["sh", "-c", "echo compose.yaml ready: 2 networks, 1 volume"]`,
          solutionExplanation: 'Confirms network segmentation and persistent data configuration.'
        },
        mcqs: [
          { q: 'What extra items does docker compose down -v remove?', opts: ['Image cache', 'Declared persistent volumes (wiping databases)', 'Host repo files', 'Build history'], ans: 1, exp: '-v tears down volumes alongside containers/networks.' },
          { q: 'Why omit top-level version: "3.8" in compose.yaml?', opts: ['YAML bans ints', 'Modern Compose V2 Spec ignores legacy version keys', 'Disables bridges', 'Only V1 uses YAML'], ans: 1, exp: 'Compose Spec supersedes manual schema versions.' },
          { q: 'How do you mark dev tools optional in compose.yaml?', opts: ['profiles: ["tools"]', 'Comment out lines', 'replicas: 0', 'Delete ports'], ans: 0, exp: 'Profiled services boot only with --profile.' },
          { q: 'What does docker compose up --build do?', opts: ['Wipes volumes', 'Rebuilds local service images before updating containers', 'Skips bridges', 'Pushes to Hub'], ans: 1, exp: 'Prevents deploying stale locally tagged builds.' },
          { q: 'Which Compose limit caps container memory allocation?', opts: ['mem_limit / deploy.resources.limits.memory', 'max_ram_gb', 'ulimit.ram', 'tmpfs.limit'], ans: 0, exp: 'Applies kernel cgroup RAM ceilings cleanly.' }
        ],
        relatedTopicIds: ['docker-health-logs', 'docker-proj-compose-stack']
      },
      {
        id: 'docker-buildkit-mounts',
        title: 'BuildKit Secret Mounts & Cache Mounts',
        chapterTitle: 'Fast CI Caching & Leak-Free Secrets',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['# syntax=docker/dockerfile:1', '--mount=type=cache', '--mount=type=secret', 'Parallel apt lock sharing'],
        shortSummary: 'Cut CI build times dramatically with persistent package cache mounts while keeping registry credentials out of layers.',
        whyImportant: 'Standard layer caching loses all downloaded packages whenever a lockfile adds one library; cache mounts retain tarballs safely.',
        realWorldUse: 'Fast Rust cargo, Go mod, npm, and pip builds pulling authenticated private registries.',
        explanation: [
          'Adding # syntax=docker/dockerfile:1 unlocks modern BuildKit RUN --mount directives.',
          'Cache mounts persist externally across builds without bloating committed image layers, and secret mounts auto-unmount cleanly.'
        ],
        howItWorks: 'Mount /root/.npm or /root/.cache/pip temporarily on RUN lines and supply tokens via docker build --secret.',
        syntax: 'RUN --mount=type=cache,target=/root/.npm npm ci\nRUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci',
        keyRules: [
          'Declare # syntax=docker/dockerfile:1 on line 1.',
          'Access secrets strictly within the single RUN mounting --mount=type=secret.',
          'Pass sharing=locked on apt cache mounts during parallel builds.'
        ],
        commonMistakes: [
          'Expecting BuildKit secrets mounted in RUN 1 to persist inside RUN 2.',
          'Forgetting Debian base docker-clean rules purge cached .deb files unless handled in builder.'
        ],
        terminology: [
          { term: 'Cache Mount', definition: 'External BuildKit directory preserved across builds without increasing output image size.' },
          { term: 'Secret Mount', definition: 'In-memory credential mount exposed strictly to one RUN step.' }
        ],
        code: `# syntax=docker/dockerfile:1
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev`,
        expectedOutput: 'BuildKit cache hit on /root/.npm (182 packages from warm cache)',
        lineByLine: [
          { line: '# syntax=docker/dockerfile:1', explanation: 'Activates BuildKit extended RUN syntax.' },
          { line: 'RUN --mount=type=cache,target=/root/.npm ...', explanation: 'Mounts persistent npm cache directory cleanly.' }
        ],
        exercise: {
          title: 'BuildKit Pip Cache Mount',
          question: 'Use RUN --mount=type=cache,target=/root/.cache/pip pip install flask with BuildKit header.',
          requirements: ['Keep # syntax=docker/dockerfile:1', 'Mount /root/.cache/pip'],
          starterCode: '# syntax=docker/dockerfile:1\nFROM python:3.12-slim\nRUN ',
          hint: 'Follow RUN with --mount=type=cache,target=/root/.cache/pip pip install flask.',
          testCases: [{ input: '', expectedOutput: 'Installed flask via BuildKit pip cache' }],
          solutionCode: `# syntax=docker/dockerfile:1
FROM python:3.12-slim
RUN --mount=type=cache,target=/root/.cache/pip pip install flask`,
          solutionExplanation: 'Persists downloaded wheels across rebuilds outside the final image layer.'
        },
        mcqs: [
          { q: 'Do --mount=type=cache files inflate the pushed final image?', opts: ['Doubles image size', 'No, cache storage remains outside committed layers', 'Scratch only', 'npm only'], ans: 1, exp: 'BuildKit unmounts caches before committing layer diffs.' },
          { q: 'Which line-1 directive enables BuildKit mount features reliably?', opts: ['# version=2', '# syntax=docker/dockerfile:1', 'ARG BUILDKIT=1', 'FROM buildkit'], ans: 1, exp: 'Selects official BuildKit frontend parser.' },
          { q: 'How are secrets passed to docker build cleanly?', opts: ['--build-arg', '--secret id=mysecret,env=MY_SECRET', '-e SECRET', '--label'], ans: 1, exp: 'Maps host env or file safely without history leakage.' },
          { q: 'Why pass sharing=locked on apt cache mounts?', opts: ['Skips apt', 'Serializes parallel builds so apt lockfiles never race', 'Corrupts tags', 'Drops Compose'], ans: 1, exp: 'Protects shared cache directories under concurrency.' },
          { q: 'Why pair cache mounts with npm ci instead of npm install?', opts: ['Install offline breaks', 'npm ci enforces exact deterministic lockfile trees cleanly', 'Runs without Node', 'Needs sudo'], ans: 1, exp: 'CI builds demand strict lockfile parity.' }
        ],
        relatedTopicIds: ['docker-env-args', 'docker-proj-api']
      },
      {
        id: 'docker-cache-cleanup',
        title: 'Build Cache Pruning & Disk Hygiene',
        chapterTitle: 'Diagnosing Bloat & Reclaiming Space',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['docker system df', 'Dangling vs -a image prune', 'builder prune --keep-storage', 'docker history audit'],
        shortSummary: 'Inspect exact layer and cache disk consumption via docker system df and reclaim space without accidentally wiping volumes.',
        whyImportant: 'Unbounded BuildKit layers and dangling tags quietly exhaust CI runner disks.',
        realWorldUse: 'Weekly automated CI cache trimming keeping newest 10GB warm while protecting active volumes.',
        explanation: [
          'docker system df reveals reclaimable bytes across images, containers, volumes, and build cache.',
          'Always distinguish safe dangling cleanup (docker image prune) from aggressive all-unused cleanup (-a) and avoid automated --volumes flags.'
        ],
        howItWorks: 'Inspect layer footprints with docker history and cap builder cache via --keep-storage.',
        syntax: 'docker system df\ndocker builder prune --keep-storage=10GB -f',
        keyRules: [
          'Inspect disk layout via docker system df -v first.',
          'Use --keep-storage on builder prune to retain warm recent layers.',
          'Never pass --volumes in automated prune crons unless unused databases may vanish.'
        ],
        commonMistakes: [
          'Adding --volumes to system prune wipes volumes belonging to stopped maintenance containers.',
          'Using docker history without checking builder cache misses gigabytes stored inside BuildKit.'
        ],
        terminology: [
          { term: 'Dangling Image', definition: 'Untagged intermediate <none>:<none> image layer orphaned after rebuilds.' },
          { term: '--keep-storage', definition: 'GC threshold retaining newest BuildKit caches up to the configured disk budget.' }
        ],
        code: `FROM alpine:3.20
CMD ["sh", "-c", "echo Reclaimed 12.4GB via docker system df + builder prune"]`,
        expectedOutput: 'Reclaimed 12.4GB via docker system df + builder prune',
        lineByLine: [
          { line: 'FROM alpine:3.20', explanation: 'Uses slim Alpine base.' },
          { line: 'CMD ...', explanation: 'Emits cache cleanup audit summary.' }
        ],
        exercise: {
          title: 'Prune Retention Output',
          question: 'Echo "Prune check: keep-storage=10GB safe" from Alpine CMD.',
          requirements: ['Print exact keep-storage confirmation'],
          starterCode: 'FROM alpine:3.20\nCMD ["sh", "-c", "echo "]',
          hint: 'Print Prune check: keep-storage=10GB safe cleanly.',
          testCases: [{ input: '', expectedOutput: 'Prune check: keep-storage=10GB safe' }],
          solutionCode: `FROM alpine:3.20
CMD ["sh", "-c", "echo Prune check: keep-storage=10GB safe"]`,
          solutionExplanation: 'Confirms bounded disk retention policy.'
        },
        mcqs: [
          { q: 'Which command reports disk space broken down by images, containers, volumes, and cache?', opts: ['docker stats', 'docker system df', 'docker ps -s', 'docker top'], ans: 1, exp: 'Displays complete Docker storage utilization.' },
          { q: 'How does bare docker image prune differ from -a?', opts: ['Nothing', 'Bare removes untagged dangling layers only; -a removes every image unattached to a container', 'Bare drops volumes', '-a stops containers'], ans: 1, exp: '-a clears cold base images aggressively.' },
          { q: 'Which flag keeps the newest 10GB of build cache warm during prune?', opts: ['docker builder prune --keep-storage=10GB', 'docker build --max 10GB', 'docker cache trim', 'docker rm -v'], ans: 0, exp: 'Balances disk caps with fast rebuilds.' },
          { q: 'Which command reveals per-layer megabyte sizes?', opts: ['docker logs', 'docker history <image>', 'docker network inspect', 'docker attach'], ans: 1, exp: 'Exposes exact RUN/COPY size culprits.' },
          { q: 'Why guard against automated prune --volumes?', opts: ['Slow', 'Temporarily stopped databases risk losing unattached named volumes', 'Cron blocks it', 'Drops logs'], ans: 1, exp: 'Protects stateful services paused for maintenance.' }
        ],
        relatedTopicIds: ['docker-buildkit-mounts', 'docker-troubleshooting']
      },
      {
        id: 'docker-multiarch',
        title: 'Multi-Architecture Images with buildx',
        chapterTitle: 'ARM64 Graviton, Apple Silicon & AMD64 Manifests',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['buildx --platform manifests', 'Native $BUILDPLATFORM cross-compile', '$TARGETOS/$TARGETARCH', 'exec format error root cause'],
        shortSummary: 'Build fast multi-arch amd64 + arm64 images via native $BUILDPLATFORM cross-compilation and OCI manifest indexes.',
        whyImportant: 'Images compiled locally on Apple Silicon fail with exec format error on x86_64 cloud nodes unless built multi-arch.',
        realWorldUse: 'Unified tags serving Apple M-series dev workstations, AWS Graviton ARM nodes, and x86 clusters.',
        explanation: [
          'Running the compiler stage on --platform=$BUILDPLATFORM compiles natively at full host CPU speed without slow QEMU instruction emulation.',
          'BuildKit injects TARGETOS and TARGETARCH automatically for cross-compiling into static binaries.'
        ],
        howItWorks: 'Pair FROM --platform=$BUILDPLATFORM AS builder with GOOS=$TARGETOS GOARCH=$TARGETARCH and buildx --push.',
        syntax: 'docker buildx build --platform linux/amd64,linux/arm64 -t org/api:v1 --push .',
        keyRules: [
          'Run heavy compilers on --platform=$BUILDPLATFORM and cross-compile for $TARGETARCH.',
          'Verify cloud target architecture before pushing single-laptop images.',
          'Push combined multi-arch manifests directly with docker buildx build --push.'
        ],
        commonMistakes: [
          'Pushing arm64 local builds directly to amd64 servers crashes with exec format error.',
          'Emulating foreign-architecture compilers under QEMU slows builds 10x–30x unnecessarily.'
        ],
        terminology: [
          { term: 'Manifest List (OCI Index)', definition: 'Multi-arch tag mapping linux/amd64 and linux/arm64 blobs seamlessly under one tag.' },
          { term: '$BUILDPLATFORM', definition: 'Automatic BuildKit variable representing native host builder architecture.' }
        ],
        code: `FROM --platform=$BUILDPLATFORM golang:1.23-alpine AS builder
ARG TARGETOS TARGETARCH
WORKDIR /src
COPY . .
RUN GOOS=$TARGETOS GOARCH=$TARGETARCH CGO_ENABLED=0 go build -o /out/api .`,
        expectedOutput: 'Built cross-compiled targets for linux/amd64 and linux/arm64',
        lineByLine: [
          { line: 'FROM --platform=$BUILDPLATFORM ...', explanation: 'Executes Go compiler natively on host CPU.' },
          { line: 'ARG TARGETOS TARGETARCH', explanation: 'Reads BuildKit target OS and arch flags cleanly.' }
        ],
        exercise: {
          title: 'Native Cross-Compile Builder Header',
          question: 'Set --platform=$BUILDPLATFORM on FROM and declare ARG TARGETARCH.',
          requirements: ['Use --platform=$BUILDPLATFORM', 'Declare ARG TARGETARCH'],
          starterCode: 'FROM  node:22-alpine AS build\nARG \nCMD ["sh", "-c", "echo multiarch ready"]',
          hint: 'Insert --platform=$BUILDPLATFORM after FROM and add ARG TARGETARCH.',
          testCases: [{ input: '', expectedOutput: 'multiarch ready' }],
          solutionCode: `FROM --platform=$BUILDPLATFORM node:22-alpine AS build
ARG TARGETARCH
CMD ["sh", "-c", "echo multiarch ready"]`,
          solutionExplanation: 'Enables full-speed native builders targeting multi-architecture images.'
        },
        mcqs: [
          { q: 'What runtime crash occurs running an arm64 image directly on an amd64 Linux host?', opts: ['Permission denied', 'exec format error', 'OOMKilled 137', 'Address in use'], ans: 1, exp: 'Incompatible ELF CPU instructions trigger exec format error.' },
          { q: 'Why place --platform=$BUILDPLATFORM on builder stages?', opts: ['Shrinks size', 'Avoids slow QEMU emulation by running compilers natively on host CPU', 'Auto-pushes', 'Skips TLS'], ans: 1, exp: 'Cross-compilation eliminates instruction emulation penalty.' },
          { q: 'Which BuildKit ARG holds arm64 or amd64 target name?', opts: ['HOST_CPU', 'TARGETARCH', 'ARCH_OUT', 'CPU_MODE'], ans: 1, exp: 'Populated automatically per target platform.' },
          { q: 'Which command builds and pushes multi-arch manifest indexes?', opts: ['docker build --all', 'docker buildx build --platform linux/amd64,linux/arm64 --push .', 'docker manifest join', 'docker push --multi'], ans: 1, exp: 'Publishes unified multi-arch manifests cleanly.' },
          { q: 'What kernel facility handles foreign-arch binary emulation on Linux when cross-compile is unavailable?', opts: ['QEMU binfmt_misc', 'iptables', 'overlay2', 'cgroups v2'], ans: 0, exp: 'binfmt_misc delegates execution to QEMU user mode.' }
        ],
        relatedTopicIds: ['docker-multistage', 'docker-proj-distroless']
      }
    ]
  },
  {
    id: 'docker-m4-advanced',
    title: 'Module 4: Advanced Security, Internals & Troubleshooting',
    description: 'Linux namespaces and cgroups, container hardening, runtime debugging, and supply-chain provenance.',
    topics: [
      {
        id: 'docker-security-hardening',
        title: 'Security Hardening & Read-Only RootFS',
        chapterTitle: 'Capabilities, no-new-privileges & Immutable Disks',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['--cap-drop=ALL', 'no-new-privileges', '--read-only rootfs', 'docker.sock risks'],
        shortSummary: 'Lock down runtime attack surfaces with capability dropping, no-new-privileges, read-only root filesystems, and non-root UIDs.',
        whyImportant: 'Defense-in-depth blocks attackers from altering container binaries or escalating setuid tools even after an app bug.',
        realWorldUse: 'SOC2 and PCI-DSS hardened production APIs and Kubernetes restricted pod security policies.',
        explanation: [
          'Dropping all capabilities (--cap-drop=ALL) and enabling --security-opt=no-new-privileges eliminates root privilege escalation paths.',
          'Pairing --read-only with bounded --tmpfs /tmp mounts keeps root executables immutable while supporting temporary sockets.'
        ],
        howItWorks: 'Run containers non-root, mount rootfs read-only, drop capabilities, and never expose docker.sock to untrusted workloads.',
        syntax: 'docker run --read-only --tmpfs /tmp --cap-drop=ALL --security-opt=no-new-privileges app:1.0',
        keyRules: [
          'Never deploy --privileged on application workloads.',
          'Pair --read-only with --tmpfs /tmp:rw,noexec,nosuid.',
          'Never mount /var/run/docker.sock into untrusted containers.'
        ],
        commonMistakes: [
          'Enabling --privileged gives full host kernel/device escape capability.',
          'Mounting docker.sock effectively grants passwordless root over the host node.'
        ],
        terminology: [
          { term: 'Linux Capabilities', definition: 'Granular privileges splitting traditional root powers into discrete flags like CAP_NET_RAW.' },
          { term: 'no-new-privileges', definition: 'Kernel prctl restriction preventing setuid/setgid binaries from gaining privileges.' }
        ],
        code: `FROM node:22-alpine
RUN adduser -D -u 10001 svc
WORKDIR /app
COPY --chown=10001:10001 server.js .
USER 10001
CMD ["node", "server.js"]`,
        expectedOutput: 'Hardened runtime: read-only rootfs, cap-drop=ALL, uid=10001',
        lineByLine: [
          { line: 'COPY --chown=10001:10001 server.js .', explanation: 'Locks runtime artifact ownership cleanly.' },
          { line: 'USER 10001', explanation: 'Pairs numeric non-root UID with hardened runtime flags.' }
        ],
        exercise: {
          title: 'Numeric Non-Root Hardening',
          question: 'Set numeric USER 10001 on alpine:3.20 before CMD.',
          requirements: ['Set USER 10001', 'Preserve CMD message'],
          starterCode: 'FROM alpine:3.20\n\nCMD ["sh", "-c", "echo Hardened cap-drop ready"]',
          hint: 'Insert USER 10001 on line 2.',
          testCases: [{ input: '', expectedOutput: 'Hardened cap-drop ready' }],
          solutionCode: `FROM alpine:3.20
USER 10001
CMD ["sh", "-c", "echo Hardened cap-drop ready"]`,
          solutionExplanation: 'Prepares image cleanly for strict read-only and cap-drop=ALL execution.'
        },
        mcqs: [
          { q: 'Why is --privileged considered severe host risk?', opts: ['Runs slow', 'Grants full host hardware and capability access simplifying host breakout', 'Opens port 22', 'Drops DNS'], ans: 1, exp: 'Destroys namespace and capability isolation.' },
          { q: 'What does --cap-drop=ALL do?', opts: ['Wipes rootfs', 'Strips every default Linux root capability from container', 'Blocks TCP', 'Halts logging'], ans: 1, exp: 'Follows strict least-privilege hardening.' },
          { q: 'How do --read-only containers still write ephemeral /tmp sockets?', opts: ['Inside ENV', 'Mount --tmpfs /tmp', 'Pauses writes', 'Auto-overrides'], ans: 1, exp: 'RAM-backed scratch tmpfs preserves root immutability.' },
          { q: 'What does --security-opt=no-new-privileges block?', opts: ['SQL injection', 'Setuid/setgid binary privilege escalation', 'Port scans', 'Cache misses'], ans: 1, exp: 'Blocks execve privilege elevation.' },
          { q: 'Is mounting /var/run/docker.sock into app containers safe?', opts: ['Yes for metrics', 'No — it effectively grants full host root control', 'Read-only fixes it', 'Windows only'], ans: 1, exp: 'Docker API clients can start privileged host-mounted containers.' }
        ],
        relatedTopicIds: ['docker-nonroot-user', 'docker-internals-ns-cgroups']
      },
      {
        id: 'docker-internals-ns-cgroups',
        title: 'Linux Namespaces, Cgroups & OverlayFS',
        chapterTitle: 'How Containers Actually Work on Linux',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Namespaces visibility isolation', 'Cgroups v2 resource quotas', 'OverlayFS lower/upper/merged', 'OOMKill Exit 137'],
        shortSummary: 'Understand how Linux namespaces, cgroups, and OverlayFS compose containers—explaining OOMKills and VM desktop hosts.',
        whyImportant: 'Explains shared host kernel behavior, exit 137 memory kills, and tuning JVM/Node heap bounds properly.',
        realWorldUse: 'Diagnosing cgroup OOM kills and limiting container PID bombs on shared worker nodes.',
        explanation: [
          'Namespaces isolate what processes SEE (PIDs, network interfaces, hostnames, mount trees), while cgroups cap CPU, memory, and PIDs.',
          'OverlayFS merges immutable lowerdir image layers beneath one writable upperdir container diff.'
        ],
        howItWorks: 'Enforce --memory and --pids-limit quotas and verify exit 137 = 128 + SIGKILL(9).',
        syntax: 'docker run --memory=512m --cpus=1.0 --pids-limit=256 app:1.0',
        keyRules: [
          'Containers share the single host Linux kernel.',
          'Exit 137 indicates SIGKILL (128 + 9), frequently triggered by cgroup OOMKills.',
          'Always apply --pids-limit to block fork-bomb DoS across shared hosts.'
        ],
        commonMistakes: [
          'Assuming containers boot independent guest Linux kernels like virtual machines.',
          'Sizing JVM/Node heaps off host total RAM instead of cgroup limits.'
        ],
        terminology: [
          { term: 'Namespaces', definition: 'Kernel feature isolating PIDs, network stacks, and filesystem trees per container.' },
          { term: 'Cgroups (Control Groups)', definition: 'Kernel subsystem metering and limiting CPU, memory, and task counts.' }
        ],
        code: `FROM alpine:3.20
CMD ["sh", "-c", "echo Cgroup limit enforced: mem=512m cpus=1.0 pids=256"]`,
        expectedOutput: 'Cgroup limit enforced: mem=512m cpus=1.0 pids=256',
        lineByLine: [
          { line: 'CMD ...', explanation: 'Documents enforced memory, CPU, and PID quotas.' }
        ],
        exercise: {
          title: 'Linux Signal Exit Math',
          question: 'Output "Exit 137 = 128 + SIGKILL(9)" via Alpine CMD.',
          requirements: ['Emit exact exit formula string'],
          starterCode: 'FROM alpine:3.20\nCMD ["sh", "-c", "echo "]',
          hint: 'Echo Exit 137 = 128 + SIGKILL(9).',
          testCases: [{ input: '', expectedOutput: 'Exit 137 = 128 + SIGKILL(9)' }],
          solutionCode: `FROM alpine:3.20
CMD ["sh", "-c", "echo Exit 137 = 128 + SIGKILL(9)"]`,
          solutionExplanation: 'Encodes standard kernel signal termination exit status convention.'
        },
        mcqs: [
          { q: 'Which kernel mechanism caps container memory and CPU?', opts: ['Namespaces', 'Control Groups (cgroups)', 'OverlayFS', 'seccomp'], ans: 1, exp: 'Namespaces isolate view; cgroups enforce resource ceilings.' },
          { q: 'What does exit status 137 usually signify?', opts: ['Dockerfile typo', 'Process killed via SIGKILL (128 + 9), often from cgroup OOMKiller', 'Port closed', 'Rate limit'], ans: 1, exp: '128 + 9 = 137.' },
          { q: 'Why does Docker Desktop launch a Linux VM on macOS/Windows?', opts: ['No networking', 'Linux containers rely directly on Linux kernel namespaces and cgroups', 'CLI limits', 'Hub restriction'], ans: 1, exp: 'Containers execute directly against a Linux kernel.' },
          { q: 'Which storage driver stacks immutable lowerdirs beneath writable upperdirs?', opts: ['ext4', 'overlay2 / OverlayFS', 'FAT32', 'swapfs'], ans: 1, exp: 'overlay2 handles instant CoW container mounts.' },
          { q: 'Which quota stops fork-bombs inside containers?', opts: ['--read-only', '--pids-limit', '--cpus', '--ulimit'], ans: 1, exp: 'Caps max forked child processes per container.' }
        ],
        relatedTopicIds: ['docker-security-hardening', 'docker-troubleshooting']
      },
      {
        id: 'docker-troubleshooting',
        title: 'Troubleshooting Crashes, OOMKills & Logs',
        chapterTitle: 'Debugging Live & Exited Containers',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Ephemeral netshoot sidecars', 'docker inspect OOMKilled', 'Exit 127/137/139/143', 'docker stats streams'],
        shortSummary: 'Diagnose minimal containers without shell bloat using ephemeral netshoot sidecars, inspect metadata, and live cgroup stats.',
        whyImportant: 'Distroless images forbid interactive docker exec sh, requiring shared-namespace ephemeral debugging tools.',
        realWorldUse: 'Tracing live production DNS drops, CrashLoopBackOff causes, and memory leaks safely.',
        explanation: [
          'Attaching an ephemeral debug sidecar via --network container:<id> inspects live target sockets without dirtying production images.',
          'Querying docker inspect .State.ExitCode and .State.OOMKilled distinguishes cgroup OOMKills from segfaults (139) or missing CRLF entrypoints (127).'
        ],
        howItWorks: 'Inspect stopped container logs/state before pruning and attach temporary debuggers only on demand.',
        syntax: "docker inspect --format '{{.State.ExitCode}} oom={{.State.OOMKilled}}' <id>\ndocker run --rm -it --network container:<id> nicolaka/netshoot",
        keyRules: [
          'Keep tcpdump, curl, and vim out of production Dockerfiles.',
          'Inspect .State.OOMKilled and logs before deleting crashed containers.',
          'Know standard exit codes: 127 (ENOENT/CRLF), 137 (OOM/SIGKILL), 139 (SIGSEGV), 143 (SIGTERM).'
        ],
        commonMistakes: [
          'Bloat-installing network debug tools permanently into production images.',
          'Deleting crashed pods or containers before inspecting logs or exit state.'
        ],
        terminology: [
          { term: 'Shared Network Sidecar', definition: 'Ephemeral debug container attaching --network container:<id> to inspect target sockets.' },
          { term: 'Exit 139', definition: 'Segmentation fault termination code (128 + SIGSEGV 11).' }
        ],
        code: `FROM nicolaka/netshoot:latest
CMD ["sh", "-c", "echo Sidecar diagnostic probe attached to target network namespace"]`,
        expectedOutput: 'Sidecar diagnostic probe attached to target network namespace',
        lineByLine: [
          { line: 'FROM nicolaka/netshoot:latest', explanation: 'Dedicated ephemeral network diagnostics toolbox.' },
          { line: 'CMD ...', explanation: 'Attaches cleanly into target container network stack.' }
        ],
        exercise: {
          title: 'Container Inspection Summary',
          question: 'Output "OOMKilled=false ExitCode=0" from an Alpine CMD.',
          requirements: ['Emit exact inspection line'],
          starterCode: 'FROM alpine:3.20\nCMD ["sh", "-c", "echo "]',
          hint: 'Echo OOMKilled=false ExitCode=0 cleanly.',
          testCases: [{ input: '', expectedOutput: 'OOMKilled=false ExitCode=0' }],
          solutionCode: `FROM alpine:3.20
CMD ["sh", "-c", "echo OOMKilled=false ExitCode=0"]`,
          solutionExplanation: 'Mirrors structured diagnostic state queries.'
        },
        mcqs: [
          { q: 'How do you trace TCP traffic inside a Distroless container missing /bin/sh?', opts: ['Reboot host', 'Attach ephemeral netshoot via --network container:<id>', 'Edit shadow', 'Run exec sh'], ans: 1, exp: 'Shares network namespace without touching prod image.' },
          { q: 'Which query checks whether cgroups OOM-killed a stopped container?', opts: ['docker stats', 'docker inspect --format "{{.State.OOMKilled}}" <id>', 'docker top', 'docker history'], ans: 1, exp: 'Inspect exposes kernel termination flags.' },
          { q: 'What typically causes "exec ./start.sh: no such file or directory" when the file exists?', opts: ['Port clash', 'Missing /bin/bash interpreter or CRLF endings in shebang', 'Out of disk', 'SELinux logs'], ans: 1, exp: 'Kernel fails looking up /bin/sh\\r or absent bash.' },
          { q: 'What does docker stats stream live?', opts: ['History', 'CPU%, RAM usage vs quota, net and block I/O', 'Syntax errors', 'Pull counts'], ans: 1, exp: 'Live per-container cgroup telemetry.' },
          { q: 'Which exit code corresponds to SIGSEGV (11)?', opts: ['127', '137', '139', '143'], ans: 2, exp: '128 + 11 = 139.' }
        ],
        relatedTopicIds: ['docker-internals-ns-cgroups', 'docker-supply-chain']
      },
      {
        id: 'docker-supply-chain',
        title: 'Supply Chain, SBOM & Image Scanning',
        chapterTitle: 'CVE Audits, Digests & Attestations',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['@sha256 immutable pinning', 'Trivy/Scout CVE audits', 'BuildKit SBOM generation', 'SLSA provenance'],
        shortSummary: 'Eliminate supply-chain drift using SHA256 base digests, automated CVE scanning, SBOM inventories, and SLSA attestations.',
        whyImportant: 'Mutable tags can change silently after upstream security or supply-chain incidents; SHA256 digests guarantee exact bits.',
        realWorldUse: 'Enterprise CI gating merges on Trivy critical CVEs and signing releases with Cosign.',
        explanation: [
          'Pinning FROM alpine:3.20@sha256:... verifies content cryptographically while Renovate opens safe PR bumps.',
          'BuildKit --sbom=true and --provenance=true attach machine-readable package manifests right inside the OCI index.'
        ],
        howItWorks: 'Pin base images by @sha256, scan with Trivy/Scout, and attach provenance metadata during release.',
        syntax: 'docker buildx build --sbom=true --provenance=true --push .\ntrivy image --severity CRITICAL,HIGH org/app:v1',
        keyRules: [
          'Pin base layers by @sha256:... digest in high-assurance pipelines.',
          'Scan every image for OS and dependency CVEs continuously (not only at PR time).',
          'Emit --sbom=true and --provenance=true attestations in release workflows.'
        ],
        commonMistakes: [
          'Scanning only at initial build misses newly published zero-day CVEs in deployed images.',
          'Deploying floating :v1 tags in Kubernetes instead of immutable SHA256 digests.'
        ],
        terminology: [
          { term: 'SBOM', definition: 'Software Bill of Materials listing every packaged OS and language library in the image.' },
          { term: 'Content Digest (@sha256)', definition: 'Cryptographic hash pinning exact immutable image manifest layers.' }
        ],
        code: `FROM alpine:3.20@sha256:0a4eaa0eecf5f8c050e2bba433f58c052be7587ee8af3e8b3910ef9ab5fbe9f5
LABEL org.opencontainers.image.source="https://github.com/org/svc"
CMD ["sh", "-c", "echo Verified immutable digest + SBOM attestation"]`,
        expectedOutput: 'Verified immutable digest + SBOM attestation',
        lineByLine: [
          { line: 'FROM alpine:3.20@sha256:...', explanation: 'Locks exact bit-for-bit base digest.' },
          { line: 'CMD ...', explanation: 'Reports verified attestation state.' }
        ],
        exercise: {
          title: 'Immutable SHA256 Base Pin',
          question: 'Pin alpine:3.20@sha256:0a4eaa0eecf5f8c050e2bba433f58c052be7587ee8af3e8b3910ef9ab5fbe9f5 and echo "Digest verified".',
          requirements: ['Keep full @sha256 base line', 'Print Digest verified'],
          starterCode: 'FROM alpine:3.20@sha256:0a4eaa0eecf5f8c050e2bba433f58c052be7587ee8af3e8b3910ef9ab5fbe9f5\nCMD ["sh", "-c", "echo "]',
          hint: 'Insert Digest verified after echo.',
          testCases: [{ input: '', expectedOutput: 'Digest verified' }],
          solutionCode: `FROM alpine:3.20@sha256:0a4eaa0eecf5f8c050e2bba433f58c052be7587ee8af3e8b3910ef9ab5fbe9f5
CMD ["sh", "-c", "echo Digest verified"]`,
          solutionExplanation: 'Enforces cryptographic base-image immutability.'
        },
        mcqs: [
          { q: 'Why does @sha256 pinning beat bare :3.20 tags?', opts: ['Faster DNS', 'Digest stays bit-for-bit immutable even if upstream mutates the tag', 'Auto rootless', 'Skips extract'], ans: 1, exp: 'Content hashes protect against silent tag tampering.' },
          { q: 'What does an attached SBOM list?', opts: ['CPU metrics', 'All OS packages and language libraries inside image layers', 'Port maps', 'Firewall rules'], ans: 1, exp: 'Enables rapid CVE blast-radius audits.' },
          { q: 'Which tools scan images for critical OS/language CVEs?', opts: ['htop', 'trivy / docker scout', 'netstat', 'chmod'], ans: 1, exp: 'Standard CVE vulnerability scanners.' },
          { q: 'Which buildx flags embed SBOM and SLSA provenance?', opts: ['--debug', '--sbom=true --provenance=true', '--squash', '--privileged'], ans: 1, exp: 'Generates SPDX SBOM + provenance attestations.' },
          { q: 'How do Renovate or Dependabot keep digest-pinned Dockerfiles patched?', opts: ['Strip digests', 'Open automated PRs bumping base digests cleanly', 'Skip tests', 'Rewrite scratch'], ans: 1, exp: 'Combines immutability with continuous patching.' }
        ],
        relatedTopicIds: ['docker-security-hardening', 'docker-interview-prep']
      }
    ]
  },
  {
    id: 'docker-m5-projects-interview',
    title: 'Module 5: Projects & Interview Prep',
    description: 'Hardened Node API image, full-stack Compose architecture, and senior container engineering interview prep.',
    topics: [
      {
        id: 'docker-proj-api',
        title: 'Project: Hardened Multi-Stage Service Image',
        chapterTitle: 'Capstone Production Dockerfile',
        difficulty: 'Intermediate',
        estimatedMinutes: 20,
        subtopics: ['BuildKit cache mount', 'Compiler stripping', 'Numeric non-root UID 1000', 'Exec CMD PID 1'],
        shortSummary: 'Synthesize multi-stage compilation, BuildKit caches, COPY --chown, numeric USER, and exec CMD into a production API container.',
        whyImportant: 'Serves as an organization-wide golden Dockerfile template for Node, Python, and Go services.',
        realWorldUse: 'Hardening microservice images prior to EKS, GKE, or ECS deployment.',
        explanation: [
          'Builder compiles production bundles with warm npm caches, then runtime inherits strictly compiled output owned by non-root UID 1000.',
          'Exec CMD runs Node directly as PID 1 on unprivileged port 8080 for immediate SIGTERM draining.'
        ],
        howItWorks: 'Split build and runtime FROM stages, copy strictly ./dist, drop root via USER 1000, and run exec CMD.',
        syntax: 'FROM node:22-alpine AS builder\n...\nFROM node:22-alpine AS runtime',
        keyRules: [
          'Exclude TypeScript compilers and devDependencies from runtime.',
          'Run unprivileged UID 1000 on port 8080.',
          'Launch directly via exec JSON array CMD.'
        ],
        commonMistakes: [
          'Copying full host node_modules including devDependencies into runtime.',
          'Omitting array brackets on final CMD.'
        ],
        terminology: [
          { term: 'Golden Image Template', definition: 'Organization-vetted multi-stage hardening blueprint.' },
          { term: 'SIGTERM Drain', definition: 'Graceful shutdown closing active sockets cleanly prior to exit.' }
        ],
        code: `# syntax=docker/dockerfile:1
FROM node:22-alpine AS builder
WORKDIR /src
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app
COPY --from=builder --chown=node:node /src/dist ./dist
USER 1000
EXPOSE 8080
CMD ["node", "dist/index.js"]`,
        expectedOutput: 'Built hardened service image (uid=1000, port=8080, multi-stage)',
        lineByLine: [
          { line: 'RUN --mount=type=cache,target=/root/.npm npm ci', explanation: 'Caches npm tarballs securely during build.' },
          { line: 'COPY --from=builder --chown=node:node /src/dist ./dist', explanation: 'Transfers compiled artifact only with single-layer ownership.' },
          { line: 'USER 1000', explanation: 'Locks runtime to numeric unprivileged UID.' }
        ],
        exercise: {
          title: 'Harden Node Runtime Stage',
          question: 'Add numeric USER 1000 and EXPOSE 8080 prior to CMD ["node", "dist/server.js"].',
          requirements: ['Set USER 1000', 'Set EXPOSE 8080'],
          starterCode: 'FROM node:22-alpine\nWORKDIR /app\nCOPY --chown=1000:1000 dist ./dist\n\n\nCMD ["node", "dist/server.js"]',
          hint: 'Insert USER 1000 and EXPOSE 8080 above CMD.',
          testCases: [{ input: '', expectedOutput: 'Hardened Node API listening on 8080 (uid=1000)' }],
          solutionCode: `FROM node:22-alpine
WORKDIR /app
COPY --chown=1000:1000 dist ./dist
USER 1000
EXPOSE 8080
CMD ["node", "dist/server.js"]`,
          solutionExplanation: 'Completes least-privilege runtime configuration cleanly.'
        },
        mcqs: [
          { q: 'Why copy only ./dist into the runtime stage?', opts: ['Node drops TS comments', 'Excludes compilers, tests, and devDependencies to trim size and CVEs', 'Turns JS into binary', 'Bans dotfiles'], ans: 1, exp: 'Minimal runtime holds strictly production code.' },
          { q: 'Which sets ownership without doubling file storage?', opts: ['RUN chown -R', 'COPY --from=builder --chown=node:node', 'USER after COPY', 'ENV UID'], ans: 1, exp: 'Assigns ownership atomically on layer write.' },
          { q: 'Which signal shuts down PID 1 Node cleanly?', opts: ['SIGKILL', 'SIGTERM', 'SIGHUP', 'SIGUSR1'], ans: 1, exp: 'Exec Node traps SIGTERM cleanly.' },
          { q: 'Why EXPOSE 8080 instead of 80?', opts: ['Non-root UID 1000 lacks cap_net_bind_service for ports < 1024', 'Docker bans 80', 'HTTP/2 rule', 'Alpine rule'], ans: 0, exp: 'High ports work natively without root.' },
          { q: 'Which command verifies heavy builder layers are absent?', opts: ['docker ps', 'docker history <tag>', 'docker logs', 'docker network ls'], ans: 1, exp: 'Shows committed final layer weights.' }
        ],
        relatedTopicIds: ['docker-multistage', 'docker-proj-compose-stack']
      },
      {
        id: 'docker-proj-compose-stack',
        title: 'Project: Compose Full-Stack Blueprint',
        chapterTitle: 'Capstone Multi-Service Development & DB Topology',
        difficulty: 'Intermediate',
        estimatedMinutes: 20,
        subtopics: ['Frontend vs internal backend nets', 'pg_isready healthchecks', 'docker compose up --wait', '.env secrets separation'],
        shortSummary: 'Wire reverse proxies, APIs, healthchecked databases, isolated networks, and persistent volumes into one clean Compose stack.',
        whyImportant: 'Eliminates manual multi-service onboarding steps while isolating backend data subnets from edge ingress.',
        realWorldUse: 'Standardized developer laptops and ephemeral integration test pipelines.',
        explanation: [
          'Separating frontend-edge and backend-internal networks stops compromised edge containers from talking directly to databases.',
          'Running docker compose up -d --wait in CI blocks tests safely until pg_isready passes healthchecks.'
        ],
        howItWorks: 'Declare segmented bridges, healthcheck probes, named database volumes, and keep real .env files out of Git.',
        syntax: 'docker compose up -d --wait && docker compose ps',
        keyRules: [
          'Keep databases strictly on internal backend networks.',
          'Gate API boot on db condition: service_healthy.',
          'Ignore .env secrets via .gitignore and track .env.example templates.'
        ],
        commonMistakes: [
          'Placing proxy, app, and Postgres on one open network.',
          'Committing live database secrets directly inside compose.yaml.'
        ],
        terminology: [
          { term: 'Network Segmentation', definition: 'Separating public ingress bridges from isolated backend database subnets.' },
          { term: '--wait', definition: 'Compose flag blocking until every healthchecked service stabilizes.' }
        ],
        code: `FROM alpine:3.20
CMD ["sh", "-c", "echo Stack up: proxy(80) -> api(8080) -> postgres(5432, internal-net, named-vol)"]`,
        expectedOutput: 'Stack up: proxy(80) -> api(8080) -> postgres(5432, internal-net, named-vol)',
        lineByLine: [
          { line: 'CMD ...', explanation: 'Confirms isolated proxy/api/db network topology and volume.' }
        ],
        exercise: {
          title: 'Stack Health Confirmation',
          question: 'Print "Full-stack healthchecks verified" from Alpine CMD.',
          requirements: ['Emit exact verification output'],
          starterCode: 'FROM alpine:3.20\nCMD ["sh", "-c", "echo "]',
          hint: 'Insert Full-stack healthchecks verified after echo.',
          testCases: [{ input: '', expectedOutput: 'Full-stack healthchecks verified' }],
          solutionCode: `FROM alpine:3.20
CMD ["sh", "-c", "echo Full-stack healthchecks verified"]`,
          solutionExplanation: 'Confirms end-to-end orchestration readiness.'
        },
        mcqs: [
          { q: 'Why separate frontend and internal backend networks in Compose?', opts: ['More bandwidth', 'Prevents compromised edge proxies from dialing databases directly', 'Compose rule', 'Less RAM'], ans: 1, exp: 'Network isolation limits lateral movement.' },
          { q: 'Which flag waits for service_healthy checks to pass in CI?', opts: ['--detach', '--wait', '--force-recreate', '--abort-on-container-exit'], ans: 1, exp: 'Blocks cleanly until healthy.' },
          { q: 'Why probe Postgres with pg_isready -U postgres?', opts: ['Dumps schema', 'Confirms real SQL readiness instead of brittle sleep timers', 'Reindexes', 'Clears WAL'], ans: 1, exp: 'Verifies live connection acceptance.' },
          { q: 'How do you execute one-off DB migrations cleanly?', opts: ['docker compose run --rm api npm run migrate', 'docker compose build', 'docker push', 'docker attach'], ans: 0, exp: 'Runs isolated ephemeral container then removes it.' },
          { q: 'Why exclude .env from Git while committing compose.yaml?', opts: ['Compose crashes', 'Protects secrets from commit history leaks', 'Git corrupts =', 'Windows only'], ans: 1, exp: 'Commit sanitized .env.example templates instead.' }
        ],
        relatedTopicIds: ['docker-compose-networks', 'docker-interview-prep']
      },
      {
        id: 'docker-interview-prep',
        title: 'Interview Prep: Container Architecture',
        chapterTitle: 'Layers, Copy-on-Write, Security & Signals',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['PID 1 signal immunity', 'Immutable layer secret leaks', 'tini / --init zombie reaping', 'OverlayFS CoW shadow'],
        shortSummary: 'Answer senior container internals questions clearly: PID 1 signal semantics, zombie reaping, OverlayFS diffs, and layer leaks.',
        whyImportant: 'Tests genuine systems intuition rather than memorized Docker commands.',
        realWorldUse: 'Production incident postmortems and platform engineering interviews.',
        explanation: [
          'The Linux kernel exempts PID 1 from default SIGTERM/SIGINT actions, requiring binaries to catch signals explicitly or wrap via tini/--init.',
          'Append-only image layers preserve secrets deleted in subsequent RUN commands, requiring single-RUN cleanup or BuildKit secret mounts.'
        ],
        howItWorks: 'Trace upperdir CoW overrides, reap orphans with --init/tini, and pair multi-stage builds with Distroless.',
        syntax: 'docker history <img> | docker inspect <id> | docker buildx build',
        keyRules: [
          'OverlayFS upperdir shadows lowerdir files inside the merged mount.',
          'Use --init or tini when container processes fork unmanaged background children.',
          'Secrets deleted in later RUN steps stay readable in earlier tar layers.'
        ],
        commonMistakes: [
          'Using separate RUN rm secret.key assuming it erases history.',
          'Running child-spawning processes directly as PID 1 without signal/zombie reaping.'
        ],
        terminology: [
          { term: 'tini (--init)', definition: 'Minimal init wrapper reaping orphaned zombie child processes and forwarding SIGTERM cleanly.' },
          { term: 'upperdir', definition: 'OverlayFS writable container directory storing runtime mutations atop read-only lowerdir layers.' }
        ],
        code: `FROM gcr.io/distroless/static-debian12:nonroot
COPY --chown=nonroot:nonroot app /app
ENTRYPOINT ["/app"]`,
        expectedOutput: 'Interview reference: Distroless static binary, uid=nonroot, PID 1 exec',
        lineByLine: [
          { line: 'FROM gcr.io/distroless/static-debian12:nonroot', explanation: 'Minimal zero-shell runtime base.' },
          { line: 'ENTRYPOINT ["/app"]', explanation: 'Executes static binary directly as PID 1.' }
        ],
        exercise: {
          title: 'Distroless Exec Reference',
          question: 'Complete ENTRYPOINT ["/app"] in JSON exec form on Distroless.',
          requirements: ['Use JSON array ENTRYPOINT ["/app"]'],
          starterCode: 'FROM gcr.io/distroless/static-debian12:nonroot\nCOPY app /app\n',
          hint: 'Append ENTRYPOINT ["/app"].',
          testCases: [{ input: '', expectedOutput: 'Exec ENTRYPOINT ["/app"] active on Distroless' }],
          solutionCode: `FROM gcr.io/distroless/static-debian12:nonroot
COPY app /app
ENTRYPOINT ["/app"]`,
          solutionExplanation: 'Combines minimal Distroless attack surface with clean PID 1 signal dispatch.'
        },
        mcqs: [
          { q: 'Why does PID 1 ignore unhandled SIGTERM in Linux?', opts: ['No perms', 'Kernel protects init PID 1 from default termination unless explicit handlers are installed', 'Double RAM', 'Ignored > 100'], ans: 1, exp: 'Dumb PID 1 scripts ignore docker stop until 10s SIGKILL.' },
          { q: 'If secret.key is copied in RUN 3 and deleted in RUN 4, is it gone from the image?', opts: ['Yes', 'No — layer 3 still holds secret.key verbatim', 'Docker Hub wipes it', 'Encrypted'], ans: 1, exp: 'Layers are append-only immutable diffs.' },
          { q: 'What problem does tini (--init) solve?', opts: ['Disk IOPS', 'Reaps zombie child processes and forwards signals reliably', 'Scans CVEs', 'Multi-arch'], ans: 1, exp: 'Prevents PID table exhaustion from zombie orphans.' },
          { q: 'In OverlayFS, which directory wins when both lowerdir and upperdir contain /etc/app.conf?', opts: ['lowerdir', 'upperdir shadows lowerdir in the merged view', 'Merged diff', 'Boot crash'], ans: 1, exp: 'Writable upperdir takes precedence cleanly.' },
          { q: 'Why prefer multi-stage + Distroless over Ubuntu for Go/Rust?', opts: ['Ubuntu lacks net', 'Drops image size dramatically and strips unused shells/tools/CVEs', 'No K8s', 'Faster CPU'], ans: 1, exp: 'Minimizes operational size and vulnerability exposure.' }
        ],
        relatedTopicIds: ['docker-security-hardening', 'docker-internals-ns-cgroups']
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'docker-proj-1',
    title: 'Hardened Multi-Stage Node API Container',
    difficulty: 'Beginner',
    overview: 'Build a slim production microservice Dockerfile implementing multi-stage compilation, non-root UID, and exec-form startup.',
    objectives: [
      'Separate build-time dependencies from final production runtime',
      'Set non-root ownership in one layer using COPY --chown',
      'Run the API directly as PID 1 via JSON array CMD'
    ],
    requiredConcepts: ['Multi-Stage Builds', 'Non-Root Users', 'Exec-Form CMD'],
    steps: [
      'Start a named AS builder stage compiling TypeScript/bundles.',
      'Begin clean node:22-alpine runtime stage discarding compiler tools.',
      'Transfer compiled artifacts via COPY --from=builder --chown=node:node.',
      'Drop privileges via USER 1000 and launch with exec CMD.'
    ],
    sourceCode: `FROM node:22-alpine AS builder
WORKDIR /src
COPY package.json ./
RUN npm ci
COPY . .

FROM node:22-alpine
WORKDIR /app
COPY --from=builder --chown=node:node /src/server.js ./
USER 1000
EXPOSE 8080
CMD ["node", "server.js"]`,
    expectedResult: 'Image hardened: non-root uid=1000, multi-stage stripped',
    explanation: 'Multi-stage separation removes build toolchains and reduces CVE surface while non-root execution protects host infrastructure.',
    extensions: [
      'Add BuildKit cache mount --mount=type=cache,target=/root/.npm in builder.',
      'Attach an HTTP HEALTHCHECK polling /healthz cleanly.'
    ],
    languageLabel: 'Dockerfile'
  },
  {
    id: 'docker-proj-2',
    title: 'Full-Stack Segmented Docker Compose Blueprint',
    difficulty: 'Intermediate',
    overview: 'Architect a multi-container stack separating edge proxy and backend API from internal database storage with health-gated booting.',
    objectives: [
      'Define isolated edge and backend internal networks',
      'Enforce condition: service_healthy readiness before API startup',
      'Persist database state safely inside named volumes'
    ],
    requiredConcepts: ['Docker Networking', 'Compose Health Gating', 'Named Volumes'],
    steps: [
      'Create clean backend internal: true network for Postgres.',
      'Configure HEALTHCHECK probing pg_isready.',
      'Map host ports explicitly to 127.0.0.1 for local dev safety.',
      'Verify full stack readiness via docker compose up -d --wait.'
    ],
    sourceCode: `FROM postgres:16-alpine
ENV POSTGRES_DB=appdb
HEALTHCHECK --interval=10s --timeout=3s CMD pg_isready -U postgres || exit 1
VOLUME ["/var/lib/postgresql/data"]`,
    expectedResult: 'Database volume + healthcheck contract verified',
    explanation: 'Pairing HEALTHCHECK probes with isolated Compose bridge networks prevents startup race crashes and locks down DB reachability.',
    extensions: [
      'Add an optional pgAdmin service gated under profiles: [debug].',
      'Enforce container RAM quotas under deploy.resources.limits.'
    ],
    languageLabel: 'Dockerfile'
  },
  {
    id: 'docker-proj-3',
    title: 'Zero-Shell Distroless Multi-Arch CI Build',
    difficulty: 'Advanced',
    overview: 'Build an immutable, digest-pinned, multi-architecture (amd64 + arm64) static Go binary packaged into Distroless.',
    objectives: [
      'Avoid QEMU bottlenecks using FROM --platform=$BUILDPLATFORM cross-compilation',
      'Package compiled ELF artifact into zero-shell Distroless nonroot',
      'Pin base layers by SHA256 digest and verify SBOM/CVE clean status'
    ],
    requiredConcepts: ['Buildx Cross-Compilation', 'Distroless Hardening', 'Supply-Chain Digests'],
    steps: [
      'Configure builder on native $BUILDPLATFORM injecting $TARGETOS and $TARGETARCH.',
      'Disable CGO cleanly to eliminate dynamic libc dependencies.',
      'Copy static binary into gcr.io/distroless/static-debian12:nonroot.',
      'Build manifest index with --sbom=true --provenance=true --push.'
    ],
    sourceCode: `FROM --platform=$BUILDPLATFORM golang:1.23-alpine AS builder
ARG TARGETOS TARGETARCH
WORKDIR /src
COPY . .
RUN GOOS=$TARGETOS GOARCH=$TARGETARCH CGO_ENABLED=0 go build -o /out/svc .

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder --chown=nonroot:nonroot /out/svc /svc
ENTRYPOINT ["/svc"]`,
    expectedResult: 'Distroless multi-arch binary verified (size < 15MB, zero shell)',
    explanation: 'Native cross-compilation paired with shell-less Distroless achieves peak CI speed alongside minimal production CVE footprint.',
    extensions: [
      'Sign published OCI digest in CI using keyless Cosign.',
      'Inspect runtime traffic safely via ephemeral nicolaka/netshoot sidecars.'
    ],
    languageLabel: 'Dockerfile'
  }
];

export const batch7DockerCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules,
  projects
};
