import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

export const batch6SystemDesignCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'sd-m1-estimation-basics',
      title: 'Module 1: Scale Estimation, Latency Numbers & Networking Ingress',
      description: 'Master back-of-the-envelope capacity math, QPS/storage/bandwidth sizing, load balancing algorithms, and DNS/Anycast routing.',
      topics: [
        {
          id: 'sd-back-of-envelope',
          title: 'Back-of-the-Envelope Capacity & QPS Estimation',
          chapterTitle: 'Capacity Math: QPS, Storage & Peak Multipliers',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['DAU -> Avg & Peak QPS', '86,400 ~ 10^5 Seconds/Day', '5-Year Storage Sizing', 'Bandwidth Limits'],
          shortSummary: 'Estimate requests/sec, peak traffic spikes (3x), daily/5-year storage, and egress bandwidth in 60 seconds during design reviews.',
          whyImportant: 'Knowing whether a feature sends `50 QPS` (1 Postgres box) vs `500,000 QPS` (distributed caches & sharding) prevents wildly wrong architecture choices.',
          realWorldUse: 'Sizing object storage, read replicas, and peak egress bills before writing a URL shortener or feed service.',
          explanation: [
            'One day holds `86,400` seconds (~`10^5` for fast mental math): `10M requests/day / 100,000 ≈ 100 avg QPS`, peaking 3–5x during diurnal surges or viral bursts (`300–500 peak QPS`).',
            'Multiply daily write bytes by `365 * 5 (~1,825)` for 5-year storage footprints, adding replication factors (`3x`) before selecting single-node vs sharded clusters.'
          ],
          howItWorks: 'Round clean powers of ten (`1 KB`, `1 MB`, `10^5 sec/day`), factor read:write ratios (typically 100:1 on feeds/URLs), and identify your primary bottleneck early (CPU, RAM, Disk IOPS, or Network Bandwidth).',
          syntax: 'AvgQPS = DailyEvents / 86400\nPeakQPS ≈ AvgQPS * PeakFactor (3x–5x)',
          keyRules: [
            'Memorize `1 day ≈ 10^5 seconds` (`86,400`) and powers of 10 (`K=10^3, M=10^6, B=10^9`).',
            'Separate Read QPS from Write QPS cleanly (`100:1` reads steer toward caching + replicas, not write sharding).',
            'Include replication (`x3`) and backups when computing real storage capacity.'
          ],
          commonMistakes: [
            'Provisioning infrastructure purely for 24-hour Average QPS and crashing during 3x evening peaks.',
            'Confusing Mbps (megabits/sec) network pipe ratings with MB/s (megabytes/sec — factor of 8!).'
          ],
          terminology: [
            { term: 'QPS / RPS', definition: 'Queries or Requests Per Second sustained or peaked against an API tier.' },
            { term: 'Read-to-Write Ratio', definition: 'Balance separating read queries from mutations, dictating cache vs write-sharding strategies.' },
            { term: 'Egress Bandwidth', definition: 'Bytes/sec pushed outbound from servers/CDNs toward clients.' }
          ],
          code: `function estimateSystem(dau, reqsPerUserDay, kbPerReq) {
  const totalReqs = dau * reqsPerUserDay;
  const avgQps = Math.round(totalReqs / 86400);
  const peakQps = avgQps * 3;
  const dailyGb = Number(((totalReqs * kbPerReq) / (1024 * 1024)).toFixed(1));
  return { avgQps, peakQps, dailyGb };
}
console.log(JSON.stringify(estimateSystem(5_000_000, 10, 2)));`,
          expectedOutput: `{"avgQps":579,"peakQps":1737,"dailyGb":95.4}`,
          lineByLine: [
            { line: 'const avgQps = Math.round(totalReqs / 86400);', explanation: 'Converts daily traffic cleanly into average per-second load.' },
            { line: 'const peakQps = avgQps * 3;', explanation: 'Applies peak multiplier so clusters handle rush-hour spikes comfortably.' }
          ],
          exercise: {
            title: '5-Year Storage Sizer (With 3x Replication)',
            question: 'Compute total TB needed across `5` years (`1825` days) at `dailyGb = 200` GB/day with `repFactor = 3` (`1095` TB).',
            requirements: ['Account for multi-year retention and 3x replication factor'],
            starterCode: `function fiveYearStorageTb(dailyGb, years = 5, repFactor = 3) {
  // Return integer TB (1 TB = 1000 GB decimal)
}
console.log(fiveYearStorageTb(200));`,
            hint: '`dailyGb * 365 * years * repFactor / 1000`.',
            testCases: [
              { input: '', expectedOutput: '1095' }
            ],
            solutionCode: `function fiveYearStorageTb(dailyGb, years = 5, repFactor = 3) {
  return Math.round((dailyGb * 365 * years * repFactor) / 1000);
}
console.log(fiveYearStorageTb(200));`,
            solutionExplanation: 'Multiplication catches replication overhead early so clusters never hit surprise disk limits.'
          },
          mcqs: [
            { q: 'With 10,000,000 requests/day, approximate Average QPS (`86,400 ~ 100,000` sec/day) is:', opts: ['1 QPS', '~115 QPS', '10,000 QPS', '1,000,000 QPS'], ans: 1, exp: '`10^7 / 86,400 ≈ 115.7` QPS.' },
            { q: 'Why always multiply Average QPS by ~3x–5x when sizing cluster node counts?', opts: ['DNS caches expire', 'Real human traffic clusters into busy daytime/evening peaks rather than flat uniform curves', 'HTTPS doubles packets', 'JSON adds headers'], ans: 1, exp: 'Average-only provisioning collapses during daily spikes.' },
            { q: 'If writes add `100 GB/day` and DB stores 3 replicas (`RF=3`), actual disk growth per day is:', opts: ['33 GB', '100 GB', '300 GB', '1 TB'], ans: 2, exp: 'Each logical write persists across 3 replica volumes.' },
            { q: 'A 100:1 Read-to-Write URL shortener scales best first by introducing:', opts: ['Write sharding across 50 SQL masters immediately', 'Read-through Redis cache + read replicas', 'Full-table locks', 'Disabled indexes'], ans: 1, exp: 'Offloading 99% of reads from DB saves massive capacity effortlessly.' },
            { q: 'Approximately how many MB/s can a 1 Gbps NIC transmit theoretically?', opts: ['1,000 MB/s', '~125 MB/s (1000 Mb / 8)', '12.5 MB/s', '8 GB/s'], ans: 1, exp: '8 bits per byte divides gigabits by 8.' }
          ]
        },
        {
          id: 'sd-load-balancing',
          title: 'Load Balancers (L4 vs L7), Health Checks & Sticky Risks',
          chapterTitle: 'L4/L7 Load Balancing & Failover',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['L4 Packet NAT vs L7 HTTP Termination', 'Least Connections vs Round Robin', 'Active vs Passive Health Checks', 'Stateless Sessions'],
          shortSummary: 'Distribute traffic cleanly across stateless backend tiers using L4/L7 load balancers, health checks, and external session stores.',
          whyImportant: 'Storing session state in server RAM requires brittle sticky sessions and breaks zero-downtime rolling restarts.',
          realWorldUse: 'Terminating TLS at an L7 ALB, routing `/api` vs `/static` targets, and ejecting unhealthy backends automatically.',
          explanation: [
            '**L4 Load Balancers** route raw TCP/UDP flows strictly by IP + Port at massive packet speeds without inspecting payloads. **L7 Load Balancers** terminate TLS, inspect HTTP paths/cookies/headers, apply rate limits, and distribute requests intelligently across pools.',
            'Always keep API nodes **stateless** (sessions in Redis/JWTs) so **Least Connections** or **Round Robin** balances freely and autoscaling pods spin up or drain cleanly.'
          ],
          howItWorks: 'LBs probe `/healthz` periodically (`active checks`), track backend `5xx` failure thresholds (`passive circuit breakers`), and drain in-flight requests cleanly on `SIGTERM`.',
          syntax: 'Client -> TLS L7 ALB (/api/*) -> Pool [Node1, Node2, Node3] -> Redis Session Store',
          keyRules: [
            'Avoid stateful in-memory sticky sessions — one noisy user or pod restart breaks session availability.',
            'Deep `/healthz` probes checking downstream DB should distinguish *readiness* (stop sending traffic) from *liveness* (kill hung process — avoid cascading restarts when DB blips!).',
            'Use **Least Connections** over strict Round Robin when request durations vary heavily.'
          ],
          commonMistakes: [
            'Making `/livez` restart Kubernetes pods whenever Postgres hiccups for 2 seconds — rebooting the entire fleet simultaneously!'
          ],
          terminology: [
            { term: 'L4 vs L7 Load Balancer', definition: 'L4 forwards TCP/UDP streams by IP:port; L7 inspects HTTP/gRPC headers, paths, and cookies.' },
            { term: 'Least Connections', definition: 'Routing algorithm dispatching incoming requests to the server with fewest active open connections.' },
            { term: 'Graceful Draining', definition: 'Marking an outgoing server unhealthy for new traffic while finishing existing in-flight requests.' }
          ],
          code: `function pickLeastConn(nodes) {
  return [...nodes].filter(n => n.healthy).sort((a, b) => a.active - b.active)[0] || null;
}
console.log(pickLeastConn([
  { id: 'n1', healthy: true, active: 18 },
  { id: 'n2', healthy: false, active: 0 },
  { id: 'n3', healthy: true, active: 5 }
]).id);`,
          expectedOutput: `n3`,
          lineByLine: [
            { line: '.filter(n => n.healthy).sort((a, b) => a.active - b.active)[0]', explanation: 'Excludes failing backends immediately and directs new work onto the lightest loaded node.' }
          ],
          exercise: {
            title: 'Weighted Round-Robin Selector',
            question: 'Given capacities `[ { id: "A", weight: 2 }, { id: "B", weight: 1 } ]`, expand schedule slots returning `["A", "A", "B"]` cleanly.',
            requirements: ['Proportional slot dispatch honoring heterogeneous instance weights'],
            starterCode: `function expandWeights(nodes) {
  // Return expanded array repeating node.id 'weight' times
}
console.log(expandWeights([{ id: 'A', weight: 2 }, { id: 'B', weight: 1 }]).join(','));`,
            hint: 'Push `n.id` `n.weight` times inside a nested loop.',
            testCases: [
              { input: '', expectedOutput: 'A,A,B' }
            ],
            solutionCode: `function expandWeights(nodes) {
  const slots = [];
  for (const n of nodes) for (let i = 0; i < n.weight; i++) slots.push(n.id);
  return slots;
}
console.log(expandWeights([{ id: 'A', weight: 2 }, { id: 'B', weight: 1 }]).join(','));`,
            solutionExplanation: 'Send 2x traffic proportionally to 2x larger hardware nodes.'
          },
          mcqs: [
            { q: 'Why can an L7 Load Balancer route `/payments` vs `/search` to separate services while an L4 balancer cannot?', opts: ['L7 uses UDP', 'L7 terminates TLS and parses HTTP paths/headers, whereas L4 sees only opaque TCP IP:port packets', 'L4 checks JWTs', 'L7 runs in browser'], ans: 1, exp: 'Payload/header routing happens strictly at Application Layer 7.' },
            { q: 'Why is tying Kubernetes `/liveness` directly to a Postgres `SELECT 1` probe dangerous?', opts: ['SQL is fast', 'A 2-second DB hiccup fails `/liveness` on ALL API pods simultaneously, rebooting your whole fleet!', 'Saves CPU', 'Breaks CSS'], ans: 1, exp: 'Put DB dependency checks on `/readiness`, keeping `/liveness` strictly for local process deadlock detection.' },
            { q: 'When does Least Connections beat simple Round Robin?', opts: ['Static tiny 1ms hits', 'Variable workloads where some queries take 10ms and heavy exports take 4s', '2-node idle cluster', 'DNS UDP'], ans: 1, exp: 'Prevents slow requests from piling onto unlucky Round-Robin servers.' },
            { q: 'Why store user sessions in Redis/signed tokens instead of Node.js server memory?', opts: ['Redis uses more bytes', 'Enables stateless autoscaling, zero-downtime rolling deploys, and clean load balancing without sticky locks', 'Blocks HTTPS', 'Disables CORS'], ans: 1, exp: 'Any healthy backend instance serves any user identically.' },
            { q: 'What happens during Graceful Connection Draining before terminating a pod?', opts: ['Kills active sockets immediately', 'Stops routing NEW requests while letting live in-flight responses finish cleanly up to timeout', 'Clears DNS', 'Drops SQL indexes'], ans: 1, exp: 'Prevents 502 errors during normal deploys and scale-down.' }
          ]
        },
        {
          id: 'sd-cdn-caching',
          title: 'CDNs, Caching Strategies & Cache Stampede Defense',
          chapterTitle: 'CDNs, Write Policies & Stampede Protection',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Edge CDN & Anycast', 'Cache-Aside vs Write-Through', 'Thundering Herd / Stampede', 'Singleflight & Jitter TTL'],
          shortSummary: 'Accelerate global reads via Edge CDNs and Redis while avoiding stale cache corruption and thundering-herd DB collapses when hot keys expire.',
          whyImportant: 'When a popular homepage cache key expires under 10,000 concurrent readers, all 10,000 stampede straight to Postgres simultaneously crashing the DB!',
          realWorldUse: 'Adding randomized TTL jitter, singleflight request coalescing, and `stale-while-revalidate` edge CDN headers.',
          explanation: [
            '**Cache-Aside (Lazy Loading)**: read cache first; on miss, fetch DB, populate cache with TTL, and return. Keep eviction LRU and invalidate explicitly on writes.',
            '**Cache Stampede (Thundering Herd)**: if 5,000 requests miss an expired hot key simultaneously, every worker queries the database concurrently. Fix with **Singleflight locks** (one in-flight fetch shares one result), **TTL jitter** (`ttl + rand()`), and background refresh.'
          ],
          howItWorks: 'Edge CDNs terminate TLS close to users, cache immutable hashed assets forever (`max-age=31536000, immutable`), and guard origin DBs via singleflight coalescing.',
          syntax: 'Cache-Control: public, max-age=60, stale-while-revalidate=300\nAssets (/app.8f9c2.js): Cache-Control: public, max-age=31536000, immutable',
          keyRules: [
            'Never set identical fixed TTLs (`3600s`) across 10,000 batch keys — add +/-15% random jitter to prevent synchronized expiration waves.',
            'Protect expensive hot keys with request coalescing (`singleflight`) or probabilistic early refresh.',
            'Never use `public` CDN `Cache-Control` on personalized authenticated responses (`/api/me`) — use `private, no-store`!'
          ],
          commonMistakes: [
            'Returning `Cache-Control: public` on `/account` at a CDN — caching User A’s profile and serving it publicly to User B!'
          ],
          terminology: [
            { term: 'Cache Stampede', definition: 'Thousands of concurrent cache misses hitting an unprotected origin database simultaneously when a hot key expires.' },
            { term: 'Singleflight', definition: 'Request coalescing ensuring only ONE worker computes an uncached key while concurrent callers await that single promise.' },
            { term: 'Cache-Aside', definition: 'Pattern where app code checks cache first, loading from DB and setting TTL only upon miss.' }
          ],
          code: `function makeCacheAside() {
  const store = new Map(), db = { u1: 'Alice', u2: 'Bob' };
  let dbHits = 0;
  return {
    get(k) {
      if (store.has(k)) return store.get(k);
      dbHits++;
      store.set(k, db[k]);
      return db[k];
    },
    hits: () => dbHits
  };
}
const c = makeCacheAside();
c.get('u1'); c.get('u1'); c.get('u2');
console.log('DB calls:', c.hits());`,
          expectedOutput: `DB calls: 2`,
          lineByLine: [
            { line: 'if (store.has(k)) return store.get(k);', explanation: 'Serves subsequent repeated reads directly from fast in-memory store.' }
          ],
          exercise: {
            title: 'TTL Jitter & Anti-Stampede Range',
            question: 'Write `jitterTtl(baseSec, ratio, randUnit)` returning `Math.round(baseSec * (1 - ratio + 2 * ratio * randUnit))` (`baseSec=100, ratio=0.1, rand=0.5 -> 100`).',
            requirements: ['Spread expirations evenly within `[base*(1-r), base*(1+r)]`'],
            starterCode: `function jitterTtl(baseSec, ratio, randUnit) {
  // Compute jittered TTL seconds
}
console.log(jitterTtl(100, 0.1, 0), jitterTtl(100, 0.1, 0.5), jitterTtl(100, 0.1, 1));`,
            hint: 'Return `Math.round(baseSec * (1 - ratio + 2 * ratio * randUnit))`.',
            testCases: [
              { input: '', expectedOutput: '90 100 110' }
            ],
            solutionCode: `function jitterTtl(baseSec, ratio, randUnit) {
  return Math.round(baseSec * (1 - ratio + 2 * ratio * randUnit));
}
console.log(jitterTtl(100, 0.1, 0), jitterTtl(100, 0.1, 0.5), jitterTtl(100, 0.1, 1));`,
            solutionExplanation: 'Desynchronizes bulk cache key expirations smoothly across time.'
          },
          mcqs: [
            { q: 'What catastrophe happens if 8,000 requests miss one expired homepage Redis key at the exact same millisecond?', opts: ['Redis deletes RAM', 'Cache Stampede (Thundering Herd) sends 8,000 identical heavy queries slamming the DB concurrently', 'CDN switches to HTTP/1.0', 'DNS resets'], ans: 1, exp: 'Singleflight locking or early stale refresh protects origin databases cleanly.' },
            { q: 'Why cache `/static/bundle.a1b2c3.js` with `max-age=31536000, immutable` safely?', opts: ['JS never changes', 'Content hash in filename guarantees new builds get a brand-new URL, avoiding stale versions forever', 'Ignores HTTPS', 'Forces reload'], ans: 1, exp: 'Content-hashed filenames allow infinite aggressive caching cleanly.' },
            { q: 'Critical header rule for authenticated private APIs (`GET /api/orders`):', opts: ['`Cache-Control: public, max-age=3600`', '`Cache-Control: private, no-store` so shared CDNs/proxies never cache User A data for User B', '`Expires: 2099`', '`Vary: *`'], ans: 1, exp: 'Shared proxies cache `public` responses globally regardless of cookie unless blocked.' },
            { q: 'How does TTL Jitter help Redis clusters?', opts: ['Doubles throughput', 'Prevents thousands of batched keys written at boot from expiring in one giant spike', 'Encrypts keys', 'Compresses JSON'], ans: 1, exp: 'Spreading expirations smooths DB refresh load.' },
            { q: 'Which write policy updates cache and DB synchronously before returning ACK to client?', opts: ['Write-Around', 'Write-Through', 'Cache-Aside lazy read only', 'Write-Back async'], ans: 1, exp: 'Write-Through guarantees strong cache consistency at higher write latency.' }
          ]
        },
        {
          id: 'sd-dns-anycast-edge',
          title: 'Global DNS Routing, GeoDNS & Anycast Edge Architecture',
          chapterTitle: 'Global Edge Routing: GeoDNS, Anycast & Failover',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['BGP Anycast Routing', 'GeoDNS vs Latency DNS', 'DNS TTL Caching Limits', 'Multi-Region Origin Shield'],
          shortSummary: 'Route global users automatically to the nearest healthy PoP using Anycast BGP and Origin Shields without hitting DNS TTL lag during outages.',
          whyImportant: 'Relying strictly on DNS changes (`TTL = 3600s`) for regional failover leaves cached users routing into a dead region for an entire hour!',
          realWorldUse: 'Cloudflare/Fastly BGP Anycast landing users on the lowest-hop edge PoP within milliseconds.',
          explanation: [
            '**Anycast** announces the exact same IP prefix (`198.51.100.1`) simultaneously from dozens of global edge PoPs over BGP. Routers natively steer packets onto the topologically closest healthy edge — if a PoP drops offline, BGP reconverges traffic seamlessly in seconds without waiting on DNS caches!',
            '**Origin Shielding** sits a regional mid-tier cache between 100 edge PoPs and your primary database/S3 origin so cache misses collapse 100:1.'
          ],
          howItWorks: 'Users resolve one stable Anycast IP, connect quickly via nearest PoP TLS edge, and forward cold misses through an Origin Shield before querying origin storage.',
          syntax: 'User -> Nearest BGP Anycast Edge PoP -> Regional Origin Shield -> Primary Origin DB',
          keyRules: [
            'DNS TTLs do not update instantaneously — browsers, OSes, and ISPs often pin old records past TTL expiration.',
            'Anycast edge PoPs terminate TLS close to users, keeping long-lived pooled HTTP/2 links open back to origin.',
            'Place an Origin Shield layer to protect backend origins from thundering edge cache misses.'
          ],
          commonMistakes: [
            'Raising production DNS A-record TTLs to `86400` (24 hours) before migrating servers — stranding users on dead IPs for a full day.'
          ],
          terminology: [
            { term: 'BGP Anycast', definition: 'Announcing one shared IP range from multiple global PoPs so Internet routing forwards users to the nearest PoP.' },
            { term: 'Origin Shield', definition: 'Consolidated mid-tier cache sitting between dispersed CDN edge nodes and origin servers to minimize cold hits.' },
            { term: 'Edge Termination', definition: 'Completing TCP/TLS handshakes at nearby regional PoPs to slash initial connection RTT.' }
          ],
          code: `function selectEdgePop(userCoords, pops) {
  return [...pops]
    .filter(p => p.healthy)
    .sort((a, b) => Math.hypot(a.x - userCoords.x, a.y - userCoords.y) - Math.hypot(b.x - userCoords.x, b.y - userCoords.y))[0];
}
console.log(selectEdgePop({ x: 10, y: 10 }, [
  { id: 'us-west', healthy: true, x: 90, y: 50 },
  { id: 'eu-central', healthy: true, x: 12, y: 9 }
]).id);`,
          expectedOutput: `eu-central`,
          lineByLine: [
            { line: 'filter(p => p.healthy).sort(...)', explanation: 'Steers traffic toward the nearest healthy PoP and routes cleanly around regional PoP outages.' }
          ],
          exercise: {
            title: 'Origin Shield Miss Reduction',
            question: 'If `50` edge PoPs each suffer 1 cold miss for a hot file, Origin Shield cuts origin hits from `50` down to `1`. Return `"direct:50 shielded:1"`.',
            requirements: ['Quantify collapsed origin requests across edge PoPs'],
            starterCode: `function originLoad(edgePops) {
  // Return "direct:<n> shielded:1"
}
console.log(originLoad(50));`,
            hint: 'Return `direct:${edgePops} shielded:1`.',
            testCases: [
              { input: '', expectedOutput: 'direct:50 shielded:1' }
            ],
            solutionCode: `function originLoad(edgePops) {
  return \`direct:\${edgePops} shielded:1\`;
}
console.log(originLoad(50));`,
            solutionExplanation: 'Consolidating cold misses through one regional shield slashes origin load spikes.'
          },
          mcqs: [
            { q: 'Why does BGP Anycast fail over between dead PoPs faster than pure GeoDNS swaps?', opts: ['No IPs needed', 'BGP routes withdraw at network routers immediately without waiting for stale client/ISP DNS TTL caches', 'Bypasses TLS', 'Uses smaller packets'], ans: 1, exp: 'Client resolvers stubbornly cache DNS records whereas Anycast BGP re-routes the same IP.' },
            { q: 'What problem does a CDN Origin Shield solve?', opts: ['SQL injection', 'Prevents 200 global edge PoPs from individually hammering the origin server on simultaneous cache misses', 'Encrypts cookies', 'Compresses DNS'], ans: 1, exp: 'Regional mid-tier shield caches coalesce misses down to one fetch.' },
            { q: 'Why terminate client TLS at local CDN edge PoPs instead of crossing oceans straight to origin?', opts: ['TLS only works locally', 'Completing 3-way TCP + TLS RTTs at 15ms edge instead of 200ms origin cuts page load by hundreds of ms', 'Avoids DNS', 'Removes ports'], ans: 1, exp: 'Local handshakes plus warm pooled backhaul dramatically cut TTFB.' },
            { q: 'Before executing a DNS IP migration cutover, lower the record TTL:', opts: ['5 minutes after switch', 'At least 1 full old-TTL duration ahead of cutover (`e.g. drop 3600s -> 60s 1h early`)', 'Never touch TTL', 'Set TTL = 86400'], ans: 1, exp: 'Existing cached records must expire before rapid cutover.' },
            { q: 'Anycast is usually safer for stateless HTTP/DNS requests than raw long-lived stateful UDP unless:', opts: ['DNS uses IPv6', 'BGP routing remains stable per flow or flows carry self-contained connection IDs (like QUIC CID)', 'Packets shrink', 'TTL=0'], ans: 1, exp: 'BGP route flaps can redirect mid-flow packets unless endpoints migrate gracefully.' }
          ]
        },
        {
          id: 'sd-serialization-protocols',
          title: 'API Protocols: REST vs gRPC vs GraphQL & Wire Formats',
          chapterTitle: 'REST, gRPC Protobuf & GraphQL Tradeoffs',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Public REST HTTP/JSON', 'Internal gRPC + Protobuf', 'GraphQL N+1 & DataLoader', 'Pagination: Cursor vs Offset'],
          shortSummary: 'Choose between REST, gRPC, and GraphQL deliberately, and prevent OFFSET deep-pagination meltdowns with keyset cursor pagination.',
          whyImportant: 'Running `OFFSET 500000` forces databases to scan and discard half a million rows on every page scroll; keyset cursor pagination runs in O(log N) forever.',
          realWorldUse: 'Using REST/JSON at public partner edges, gRPC Protobuf between low-latency internal microservices, and cursor pagination across infinite feeds.',
          explanation: [
            '**REST + JSON** excels at public browser/partner APIs with universal HTTP caching and human debuggability. **gRPC + Protobuf** shines internally across polyglot microservices with strict binary contracts, multiplexed HTTP/2 streaming, and 3–10x smaller payloads.',
            '**GraphQL** eliminates client over-fetching across rich graphs yet requires **DataLoader** per-request batching + query depth limits to defend against N+1 explosion and cyclic DoS queries.'
          ],
          howItWorks: 'Encode cursor tokens (`createdAt, id`) cleanly inside `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20` for instant indexed scrolling.',
          syntax: '// Slow:   OFFSET 100000 LIMIT 20   (scans 100,020 rows!)\n// Fast:   WHERE id < lastSeenId ORDER BY id DESC LIMIT 20',
          keyRules: [
            'Default public feeds and timelines to **Cursor (Keyset) Pagination**, reserving `OFFSET` strictly for shallow bounded admin tables.',
            'Enforce GraphQL max query depth/cost and DataLoader batching on every resolver.',
            'Protobuf fields rely on numeric field tags (`= 1`, `= 2`), never reuse deleted tag numbers!'
          ],
          commonMistakes: [
            'Exposing infinite-scroll feeds backed by SQL `OFFSET`, slowing down exponentially as users scroll deeper.',
            'Reusing deprecated Protobuf numeric tag IDs causing old and new services to silently corrupt fields.'
          ],
          terminology: [
            { term: 'Keyset / Cursor Pagination', definition: 'Paginating via indexed last-seen tuple `(ts, id)` so page 10,000 executes identically fast to page 1.' },
            { term: 'Protobuf Tag', definition: 'Compact numeric field identifier enabling compact binary serialization and additive evolution.' },
            { term: 'GraphQL N+1 Trap', definition: 'Executing one separate SQL query per nested list item unless batched with DataLoader.' }
          ],
          code: `function cursorPaginate(rowsDesc, lastId, limit) {
  const start = lastId === null ? 0 : rowsDesc.findIndex(r => r.id < lastId);
  if (start === -1) return { items: [], nextCursor: null };
  const items = rowsDesc.slice(start, start + limit);
  const nextCursor = items.length === limit ? items[items.length - 1].id : null;
  return { items: items.map(x => x.id), nextCursor };
}
console.log(JSON.stringify(cursorPaginate([{ id: 50 }, { id: 49 }, { id: 48 }, { id: 47 }], 50, 2)));`,
          expectedOutput: `{"items":[49,48],"nextCursor":48}`,
          lineByLine: [
            { line: 'rowsDesc.findIndex(r => r.id < lastId)', explanation: 'Seeks directly past the last seen cursor without counting skipped offset rows or drifting on concurrent inserts.' }
          ],
          exercise: {
            title: 'GraphQL Query Depth Guard',
            question: 'Write `exceedsDepth(node, maxDepth)` returning `true` if recursive `children` nesting exceeds `maxDepth`.',
            requirements: ['Protect resolvers from cyclic DoS depth attacks'],
            starterCode: `function exceedsDepth(node, maxDepth, cur = 1) {
  // Return boolean true if depth > maxDepth
}
console.log(exceedsDepth({ child: { child: { child: null } } }, 2));`,
            hint: 'If `cur > maxDepth` return `true`; recurse into `node.child` at `cur + 1` if present.',
            testCases: [
              { input: '', expectedOutput: 'true' }
            ],
            solutionCode: `function exceedsDepth(node, maxDepth, cur = 1) {
  if (!node) return false;
  if (cur > maxDepth) return true;
  return exceedsDepth(node.child, maxDepth, cur + 1);
}
console.log(exceedsDepth({ child: { child: { child: null } } }, 2));`,
            solutionExplanation: 'Rejects deeply nested malicious queries at parse time before executing heavy resolvers.'
          },
          mcqs: [
            { q: 'Why does Cursor (`WHERE id < lastId`) outperform `OFFSET 500000` on large social feeds?', opts: ['No indexes needed', 'Seeks directly to `lastId` via B-Tree index in `O(log N)` instead of scanning and discarding 500k rows AND prevents duplicate skips when new posts arrive', 'Shrinks JSON keys', 'Only works in NoSQL'], ans: 1, exp: 'Keyset pagination stays constant speed and avoids item drift on live feeds.' },
            { q: 'When does gRPC + Protobuf cleanly beat REST + JSON?', opts: ['Static SEO blog', 'High-throughput internal microservice-to-microservice RPCs needing compact binary encoding & bi-directional streaming', 'Quick browser forms without proxies', 'CSS delivery'], ans: 1, exp: 'HTTP/2 binary frames + compact tags minimize CPU serialization.' },
            { q: 'Critical security guard on public GraphQL endpoints:', opts: ['Disable HTTPS', 'Query depth/complexity limiting + DataLoader batching to stop cyclic N+1 DoS', 'Put SQL in client', 'Allow `SELECT *`'], ans: 1, exp: 'Nested cyclic relationships can amplify one HTTP request into millions of DB queries.' },
            { q: 'In Protobuf, why never reuse a deleted field number (e.g., `= 3`) on a live contract?', opts: ['Breaks CSS', 'Old cached messages decode stale bytes under the brand-new type silently', 'Syntax error', 'Slows DNS'], ans: 1, exp: 'Always mark retired tags `reserved` permanently.' },
            { q: 'Why do public developer APIs still favor REST/JSON?', opts: ['Strict binary format', 'Universal HTTP tooling (`curl`, CDN edge caching by URL, human inspection, zero build codegen)', 'Uses fewer threads', 'Built into TCP'], ans: 1, exp: 'REST simplicity and HTTP caching shine at external edges.' }
          ]
        }
      ]
    },
    {
      id: 'sd-m2-data-partitioning',
      title: 'Module 2: CAP Theorem, Replication, Sharding & Consistent Hashing',
      description: 'Understand distributed consensus tradeoffs, replication lag traps, database sharding keys, and consistent hash rings.',
      topics: [
        {
          id: 'sd-cap-consistency',
          title: 'CAP Theorem, PACELC & Replication Lag Traps',
          chapterTitle: 'CAP Tradeoffs & Eventual Consistency UX',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['CP vs AP Under Partitions', 'PACELC Latency vs Consistency', 'Read-Your-Own-Writes Trap', 'Replication Lag'],
          shortSummary: 'Choose CP (strong consistency/abort) vs AP (available/stale) under network partitions, and prevent users from seeing vanished edits due to replica lag.',
          whyImportant: 'Network partitions happen regularly — misconfigured read replicas routinely trick users into thinking their just-saved profile post disappeared!',
          realWorldUse: 'Routing writes and recent writer reads (`Read-Your-Writes`) to the Primary for 5 seconds while replicas catch up.',
          explanation: [
            'During a **Network Partition (P)** disconnecting nodes, distributed systems must choose strictly between **Consistency (C)** (reject writes/reads until quorum confirms, avoiding split-brain) or **Availability (A)** (serve local data risking divergence). **PACELC** adds that even with NO partition (**Else**), teams still trade **Latency (L)** vs **Consistency (C)**.',
            'Asynchronous read replicas trail the primary by milliseconds to seconds (`replication lag`). Without **Read-Your-Own-Writes**, Alice edits her bio on Primary, refreshes from a lagging Replica, and panics seeing old data!'
          ],
          howItWorks: 'Route critical financial balances via CP quorum consensus (`Raft/Paxos`), and solve Read-Your-Own-Writes cleanly by reading from Primary briefly after mutations or checking replication LSN watermarks.',
          syntax: 'CAP under Partition: CP (abort stale) vs AP (serve local)\nPACELC normal ops: Latency (async local) vs Consistency (sync quorum)',
          keyRules: [
            'You cannot "skip P" in a real network — partitions eventually occur across switches and availability zones.',
            'Choose **CP** for bank ledgers, inventory counts, and locks; **AP** for view counters, DNS caches, and shopping-cart availability.',
            'Guarantee **Read-Your-Own-Writes** cleanly for 2–10s after mutations so users see their edits immediately.'
          ],
          commonMistakes: [
            'Claiming a system achieves "all three CA+P simultaneously" — impossible during partition splits.',
            'Sending double-spends to async read replicas before verifying balances against Primary.'
          ],
          terminology: [
            { term: 'Network Partition', definition: 'Packet drop or timeout isolating cluster sub-groups so nodes cannot tell if peers crashed or links cut.' },
            { term: 'Read-Your-Own-Writes', definition: 'Session guarantee ensuring a user immediately observes mutations they just submitted.' },
            { term: 'Quorum (`W + R > N`)', definition: 'Read/write replica overlap condition ensuring at least one responder holds the latest committed version.' }
          ],
          code: `function routeRead(userLastWriteMs, nowMs, lagMs = 2000) {
  return (nowMs - userLastWriteMs) <= lagMs ? 'READ_PRIMARY' : 'READ_REPLICA';
}
console.log(routeRead(10000, 10500), routeRead(10000, 18000));`,
          expectedOutput: `READ_PRIMARY READ_REPLICA`,
          lineByLine: [
            { line: '(nowMs - userLastWriteMs) <= lagMs', explanation: 'Guarantees Read-Your-Own-Writes cleanly right after mutation while offloading steady traffic to replicas.' }
          ],
          exercise: {
            title: 'Quorum Overlap Validator',
            question: 'Verify strong quorum overlap given `N = 5` replicas, `W` write acks, and `R` read acks (`W + R > N`). Return `"QUORUM_STRONG"` or `"STALE_RISK"`.',
            requirements: ['Apply strict quorum inequality `W + R > N`'],
            starterCode: `function checkQuorum(n, w, r) {
  // Return 'QUORUM_STRONG' or 'STALE_RISK'
}
console.log(checkQuorum(5, 3, 3), checkQuorum(5, 2, 2));`,
            hint: 'Return `w + r > n ? "QUORUM_STRONG" : "STALE_RISK"`.',
            testCases: [
              { input: '', expectedOutput: 'QUORUM_STRONG STALE_RISK' }
            ],
            solutionCode: `function checkQuorum(n, w, r) {
  return w + r > n ? 'QUORUM_STRONG' : 'STALE_RISK';
}
console.log(checkQuorum(5, 3, 3), checkQuorum(5, 2, 2));`,
            solutionExplanation: 'Overlap guarantees at least one queried node witnessed the latest acknowledged write.'
          },
          mcqs: [
            { q: 'When a network cable cuts between two database clusters (Partition `P`), a strict CP banking ledger will:', opts: ['Allow conflicting double spends on both sides', 'Reject writes on the minority/disconnected side to protect consistency', 'Auto-delete schemas', 'Double replication lag'], ans: 1, exp: 'Consistency prioritizes blocking stale/divergent mutations over availability.' },
            { q: 'Why does PACELC refine the CAP theorem?', opts: ['Removes Latency', 'Captures that even WITHOUT network partitions, synchronous replication trades Latency for Consistency', 'Only applies to SQLite', 'Ignores partitions'], ans: 1, exp: 'Wait-for-quorum costs cross-AZ RTT latency even on healthy networks.' },
            { q: 'Alice submits a new comment (`200 OK`), refreshes 200ms later, and doesn’t see it. Likely root cause:', opts: ['Browser cache permanently broken', 'Read went to an asynchronous Read Replica lagging behind Primary', 'DNS expired', 'TLS expired'], ans: 1, exp: 'Route recent writers to Primary or use causal LSN tokens (`Read-Your-Own-Writes`).' },
            { q: 'With `N = 3` replicas and `W = 2`, minimum `R` guaranteeing strict quorum read overlap (`W + R > N`) is:', opts: ['1', '2', '3', '0'], ans: 1, exp: '`2 + 2 = 4 > 3` guarantees at least 1 overlapping up-to-date node.' },
            { q: 'Which workload prefers Availability (`AP` / eventual consistency) over strict global locking?', opts: ['Wire funds transfer', 'Video like/view counters and public catalog caches', 'Seat reservation checkout', 'Account balance debit'], ans: 1, exp: 'View counts tolerate 2-second lag gracefully without failing loads.' }
          ]
        },
        {
          id: 'sd-ratelimit-sharding',
          title: 'Rate Limiting (Token Bucket) & Horizontal Sharding',
          chapterTitle: 'Rate Limiters, Sharding & Hotspot Avoidance',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Token Bucket vs Sliding Window', 'Redis Atomic Lua Rate Limit', 'Shard Key Selection', 'Celebrity Hot-Key Skew'],
          shortSummary: 'Protect APIs against abuse and traffic spikes using Token Bucket rate limiters, and pick non-skewed Shard Keys cleanly.',
          whyImportant: 'Sharding messages by `celebrityUserId` puts 90% of cluster traffic onto ONE shard while 99 other shards sit empty!',
          realWorldUse: 'Running Redis Lua Token Bucket scripts at API Gateways and salting hot shard keys cleanly.',
          explanation: [
            '**Rate Limiting** sheds excess load smoothly returning `429 Too Many Requests` + `Retry-After`. **Token Bucket** refills tokens steadily up to burst `capacity`, accommodating clean legitimate bursts while throttling sustained floods.',
            '**Horizontal Sharding** splits huge tables across independent DB nodes using a **Shard Key**. Ideal shard keys distribute writes uniformly (`tenantId + bucket`, `hash(userId)`) and keep common queries isolated onto a single shard without cross-shard scatter-gather joins.'
          ],
          howItWorks: 'Execute Token Bucket refill + decrement atomically inside Redis Lua scripts so distributed API gateways cannot race; avoid chronological/monotonic dates as shard keys unless time-window partitioning is desired.',
          syntax: 'TokenBucket(rate=10/s, burst=20): allow(cost=1) if tokens >= 1\nHTTP 429 + Retry-After: 2',
          keyRules: [
            'Pick Shard Keys balancing **high cardinality** + **uniform write spread** + **minimal cross-shard queries**.',
            'Never shard high-ingest logs solely by `todayDate` if 100% of current writes hit one single shard ("write hotspotting")!',
            'Run rate-limiter read+check+decrement atomically (Redis Lua / `INCR`) — non-atomic GET-then-SET races leak bursts!'
          ],
          commonMistakes: [
            'Using Fixed-Window counters at `12:00:59` + `12:01:01` allowing 2x full burst right across minute boundaries.',
            'Doing GET then SET from Node.js into Redis under concurrency — parallel requests pass simultaneously.'
          ],
          terminology: [
            { term: 'Token Bucket', definition: 'Rate-limiting algorithm replenishing tokens continuously up to a fixed burst capacity.' },
            { term: 'Hot-Shard Skew', definition: 'Imbalanced sharding where one celebrity/date partition absorbs disproportionate QPS and stalls.' },
            { term: 'Scatter-Gather Query', definition: 'Expensive read querying ALL `K` shards and merging results when predicates omit the shard key.' }
          ],
          code: `function allowTokenBucket(state, nowSec, rate, burst) {
  const elapsed = Math.max(0, nowSec - state.last);
  state.tokens = Math.min(burst, state.tokens + elapsed * rate);
  state.last = nowSec;
  if (state.tokens >= 1) { state.tokens -= 1; return true; }
  return false;
}
const b = { tokens: 2, last: 0 };
console.log(allowTokenBucket(b, 0, 1, 2), allowTokenBucket(b, 0, 1, 2), allowTokenBucket(b, 0, 1, 2));`,
          expectedOutput: `true true false`,
          lineByLine: [
            { line: 'state.tokens = Math.min(burst, state.tokens + elapsed * rate);', explanation: 'Refills fractional capacity smoothly based on elapsed time without background timers.' },
            { line: 'if (state.tokens >= 1) { state.tokens -= 1; return true; }', explanation: 'Consumes one token atomically or rejects with false -> HTTP 429.' }
          ],
          exercise: {
            title: 'Hot-Key Salt Partitioner',
            question: 'Write `saltShardKey(entityId, bucketIdx, buckets = 4)` formatting `entityId#N` (`bucketIdx % buckets`) so celebrity writes split evenly across 4 shards.',
            requirements: ['Spread hot keys uniformly across shard slots'],
            starterCode: `function saltShardKey(entityId, seq, buckets = 4) {
  // Return "<entityId>#<seq % buckets>"
}
console.log(saltShardKey('celeb_9', 0), saltShardKey('celeb_9', 5));`,
            hint: 'Return `${entityId}#${seq % buckets}`.',
            testCases: [
              { input: '', expectedOutput: 'celeb_9#0 celeb_9#1' }
            ],
            solutionCode: `function saltShardKey(entityId, seq, buckets = 4) {
  return \`\${entityId}#\${seq % buckets}\`;
}
console.log(saltShardKey('celeb_9', 0), saltShardKey('celeb_9', 5));`,
            solutionExplanation: 'Write-salting partitions viral celebrity keys cleanly across independent database shards.'
          },
          mcqs: [
            { q: 'Why do Fixed-Window rate limiters (`100 req/min`) permit 200 requests inside 2 seconds?', opts: ['Hash collision', 'Sending 100 requests at `00:59` plus 100 at `01:01` hits two separate minute windows back-to-back', 'TLS burst', 'Integer wrap'], ans: 1, exp: 'Sliding Window or Token Bucket prevents boundary edge double-bursts.' },
            { q: 'Why execute Redis rate-limit logic inside a single Lua script instead of `GET` followed by `SET` in JS?', opts: ['Lua compiles CSS', 'Atomic single-threaded Redis execution prevents concurrent race leaks between GET and SET', 'Saves UTF-8', 'Requires SQL'], ans: 1, exp: 'Prevents multiple gateways simultaneously reading `tokens = 1`.' },
            { q: 'Why is `created_date` (`YYYY-MM-DD`) usually a poor standalone Shard Key for high-volume event ingestion?', opts: ['Dates cannot hash', '100% of live traffic today slams onto ONE active date shard while older shards sit idle', 'Breaks indexes', 'Too short'], ans: 1, exp: 'Compound or hashed user/tenant keys spread real-time write load evenly.' },
            { q: 'What happens to queries that filter ONLY by `email` on a cluster sharded strictly by `userId`?', opts: ['Fast O(1) lookup', 'Trigger expensive Scatter-Gather querying EVERY shard or require a secondary lookup index', 'Auto-sorted', 'Zero latency'], ans: 1, exp: 'Maintain a lookup mapping or shard by common access dimension.' },
            { q: 'Proper HTTP status and header when rejecting throttled clients:', opts: ['`500 Internal Error`', '`429 Too Many Requests` + `Retry-After` seconds header', '`404 Not Found`', '`200 OK`'], ans: 1, exp: 'Signals rate limit backoff cleanly to polite SDK clients.' }
          ]
        },
        {
          id: 'sd-consistent-hashing',
          title: 'Consistent Hashing & Virtual Nodes (VNodes)',
          chapterTitle: 'Consistent Hash Rings & Rebalancing',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Why Modulo `hash(k) % N` Fails', 'Consistent Hash Ring Topology', 'Virtual Nodes Balance', 'Minimal Key Migration'],
          shortSummary: 'Avoid flushing 90%+ of distributed cache keys when scaling nodes using Consistent Hashing rings populated with Virtual Nodes.',
          whyImportant: 'Modulo sharding `hash(k) % N` remaps almost every single key on the entire cluster whenever 1 node crashes or scales up (`K/(N+1)` churn -> 90% cold misses!).',
          realWorldUse: 'DynamoDB partitions, Cassandra token rings, and Memcached/Redis cluster clients routing cleanly across node joins.',
          explanation: [
            'With naive `hash(k) % 4`, adding a 5th cache box changes the modulus of ~80% of keys simultaneously, unleashing a catastrophic database stampede.',
            '**Consistent Hashing** maps both nodes and keys onto a `0..2^32-1` ring, assigning each key clockwise to the next node. Adding or removing 1 node migrates strictly `~1/N` keys. Adding **100–200 Virtual Nodes (VNodes)** per physical host prevents uneven ring gaps and weights larger servers cleanly.'
          ],
          howItWorks: 'Place sorted VNode ring angles in an array; binary-search `hash(key)` clockwise with wrap-around to index 0 to locate owning physical host in `O(log V)`.',
          syntax: 'Node Churn Migration: Modulo ~ (N-1)/N keys moved | Consistent Hash ~ 1/N keys moved',
          keyRules: [
            'Modulo `hash % N` is only safe for static un-resizable shard topologies — use Consistent Hashing for elastic cache tiers.',
            'Without Virtual Nodes, small clusters suffer massive hot/cold ring imbalance.',
            'Assign proportional VNodes to heterogeneous instances (`32 GB node -> 200 vnodes`, `16 GB node -> 100 vnodes`).'
          ],
          commonMistakes: [
            'Placing only 1 physical point per server on a 4-node ring — creating 3x imbalance between slices!'
          ],
          terminology: [
            { term: 'Consistent Hash Ring', definition: 'Circular hash space mapping nodes and keys so node changes disturb strictly `O(K/N)` neighbor keys.' },
            { term: 'Virtual Nodes (VNodes)', definition: 'Replicating each physical host across many hashed ring positions to ensure smooth load variance.' }
          ],
          code: `function routeRing(ring, keyHash) {
  // ring sorted ascending by .pos
  for (const vnode of ring) {
    if (vnode.pos >= keyHash) return vnode.node;
  }
  return ring[0].node; // wrap around ring
}
const ring = [{ pos: 10, node: 'A' }, { pos: 40, node: 'B' }, { pos: 80, node: 'C' }];
console.log(routeRing(ring, 5), routeRing(ring, 55), routeRing(ring, 95));`,
          expectedOutput: `A C A`,
          lineByLine: [
            { line: 'if (vnode.pos >= keyHash) return vnode.node;', explanation: 'Walks clockwise around the hash circle until landing on the owning node.' },
            { line: 'return ring[0].node;', explanation: 'Wraps past the max ring boundary smoothly back to slot zero.' }
          ],
          exercise: {
            title: 'Measure Churn Ratio vs Modulo',
            question: 'Over integer keys `0..99`, count how many keys change host between `k % 4` and `k % 5` (`moduloMoved`), proving massive churn.',
            requirements: ['Compare mapping stability across `N=4 -> N=5` resize'],
            starterCode: `function countModuloMoved(maxKey) {
  // Count keys in 0..maxKey where (k % 4) !== (k % 5)
}
console.log('Keys moved out of 100:', countModuloMoved(99));`,
            hint: 'Loop `0..99` incrementing when `(k % 4) !== (k % 5)`.',
            testCases: [
              { input: '', expectedOutput: 'Keys moved out of 100: 80' }
            ],
            solutionCode: `function countModuloMoved(maxKey) {
  let moved = 0;
  for (let k = 0; k <= maxKey; k++) if (k % 4 !== k % 5) moved++;
  return moved;
}
console.log('Keys moved out of 100:', countModuloMoved(99));`,
            solutionExplanation: 'Adding 1 cache node via modulo flushes 95% of cached entries immediately!'
          },
          mcqs: [
            { q: 'Why does `hash(key) % N` cause outages during cache cluster autoscaling (`N=10 -> N=11`)?', opts: ['Loops infinitely', 'Remaps ~91% of cached keys instantly, triggering a massive origin DB stampede', 'Deletes Redis', 'Blocks TCP'], ans: 1, exp: 'Nearly every key computes a brand-new modulo index when `N` shifts.' },
            { q: 'What fraction of keys typically migrate when adding a 10th node onto a Balanced Consistent Hash Ring?', opts: ['90%', '50%', '~10% (`1/N`) strictly from adjacent clockwise arcs', '0%'], ans: 2, exp: 'Only the slice reassigned to the new node shifts.' },
            { q: 'Why place 100+ Virtual Nodes per server onto a Consistent Hash Ring?', opts: ['Slows lookups', 'Smooths statistical arc variance so all servers hold nearly equal key shares & rebalances evenly on node failure', 'Disables cache', 'Required by DNS'], ans: 1, exp: 'VNodes eliminate hotspots and spread crash recovery across the entire fleet.' },
            { q: 'When a server with 2x RAM joins an existing cluster, how do VNodes support weighted capacity?', opts: ['Larger timeouts', 'Assign 2x as many VNode tokens to that beefier machine on the ring', 'Ignore hashing', 'Disable LRU'], ans: 1, exp: 'Twice the tokens attract twice the keys proportionally.' },
            { q: 'Binary search over `V` sorted VNodes locates a key’s target owner in:', opts: ['O(N)', 'O(log V)', 'O(V^2)', 'O(N!)'], ans: 1, exp: 'Sorted ring positions locate owners instantaneously.' }
          ]
        },
        {
          id: 'sd-storage-models-indexes',
          title: 'Storage Engines at Scale: B-Trees vs LSM-Trees & Blob Tiers',
          chapterTitle: 'B-Trees vs LSM-Trees & Object Storage',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['B-Tree Random Update Penalty', 'LSM Memtable + SSTables', 'Bloom Filters Bypass', 'Metadata DB vs Blob S3'],
          shortSummary: 'Pick B-Tree relational stores for transactional point reads vs LSM-Tree append engines for massive write telemetry — and never store large binary files inside SQL rows.',
          whyImportant: 'Knowing B-Tree vs LSM-Tree write amplification explains why Postgres handles ACID lookups cleanly while Cassandra/RocksDB absorb millions of writes/sec.',
          realWorldUse: 'Storing uploaded video/PDF blobs in S3 (`presigned URLs`) with concise URL metadata in PostgreSQL.',
          explanation: [
            '**B-Trees** (Postgres/InnoDB) update fixed 8–16 KB pages in place: blistering consistent point/range reads (`O(log N)`), at the cost of random 4 KB page dirtying on heavy writes. **LSM-Trees** (RocksDB/Cassandra) buffer writes sequentially in a RAM **Memtable** + append-only WAL, flushing sorted immutable **SSTables** merged cleanly by background **Compaction**.',
            'Store large media (`images`, `videos`, `PDFs`) in **Object Storage (S3)** served via **Presigned Direct Uploads** — never stream gigabytes through API app servers or SQL `BYTEA` columns.'
          ],
          howItWorks: 'LSM reads guard negative SSTable lookups with tiny in-memory **Bloom Filters** before touching disk; clients upload blobs directly to S3 via short-lived signed URLs.',
          syntax: 'Write-heavy telemetry -> LSM (append Memtable/WAL + Bloom reads)\nMedia Upload -> API issues S3 Presigned PUT -> Browser uploads directly to S3',
          keyRules: [
            'Keep large blobs (`> 100 KB`) out of relational DB pages — put them in S3/GCS and keep URLs/checksums in SQL.',
            'LSM-Trees trade higher write throughput for read/space amplification managed via Bloom filters and compaction.',
            'Presigned S3 upload/download URLs keep API gateway bandwidth idle during file transfers.'
          ],
          commonMistakes: [
            'Proxying 50 MB user video uploads synchronously through Express/Node API memory instead of S3 presigned PUTs.'
          ],
          terminology: [
            { term: 'LSM-Tree (Log-Structured Merge Tree)', definition: 'Write-optimized engine buffering updates in Memtable and flushing immutable sorted SSTables.' },
            { term: 'Bloom Filter', definition: 'Compact probabilistic bit-array guaranteeing definite negatives (`definitely not in SSTable`) with tiny false-positive rate.' },
            { term: 'Presigned URL', definition: 'Time-limited signed S3 URL allowing browsers to upload/download directly from object storage.' }
          ],
          code: `function routeAsset(sizeKb) {
  return sizeKb > 64 ? 'S3_PRESIGNED_OBJECT' : 'SQL_METADATA_ROW';
}
console.log(routeAsset(12), routeAsset(4096));`,
          expectedOutput: `SQL_METADATA_ROW S3_PRESIGNED_OBJECT`,
          lineByLine: [
            { line: 'sizeKb > 64 ? "S3_PRESIGNED_OBJECT" : "SQL_METADATA_ROW"', explanation: 'Protects relational buffer pools and backups from bloating on large binary files.' }
          ],
          exercise: {
            title: 'SSTable Bloom Guard Check',
            question: 'Simulate checking `tables` sequentially: skip any SSTable whose Bloom function returns `false`, returning count of disk reads saved (`tables` skipped).',
            requirements: ['Bypass negative SSTable disk seeks via Bloom check'],
            starterCode: `function countDiskSeeksSaved(sstables) {
  // Return count of tables where bloomMightContain === false
}
console.log(countDiskSeeksSaved([{ id: 1, bloomMightContain: false }, { id: 2, bloomMightContain: true }, { id: 3, bloomMightContain: false }]));`,
            hint: 'Filter `!t.bloomMightContain` and return `.length`.',
            testCases: [
              { input: '', expectedOutput: '2' }
            ],
            solutionCode: `function countDiskSeeksSaved(sstables) {
  return sstables.filter(t => !t.bloomMightContain).length;
}
console.log(countDiskSeeksSaved([{ id: 1, bloomMightContain: false }, { id: 2, bloomMightContain: true }, { id: 3, bloomMightContain: false }]));`,
            solutionExplanation: 'Bloom filters eliminate pointless disk reads across non-matching SSTable levels.'
          },
          mcqs: [
            { q: 'Why do write-heavy time-series stores (Cassandra/RocksDB) prefer LSM-Trees over B-Trees?', opts: ['Zero indexes', 'Sequential RAM Memtable + WAL appends avoid slow random 4 KB in-place page rewrites on disk', 'No crashes ever', 'No compaction'], ans: 1, exp: 'Converting random writes into sequential SSTable flushes maximizes write throughput.' },
            { q: 'What guarantees a Bloom filter when checking an SSTable for key `X`?', opts: ['Exact location', 'If Bloom says NO, `X` is 100% absent (skipping disk I/O); if YES, `X` *might* exist', 'Deletes stale rows', 'Encrypts SSTables'], ans: 1, exp: 'Zero false negatives allow skipping useless disk seeks safely.' },
            { q: 'Best scalable design for uploading 100 MB user videos in a web app:', opts: ['Stream bytes into PostgreSQL `BYTEA`', 'Issue S3 Presigned PUT URL from API -> upload directly Browser -> S3 -> webhook callback', 'Split into cookies', 'Encode Base64 in Redis'], ans: 1, exp: 'Keeps backend workers & SQL pools free from massive binary streaming.' },
            { q: 'What trade-off does an LSM-Tree pay during heavy read workloads compared to a B-Tree?', opts: ['Reads must check Memtable + multiple SSTable levels (mitigated by Bloom filters & compaction)', 'Cannot store integers', 'No WAL', 'Uses float64'], ans: 0, exp: 'Read and compaction overhead balance write ingestion speed.' },
            { q: 'Storing millions of 2 MB PDFs inside PostgreSQL hurts operations primarily because:', opts: ['PDF syntax fails', 'Bloats DB backups, evicts hot relational indexes out of RAM, and slows vacuum/replication', 'Breaks UTF-8', 'Blocks SQL joins'], ans: 1, exp: 'Keep relational buffer pools dense with structured metadata.' }
          ]
        },
        {
          id: 'sd-unique-id-generation',
          title: 'Distributed Unique ID Generation (UUIDv4, ULID, Snowflake)',
          chapterTitle: 'Distributed IDs: Snowflake & K-Sorted ULID',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Why Auto-Increment Leaks & Fails Shards', 'Random UUIDv4 B-Tree Fragmentation', '64-Bit Twitter Snowflake', 'Time-Sorted ULID / UUIDv7'],
          shortSummary: 'Compare database sequences, random UUIDv4, 64-bit Snowflake IDs, and time-ordered ULID/UUIDv7 so inserts stay distributed without thrashing B-Tree indexes.',
          whyImportant: 'Random `UUIDv4` inserts scatter across random B-Tree pages causing severe cache misses and page splits at high insert scale.',
          realWorldUse: 'Generating 64-bit Snowflake / UUIDv7 primary keys across independent microservices with zero central DB bottleneck.',
          explanation: [
            'Auto-increment `1, 2, 3...` breaks across multiple horizontal DB shards unless coordinated globally, and leaks competitor growth telemetry (`order #1042`). Random **UUIDv4** eliminates coordination completely, yet random bits hammer random B-Tree index pages poorly.',
            '**Snowflake IDs** (64 bits: `41-bit ms timestamp | 10-bit workerId | 12-bit per-ms sequence`) and **UUIDv7 / ULID** embed a leading monotonic millisecond timestamp so IDs generate independently per node AND append sequentially to B-Tree tails!'
          ],
          howItWorks: 'Combine epoch offset timestamp shifted left cleanly + cluster/worker bits + local sequence counter resetting every millisecond.',
          syntax: 'Snowflake (64-bit): [0 sign] [41b epoch ms] [10b machineId] [12b seq 0..4095]',
          keyRules: [
            'Prefer time-ordered distributed IDs (`Snowflake`, `UUIDv7`, `ULID`) on indexed database primary keys.',
            'Handle rare NTP clock-backward jumps gracefully (wait out tiny drift or refuse/bump epoch epoch bits) inside Snowflake workers.',
            'Never rely purely on timestamps without machine + sequence bits — concurrent nodes collide within the same millisecond.'
          ],
          commonMistakes: [
            'Generating plain `Date.now()` timestamps as unique IDs — collides constantly across concurrent requests.'
          ],
          terminology: [
            { term: 'Snowflake ID', definition: '64-bit K-ordered distributed ID packing timestamp, worker node ID, and per-millisecond counter.' },
            { term: 'UUIDv7 / ULID', definition: '128-bit globally unique identifiers prefixed with millisecond timestamps for append-friendly DB indexing.' },
            { term: 'Page Splitting', definition: 'B-Tree rebalance splitting full middle leaf pages when random UUIDv4 inserts land non-sequentially.' }
          ],
          code: `function makeSnowflakeSim(tsMs, machineId, seq) {
  const high = BigInt(tsMs) << 22n;
  const mid = BigInt(machineId & 0x3ff) << 12n;
  const low = BigInt(seq & 0xfff);
  return (high | mid | low).toString();
}
console.log(makeSnowflakeSim(1000, 3, 0), makeSnowflakeSim(1000, 3, 1));`,
          expectedOutput: `4194316288 4194316289`,
          lineByLine: [
            { line: '(high | mid | low).toString()', explanation: 'Packs timestamp, unique node ID, and sequence cleanly into 64 sortable bits.' }
          ],
          exercise: {
            title: 'Snowflake Node Extraction',
            question: 'Given a simplified integer snowflake built by `(ts << 8) | machineId` (`machineId < 256`), extract `machineId` cleanly (`id & 0xff`).',
            requirements: ['Unpack worker bits via bitmask'],
            starterCode: `function extractMachine(packedId) {
  // Return machine ID stored in lower 8 bits
}
console.log(extractMachine((5000 << 8) | 42));`,
            hint: 'Return `packedId & 0xff`.',
            testCases: [
              { input: '', expectedOutput: '42' }
            ],
            solutionCode: `function extractMachine(packedId) {
  return packedId & 0xff;
}
console.log(extractMachine((5000 << 8) | 42));`,
            solutionExplanation: 'Bitwise masking recovers shard/worker origin directly from packed IDs for instant debugging.'
          },
          mcqs: [
            { q: 'Why does inserting millions of random `UUIDv4` primary keys degrade B-Tree write throughput vs `UUIDv7` / `Snowflake`?', opts: ['UUIDv4 uses uppercase letters', 'Random bits insert into random middle B-Tree pages causing constant page splits and DRAM cache misses', 'UUIDv4 fails TLS', 'SQL rejects hyphens'], ans: 1, exp: 'Time-prefixed IDs append cleanly near the hot rightmost B-Tree leaf pages.' },
            { q: 'Why does a 12-bit sequence field in Snowflake guarantee 4,096 IDs per ms per worker without coordination?', opts: ['Uses central lock', 'Each machine has a unique `workerId` bit slice, so incrementing local `seq` `0..4095` never collides with peers', 'Skips timestamps', 'Stores in DNS'], ans: 1, exp: 'Disjoint machine IDs partition the ID space across workers.' },
            { q: 'What edge bug must Snowflake generators guard against on host machines running NTP?', opts: ['Leap year', 'Clock stepping backward (`nowMs < lastMs`) which could regenerate an old timestamp+sequence pair', 'Full disk', 'DNS timeout'], ans: 1, exp: 'Wait until `now >= lastMs` or raise error on clock regression.' },
            { q: 'Disadvantage of sequential auto-increment `1, 2, 3...` on public `/invoices/105` URLs:', opts: ['Too fast', 'Enumeration risk allows scrapers to iterate sequential IDs and infer business order volume', 'Fails SQLite', 'Needs 128 bits'], ans: 1, exp: 'Random entropy (`UUIDv7`/`ULID` random tail) blocks trivial enumeration while keeping B-Tree append locality.' },
            { q: 'Fits inside a single compact 64-bit `BIGINT` SQL column:', opts: ['UUIDv4 (128-bit)', 'Twitter Snowflake ID (64-bit)', 'ULID (128-bit)', 'SHA-256 (256-bit)'], ans: 1, exp: '64 bits halves index footprint vs 128-bit UUIDs.' }
          ]
        }
      ]
    },
    {
      id: 'sd-m3-async-resilience',
      title: 'Module 3: Async Messaging, Outbox Pattern & Distributed Reliability',
      description: 'Decouple workloads with queues/logs, guarantee idempotency + Transactional Outbox delivery, and harden distributed retries & sagas.',
      topics: [
        {
          id: 'sd-queues-idempotency',
          title: 'Message Queues, Idempotency Keys & Dead-Letter Queues',
          chapterTitle: 'At-Least-Once Queues & Idempotent Workers',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Load Leveling Queues', 'At-Least-Once Duplicate Reality', 'Idempotency Key Storage', 'DLQ Poison Pills'],
          shortSummary: 'Flatten traffic spikes asynchronously with durable queues while guaranteeing duplicate retries never double-charge via idempotency keys.',
          whyImportant: 'Queues guarantee **at-least-once delivery** — network hiccups routinely deliver the same job twice! Without idempotency checks, users get charged twice.',
          realWorldUse: 'Processing Stripe charges or email receipts via Kafka/SQS with Redis/Postgres `idempotency_key` deduplication.',
          explanation: [
            '**Queues** decouple slow I/O (video transcoding, emails, billing) from crisp HTTP APIs and absorb bursts (**load leveling**) cleanly instead of saturating DB pools.',
            'Because Ack packets can drop after work succeeds, brokers redeliver jobs (**At-Least-Once**). Consumers MUST make handlers **idempotent** by checking/recording a unique `idempotencyKey` atomically inside the same DB transaction or lock, and routing permanently malformed messages to a **Dead-Letter Queue (DLQ)** after `N` retries.'
          ],
          howItWorks: 'Client sends `Idempotency-Key` UUID; server saves key atomically alongside DB state change so duplicate deliveries return the original stored outcome safely.',
          syntax: 'BEGIN; INSERT INTO processed_events(key) ON CONFLICT DO NOTHING; IF inserted -> charge(); COMMIT;',
          keyRules: [
            'Assume EVERY async consumer and webhook handler WILL receive identical events more than once.',
            'Use a **Dead-Letter Queue (DLQ)** after capped retries so one unparseable poison message never blocks the queue forever.',
            'Add exponential backoff + random jitter on retries to prevent hammering recovering downstream servers.'
          ],
          commonMistakes: [
            'Leaving infinite auto-retry with zero max attempts — crashing one poison JSON message eternally forever!',
            'Checking `if (!seen)` outside a DB unique transaction lock — two concurrent retries pass concurrently.'
          ],
          terminology: [
            { term: 'Idempotency', definition: 'Property where executing an operation multiple times with the same key yields the exact same side effect once.' },
            { term: 'At-Least-Once Delivery', definition: 'Guarantee ensuring no message silently drops, accepting occasional duplicates that consumers must deduplicate.' },
            { term: 'Dead-Letter Queue (DLQ)', definition: 'Quarantine queue holding failed messages exceeding retry bounds for manual inspection and replay.' }
          ],
          code: `function createWorker() {
  const seen = new Set(), log = [];
  return {
    handle(evt) {
      if (seen.has(evt.key)) return 'DUPLICATE_SKIPPED';
      seen.add(evt.key);
      log.push(evt.amount);
      return 'CHARGED';
    },
    totalCharged: () => log.reduce((a, b) => a + b, 0)
  };
}
const w = createWorker();
console.log(w.handle({ key: 'k1', amount: 50 }), w.handle({ key: 'k1', amount: 50 }), w.totalCharged());`,
          expectedOutput: `CHARGED DUPLICATE_SKIPPED 50`,
          lineByLine: [
            { line: 'if (seen.has(evt.key)) return "DUPLICATE_SKIPPED";', explanation: 'Deduplicates redelivered at-least-once jobs cleanly so total balance increments once.' }
          ],
          exercise: {
            title: 'DLQ Poison-Pill Router',
            question: 'Implement `dispatchRetry(msg, maxAttempts)`: if `msg.attempts >= maxAttempts` return `"MOVE_TO_DLQ"`, else return `"RETRY_WAIT_" + (msg.attempts * 2)`.',
            requirements: ['Cap retry attempts and divert poison pills cleanly'],
            starterCode: `function dispatchRetry(msg, maxAttempts) {
  // Return 'MOVE_TO_DLQ' or 'RETRY_WAIT_<sec>'
}
console.log(dispatchRetry({ attempts: 2 }, 3), dispatchRetry({ attempts: 3 }, 3));`,
            hint: 'Return `msg.attempts >= maxAttempts ? "MOVE_TO_DLQ" : "RETRY_WAIT_" + (msg.attempts * 2)`.',
            testCases: [
              { input: '', expectedOutput: 'RETRY_WAIT_4 MOVE_TO_DLQ' }
            ],
            solutionCode: `function dispatchRetry(msg, maxAttempts) {
  return msg.attempts >= maxAttempts ? 'MOVE_TO_DLQ' : \`RETRY_WAIT_\${msg.attempts * 2}\`;
}
console.log(dispatchRetry({ attempts: 2 }, 3), dispatchRetry({ attempts: 3 }, 3));`,
            solutionExplanation: 'Prevents infinite retry loops while delaying healthy transient retries cleanly.'
          },
          mcqs: [
            { q: 'Why can payment webhooks still fire a duplicate charge even when using reliable message queues?', opts: ['Queues corrupt JSON', 'Network ACKs can fail after processing, triggering At-Least-Once redelivery unless idempotent deduplication exists', 'SQL drops columns', 'HTTP 200 deletes keys'], ans: 1, exp: 'At-least-once guarantees never lose messages by retrying when ACKs time out.' },
            { q: 'Purpose of a Dead-Letter Queue (DLQ):', opts: ['Delete old cookies', 'Isolate repeatedly failing poison messages after `N` attempts so healthy messages keep flowing', 'Encrypt logs', 'Speed up DNS'], ans: 1, exp: 'Prevents one broken payload from blocking queue head-of-line.' },
            { q: 'Safest way to enforce an idempotency key under concurrent retry deliveries:', opts: ['Check `SELECT` then wait 100ms then `INSERT`', 'Single atomic DB `INSERT ... ON CONFLICT DO NOTHING` unique constraint inside the work transaction', 'Store in local variable', 'Browser localStorage'], ans: 1, exp: 'DB unique constraint closes race windows completely.' },
            { q: 'Why add random Jitter to exponential retry delays (`2^n + rand()`)?', opts: ['Uses fewer registers', 'Prevents thousands of backed-off clients waking up simultaneously to stampede a recovering service', 'Compresses JSON', 'Bypasses TLS'], ans: 1, exp: 'Jitter spreads retry spikes cleanly.' },
            { q: 'Queues provide "Load Leveling" during flash sales by:', opts: ['Dropping all clients', 'Buffering surge traffic safely in disk queues while fixed worker pools drain steadily', 'Raising SQL isolation to Serializable', 'Sharding CSS'], ans: 1, exp: 'Workers run at sustainable DB capacity instead of melting down.' }
          ]
        },
        {
          id: 'sd-transactional-outbox-cdc',
          title: 'Transactional Outbox, CDC & Distributed Sagas',
          chapterTitle: 'Transactional Outbox & Saga Compensation',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Dual-Write Bug (DB + Kafka)', 'Transactional Outbox Table', 'CDC Debezium Tail', 'Orchestrated vs Choreographed Sagas'],
          shortSummary: 'Eliminate dual-write split bugs between Postgres and Kafka using the Transactional Outbox pattern, and manage multi-service rollbacks with Sagas.',
          whyImportant: 'Writing `db.save(order)` followed by `kafka.publish(order)` fails whenever the app crashes in between — creating phantom paid orders that never ship!',
          realWorldUse: 'Writing `orders` + `outbox_events` in ONE atomic SQL transaction drained via CDC (Debezium), plus compensating refunds in travel booking Sagas.',
          explanation: [
            'You cannot take an atomic two-phase lock across separate Postgres and Kafka networks cleanly (**Dual-Write Anomaly**: commit DB fails publish, OR publish before commit crashes rollback!).',
            'The **Transactional Outbox** inserts domain rows AND an `outbox_events` row inside the **exact same ACID database transaction**; an async relay or **CDC (Change Data Capture)** log tail publishes `outbox_events` to Kafka reliably later. For multi-service workflows, **Sagas** chain local transactions with explicit compensating transactions (`refundPayment`, `releaseStock`) on failure.'
          ],
          howItWorks: 'Single local DB commit secures both domain mutation and outbound event atomically; downstream consumer steps register reverse-order compensation hooks.',
          syntax: 'BEGIN;\n  INSERT INTO orders ...;\n  INSERT INTO outbox_events(topic, payload) ...;\nCOMMIT;  -- Outbox relay/CDC reads & publishes to Kafka reliably',
          keyRules: [
            'Never do separate cross-system writes (`SQL commit` then `Kafka produce`) when consistency matters — use Transactional Outbox.',
            'Every Saga step preceding a fail point requires an **idempotent compensating rollback action**.',
            'Prefer **Orchestrated Sagas** (central state machine coordinator) over chaotic Event Choreography once flows pass 3+ services.'
          ],
          commonMistakes: [
            'Publishing Kafka events BEFORE committing the SQL transaction (`DB throws deadlock -> ghost Kafka event sent!`).',
            'Forgetting Saga semantic isolation ("dirty reads" if an uncommitted Saga reservation displays transiently).'
          ],
          terminology: [
            { term: 'Dual-Write Problem', definition: 'Inconsistency window when updating two independent systems (DB + Message Broker) without distributed atomicity.' },
            { term: 'Transactional Outbox', definition: 'Saving outbound events inside the same ACID database transaction as state updates for guaranteed async relay.' },
            { term: 'Saga Compensating Action', definition: 'Domain-level undo operation (e.g., `refundCharge`) reversing a previously committed step when a later Saga step fails.' }
          ],
          code: `function runSaga(steps) {
  const done = [];
  for (const step of steps) {
    if (!step.exec()) {
      const rollbacks = [...done].reverse().map(s => s.compensate());
      return \`ROLLED_BACK:\${rollbacks.join('->')}\`;
    }
    done.push(step);
  }
  return 'SAGA_COMMITTED';
}
console.log(runSaga([
  { exec: () => true, compensate: () => 'releaseSeat' },
  { exec: () => true, compensate: () => 'refundCard' },
  { exec: () => false, compensate: () => 'noop' }
]));`,
          expectedOutput: `ROLLED_BACK:refundCard->releaseSeat`,
          lineByLine: [
            { line: '[...done].reverse().map(s => s.compensate())', explanation: 'Executes compensating semantic rollbacks strictly in reverse completion order.' }
          ],
          exercise: {
            title: 'Outbox Relay Batch Marker',
            question: 'Simulate a Transactional Outbox poller: take unpublished events (`published === false`), mark them published, and return published IDs cleanly.',
            requirements: ['Filter pending outbox rows and flip status post-publish'],
            starterCode: `function pollOutbox(rows) {
  // Mark pending rows published and return comma-joined IDs
}
const dbOutbox = [{ id: 'e1', published: true }, { id: 'e2', published: false }, { id: 'e3', published: false }];
console.log(pollOutbox(dbOutbox), dbOutbox[1].published);`,
            hint: 'Filter `!r.published`, set `r.published = true`, return joined IDs.',
            testCases: [
              { input: '', expectedOutput: 'e2,e3 true' }
            ],
            solutionCode: `function pollOutbox(rows) {
  const pending = rows.filter(r => !r.published);
  pending.forEach(r => { r.published = true; });
  return pending.map(r => r.id).join(',');
}
const dbOutbox = [{ id: 'e1', published: true }, { id: 'e2', published: false }, { id: 'e3', published: false }];
console.log(pollOutbox(dbOutbox), dbOutbox[1].published);`,
            solutionExplanation: 'Decouples reliable event emission from immediate Kafka broker blips safely.'
          },
          mcqs: [
            { q: 'Why can `await db.insertOrder(); await kafka.send();` corrupt production state?', opts: ['Kafka lacks JSON', 'If app crashes or Kafka fails right after SQL commit, order exists forever with zero event emitted (Dual-Write anomaly)', 'SQL slows Kafka', 'DNS drops'], ans: 1, exp: 'Local ACID Outbox guarantees atomic persistence of both order and event.' },
            { q: 'How does CDC (Change Data Capture like Debezium) deliver Outbox events cleanly without polling heavy tables?', opts: ['Runs `SELECT *` every ms', 'Tails the database Write-Ahead Log (WAL) sequentially pushing new outbox commits into Kafka', 'Restarts SQL', 'Caches HTML'], ans: 1, exp: 'WAL streaming adds negligible query load and sub-second latency.' },
            { q: 'When step 3 of a multi-service Travel Saga (`reserveFlight -> chargeCard -> bookHotel`) fails at `bookHotel`, how is consistency restored?', opts: ['SQL `ROLLBACK` across 3 banks', 'Run compensating semantic steps in reverse (`refundCard -> cancelFlight`)', 'Ignore error', 'Reboot Postgres'], ans: 1, exp: 'Distributed microservices cannot share one global 2PC lock cleanly — compensate instead.' },
            { q: 'Why do Saga compensating actions ALSO require idempotency?', opts: ['Run faster', 'Retrying a timed-out `refundCard` step must never issue two refunds', 'Avoids TLS', 'Halves JSON size'], ans: 1, exp: 'Network timeouts can retry compensation commands too.' },
            { q: 'Advantage of an Orchestrated Saga over Event Choreography in 6-step order flows:', opts: ['Zero state', 'Explicit single orchestrator state machine shows workflow status and failure paths without cyclic event spaghetti', 'Needs no queues', 'Skips logging'], ans: 1, exp: 'Central workflow clarity prevents hidden cyclic event loops.' }
          ]
        },
        {
          id: 'sd-circuit-breakers-bulkheads',
          title: 'Timeouts, Circuit Breakers, Bulkheads & Load Shedding',
          chapterTitle: 'Cascading Failure Defense Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Closed/Open/Half-Open States', 'Why Unbounded Queues Crash Nodes', 'Thread/Pool Bulkheads', 'Priority Load Shedding'],
          shortSummary: 'Stop one stalled downstream microservice from exhausting every thread across your entire system using Circuit Breakers, Bulkheads, and fast timeouts.',
          whyImportant: 'Without timeouts and circuit breakers, a slow downstream shipping API ties up 100% of API worker threads until even `/login` dies globally!',
          realWorldUse: 'Isolating external vendor HTTP pools cleanly (Bulkhead) and tripping an Open Circuit Breaker immediately after >50% timeouts.',
          explanation: [
            '**Circuit Breakers** wrap unstable external calls with a state machine: **Closed** (normal traffic) -> trips **Open** once recent failure % crosses threshold, failing fast in `<1ms` for a cool-down window so exhausted upstream dependencies can recover -> **Half-Open** probes a single request to verify recovery.',
            '**Bulkheads** isolate resource pools per dependency (`paymentPool` max 10 conns vs `catalogPool` max 40 conns) so slow payments never starve catalog reads.'
          ],
          howItWorks: 'Always specify strict connection + read timeouts, cap retry amplification, isolate pools by dependency criticality, and shed low-priority traffic (`analytics`) under overload.',
          syntax: 'CLOSED --(failRate > 50%)--> OPEN --(cooldown expired)--> HALF_OPEN --(probe ok)--> CLOSED',
          keyRules: [
            'NEVER issue an HTTP/RPC request without explicit deadlines (`timeoutMs`) — default infinite waits stall worker pools.',
            'Circuit Breakers fail fast in `<1ms` while **Open**, shielding struggling upstream services from continuous retry pounding.',
            'Put hard **capacity bounds** on internal queues and drop excess requests early (`503 Shed`) instead of OOM crashing!'
          ],
          commonMistakes: [
            'Retrying 3 times inside Layer A, which calls Layer B retrying 3 times, multiplying 1 spike by `3 * 3 * 3 = 27x` retry storm!'
          ],
          terminology: [
            { term: 'Circuit Breaker', definition: 'Fault-containment proxy failing fast (`OPEN`) when failure ratios spike to prevent thread-pool exhaustion and cascading collapse.' },
            { term: 'Bulkhead Pattern', definition: 'Partitioning threads, connection pools, or queues per dependency so one failure stays contained.' },
            { term: 'Load Shedding', definition: 'Intentionally rejecting low-priority requests quickly (`503`) under overload to protect core system latency.' }
          ],
          code: `function createBreaker(failThreshold = 2) {
  let state = 'CLOSED', fails = 0;
  return {
    call(ok) {
      if (state === 'OPEN') return 'FAST_FAIL_OPEN';
      if (ok) { fails = 0; return 'OK'; }
      fails++;
      if (fails >= failThreshold) state = 'OPEN';
      return 'ERR_RECORDED';
    },
    halfOpenTest(ok) { state = ok ? 'CLOSED' : 'OPEN'; fails = 0; return state; }
  };
}
const cb = createBreaker(2);
console.log(cb.call(false), cb.call(false), cb.call(true), cb.halfOpenTest(true));`,
          expectedOutput: `ERR_RECORDED ERR_RECORDED FAST_FAIL_OPEN CLOSED`,
          lineByLine: [
            { line: 'if (state === "OPEN") return "FAST_FAIL_OPEN";', explanation: 'Skips waiting for hung downstream timeouts completely once tripped.' }
          ],
          exercise: {
            title: 'Retry Amplification Guard',
            question: 'Compute total downstream calls (`r^hops`) and return `"SAFE"` if `<= 5`, else `"RETRY_STORM"`.',
            requirements: ['Detect exponential multi-hop retry amplification cleanly'],
            starterCode: `function checkRetryAmp(retriesPerHop, hops) {
  // Return 'SAFE' or 'RETRY_STORM'
}
console.log(checkRetryAmp(3, 3), checkRetryAmp(2, 2));`,
            hint: 'Compute `Math.pow(retriesPerHop, hops) <= 5`.',
            testCases: [
              { input: '', expectedOutput: 'RETRY_STORM SAFE' }
            ],
            solutionCode: `function checkRetryAmp(retriesPerHop, hops) {
  return Math.pow(retriesPerHop, hops) <= 5 ? 'SAFE' : 'RETRY_STORM';
}
console.log(checkRetryAmp(3, 3), checkRetryAmp(2, 2));`,
            solutionExplanation: 'Best practice retries strictly once at the outermost edge or carries remaining retry budgets in headers.'
          },
          mcqs: [
            { q: 'Why does an Open Circuit Breaker fail immediately in `<1ms` instead of waiting for a 5-second timeout?', opts: ['Saves DNS lookups', 'Frees caller worker threads instantaneously AND gives the overloaded downstream service breathing room to recover', 'Deletes SQL rows', 'Compresses JSON'], ans: 1, exp: 'Eliminates thread-pool tie-up and cuts overload waves.' },
            { q: 'How does the Bulkhead pattern isolate failures?', opts: ['Runs 1 giant shared pool', 'Caps separate connection/worker pools per downstream dependency so one hung vendor cannot exhaust everything', 'Forces HTTPS', 'Removes logs'], ans: 1, exp: 'Named after watertight ship compartments preventing global sinking.' },
            { q: 'Why retry strictly at ONE outer client layer (with remaining deadline propagation) rather than at all 4 hops?', opts: ['Shorter code', 'Multi-hop retries multiply load `r^4` (retry storm!), crushing partially degraded systems completely', 'Faster regex', 'Avoids IPv6'], ans: 1, exp: '3 retries across 4 layers generate 81x traffic spikes.' },
            { q: 'What happens in Circuit Breaker state `HALF_OPEN`?', opts: ['Drops 100% forever', 'Allows a single/tiny probe request through to verify upstream health before restoring `CLOSED`', 'Restarts Postgres', 'Clears Redis'], ans: 1, exp: 'Probing safely tests recovery before re-opening full traffic.' },
            { q: 'Why use LIFO / bounded deadline drops on saturated request queues (`Load Shedding`)?', opts: ['No effect', 'Clients already timed out after 5s waiting in old FIFO backlogs shouldn’t waste CPU just to drop at browser anyway', 'Saves CSS bytes', 'Increases errors'], ans: 1, exp: 'Dropping expired requests preserves capacity for fresh solvable requests.' }
          ]
        },
        {
          id: 'sd-locking-fencing-leases',
          title: 'Distributed Locks, Leases, Fencing Tokens & Leader Election',
          chapterTitle: 'Distributed Coordination, GC Pause Bug & Fencing',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['TTL Lock Lease Expiry', 'The Stop-the-World GC Trap', 'Monotonic Fencing Tokens', 'Consensus Quorum (Raft / etcd)'],
          shortSummary: 'Understand why naive Redis `SET NX PX` locks still allow split-brain corruption during GC pauses, and how monotonic Fencing Tokens fix storage safety.',
          whyImportant: 'If Client A acquires a 10s lock, freezes 12s in a GC pause, wakes up unaware its lock expired, and writes after Client B took over — data corrupts cleanly!',
          realWorldUse: 'Passing monotonic Raft/ZooKeeper fencing tokens to storage layers on critical leader/cron mutexes.',
          explanation: [
            'Distributed locks use **Leases (TTL)** so crashed clients don’t hold locks forever. Yet a client experiencing a long OS swap/GC pause after lock expiration wakes up thinking it STILL holds the lock!',
            '**Fencing Tokens** solve this end-to-end: the lock service emits a strictly increasing token (`33`, then `34` when expiring to Client B). Storage rejects any write carrying `token < highestSeenToken`, blocking zombie Client A cleanly.'
          ],
          howItWorks: 'True safety locks back against linearizable Raft/Paxos consensus (`etcd`/`ZooKeeper`), assign monotonic fencing tokens on every lease grant, and verify tokens inside storage servers.',
          syntax: 'Client A lock(token=33) -> GC freeze 15s -> Client B lock(token=34) writes (maxSeen=34)\nClient A wakes, writes token=33 -> Storage checks 33 < 34 -> REJECTED!',
          keyRules: [
            'Never skip random owner tokens when releasing a Redis lock (`Lua check value == myToken before DEL`) so an expired caller never deletes B’s fresh lock!',
            'Prefer DB constraints (`UPDATE ... WHERE version = old_ver`) or partitioned single-writer queues over complex distributed locks whenever possible.',
            'Consensus clusters (`etcd`, `Raft`) require odd node counts (`3` or `5`) to tolerate minority failures cleanly without 50/50 ties.'
          ],
          commonMistakes: [
            'Calling plain `redis.del("lock")` on `finally` without checking ownership token — deleting Client B’s active lock after A’s lease timed out!'
          ],
          terminology: [
            { term: 'Fencing Token', definition: 'Strictly monotonic counter emitted per lock grant, verified by storage to reject stale zombie writers.' },
            { term: 'Split-Brain', definition: 'Condition where two partitioned nodes simultaneously believe they hold exclusive leadership/lock ownership.' },
            { term: 'Lease TTL', definition: 'Time-bounded lock expiration ensuring crashed clients do not hold resources permanently.' }
          ],
          code: `function createFencedStore() {
  let lastToken = 0, data = 'init';
  return {
    write(token, val) {
      if (token <= lastToken) return \`REJECTED_STALE(\${token}<=\${lastToken})\`;
      lastToken = token;
      data = val;
      return \`COMMITTED(\${token}):\${val}\`;
    }
  };
}
const store = createFencedStore();
console.log(store.write(34, 'ClientB'), store.write(33, 'ZombieA'));`,
          expectedOutput: `COMMITTED(34):ClientB REJECTED_STALE(33<=34)`,
          lineByLine: [
            { line: 'if (token <= lastToken) return ...', explanation: 'Storage layer validates fencing monotonicity so slow GC-paused zombies cannot clobber fresh writes.' }
          ],
          exercise: {
            title: 'Safe Conditional Lock Release',
            question: 'Simulate Redis Lua conditional unlock: delete lock ONLY if `lockStore.owner === callerToken`, returning `"UNLOCKED"` vs `"NOT_OWNER"`.',
            requirements: ['Guard against releasing another client’s active lock'],
            starterCode: `function safeUnlock(lock, callerToken) {
  // Delete lock.owner only if strictly matching callerToken
}
const l = { owner: 'tok_B' };
console.log(safeUnlock(l, 'tok_A'), l.owner, safeUnlock(l, 'tok_B'), l.owner);`,
            hint: 'Check `if (lock.owner !== callerToken) return "NOT_OWNER"; delete lock.owner; return "UNLOCKED";`.',
            testCases: [
              { input: '', expectedOutput: 'NOT_OWNER tok_B UNLOCKED undefined' }
            ],
            solutionCode: `function safeUnlock(lock, callerToken) {
  if (lock.owner !== callerToken) return 'NOT_OWNER';
  delete lock.owner;
  return 'UNLOCKED';
}
const l = { owner: 'tok_B' };
console.log(safeUnlock(l, 'tok_A'), l.owner, safeUnlock(l, 'tok_B'), l.owner);`,
            solutionExplanation: 'Ownership verification stops expired clients from deleting valid successor locks.'
          },
          mcqs: [
            { q: 'Why can two clients still corrupt shared files even when using Redis `SET lock val NX PX 10000` timeouts?', opts: ['Redis loses strings', 'If Holder A pauses 15s in GC/swap after acquiring lock, lock expires to B while zombie A wakes and writes simultaneously', 'TCP breaks', 'TTL counts backwards'], ans: 1, exp: 'Only monotonic **Fencing Tokens** verified by storage neutralize post-expiry zombie writes.' },
            { q: 'Why must unlock scripts execute atomically (`if GET == myUuid then DEL`)?', opts: ['Faster DNS', 'Prevents an expired slow client from blindly deleting a fresh lock owned by Client B', 'Avoids TLS', 'Reduces RAM'], ans: 1, exp: 'Naive unconditional `DEL` breaks mutual exclusion immediately on slow requests.' },
            { q: 'How many nodes can a 5-node Raft consensus group (`etcd`) lose and still retain strict quorum writes?', opts: ['1 node', '2 nodes (majority 3 of 5 stays online)', '3 nodes', '4 nodes'], ans: 1, exp: '`floor(N / 2)` faults tolerated = `2` on a 5-node cluster.' },
            { q: 'Why deploy Consensus clusters in odd counts (`3`, `5`) instead of `4`?', opts: ['Even numbers fail math', '4 nodes only survive 1 failure cleanly (`quorum 3`) — exact same fault tolerance as 3 nodes at higher cost!', '5 uses fewer bytes', 'BGP blocks 4'], ans: 1, exp: '4-node majority is 3 (1 fault), identical resilience to 3 nodes (`majority 2 -> 1 fault`).' },
            { q: 'Before reaching for distributed locks, what simpler SQL mechanism often solves concurrency cleanly?', opts: ['Global booleans', 'Atomic conditional updates / Optimistic version checks (`UPDATE ... WHERE version = v`)', 'Infinite timers', 'Sticky sessions'], ans: 1, exp: 'Pushing concurrency atomicity onto existing transactional storage avoids split-brain coordination.' }
          ]
        },
        {
          id: 'sd-realtime-websockets-sse',
          title: 'Real-Time Architectures: Long Polling, SSE & WebSockets',
          chapterTitle: 'Real-Time Push: SSE vs WebSockets + Pub/Sub',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['HTTP/2 SSE Unidirectional Stream', 'Full-Duplex WebSockets', 'Redis Pub/Sub Fanout', 'Reconnect Thundering Herd'],
          shortSummary: 'Pick SSE vs WebSockets cleanly for live feeds, chat, and notifications, and fan out updates across horizontally scaled gateway pods using Redis Pub/Sub.',
          whyImportant: 'Connecting Alice to Pod 1 and Bob to Pod 2 via local WebSockets fails completely unless pods relay messages through a shared Pub/Sub backplane!',
          realWorldUse: 'Streaming AI responses cleanly over Server-Sent Events (SSE) and scaling multi-pod chat rooms via Redis Pub/Sub.',
          explanation: [
            '**SSE (Server-Sent Events)** pushes real-time text streams from Server -> Browser natively over standard HTTP/1.1 or HTTP/2 (`EventSource`) with built-in auto-reconnect and `Last-Event-ID` resume — ideal for live notifications, stock tickers, and AI token streams.',
            '**WebSockets** upgrade to a stateful **bi-directional full-duplex** TCP pipe needed for multiplayer games or interactive chat typing indicators. Across multiple gateway servers, subscribe gateway pods to **Redis Pub/Sub** channels or Kafka partitions to bridge cross-pod clients.'
          ],
          howItWorks: 'Track local socket maps per gateway node, publish messages onto shared room topics via Redis Pub/Sub, and jitter client reconnect backoff so server restarts never flood gateways.',
          syntax: 'Unidirectional server push (feeds/AI/alerts) -> SSE\nBidirectional low-latency interactive (chat/games) -> WebSockets + Pub/Sub',
          keyRules: [
            'Default to **SSE** whenever communication is strictly Server -> Client (simpler proxies, built-in HTTP/2 multiplexing and reconnect).',
            'Never reconnect dropped clients synchronously at `t=0` after a gateway reboot — add exponential backoff + random jitter!',
            'Scale WebSocket tiers cleanly via shared Pub/Sub backplanes (`Redis Pub/Sub` or NATS).'
          ],
          commonMistakes: [
            'Keeping a global `const rooms = new Map()` strictly in single-node RAM — breaks immediately on pod #2!'
          ],
          terminology: [
            { term: 'Server-Sent Events (SSE)', definition: 'Standard HTTP streaming protocol (`text/event-stream`) delivering unidirectional live events with native reconnect.' },
            { term: 'Pub/Sub Backplane', definition: 'Shared messaging bus routing room broadcasts across independent stateless WebSocket gateway pods.' },
            { term: 'Reconnect Storm', definition: 'Synchronized millions of dropped WebSockets re-handshaking TLS simultaneously upon a server blip.' }
          ],
          code: `function broadcastCrossPod(pods, pubsubRoom, msg) {
  const delivered = [];
  for (const pod of pods) {
    if (pod.rooms.includes(pubsubRoom)) delivered.push(\`\${pod.id}:\${msg}\`);
  }
  return delivered;
}
console.log(broadcastCrossPod([{ id: 'pod1', rooms: ['r1'] }, { id: 'pod2', rooms: ['r2'] }, { id: 'pod3', rooms: ['r1'] }], 'r1', 'hi').join(','));`,
          expectedOutput: `pod1:hi,pod3:hi`,
          lineByLine: [
            { line: 'if (pod.rooms.includes(pubsubRoom)) delivered.push(...)', explanation: 'Routes cross-pod broadcasts strictly to gateway instances holding subscribed room members.' }
          ],
          exercise: {
            title: 'SSE Reconnect Resume Offset',
            question: 'Given array of events `[{ id: 10, data: "a" }, { id: 11, data: "b" }, { id: 12, data: "c" }]` and `lastEventId = 10`, replay missed events strictly `> lastEventId`.',
            requirements: ['Support seamless SSE `Last-Event-ID` catch-up'],
            starterCode: `function replaySince(events, lastId) {
  // Return comma-joined data values strictly after lastId
}
console.log(replaySince([{ id: 10, data: 'a' }, { id: 11, data: 'b' }, { id: 12, data: 'c' }], 10));`,
            hint: 'Filter `e.id > lastId` then `.map(e => e.data).join(",")`.',
            testCases: [
              { input: '', expectedOutput: 'b,c' }
            ],
            solutionCode: `function replaySince(events, lastId) {
  return events.filter(e => e.id > lastId).map(e => e.data).join(',');
}
console.log(replaySince([{ id: 10, data: 'a' }, { id: 11, data: 'b' }, { id: 12, data: 'c' }], 10));`,
            solutionExplanation: 'Short disconnections recover zero missed notifications using HTTP `Last-Event-ID` headers.'
          },
          mcqs: [
            { q: 'Why pick SSE over WebSockets for streaming live LLM tokens or stock alerts?', opts: ['Uses UDP', 'Works natively over standard HTTP/2 with automatic `Last-Event-ID` reconnect and simpler load-balancer proxy support', 'Sends binary audio directly', 'Bypasses TLS'], ans: 1, exp: 'Unidirectional streams don’t need custom WebSocket upgrades.' },
            { q: 'If Alice connects to WebSocket Pod 1 and Bob to Pod 2, how do Pod 1 chat messages reach Bob?', opts: ['HTTP poll every minute', 'Publish onto a shared Redis Pub/Sub / NATS backplane subscribed by Pod 2', 'Use browser localStorage', 'Drop Pod 2'], ans: 1, exp: 'Cross-pod fanout decouples room membership from physical node routing.' },
            { q: 'What happens if 200,000 WebSocket clients reconnect synchronously 100ms after a gateway restart?', opts: ['Instant recovery', 'TLS handshake CPU + DB auth thundering herd crashes the rebooting servers repeatedly', 'Saves bandwidth', 'Reduces latency'], ans: 1, exp: 'Client SDKs MUST apply randomized jitter (`rand(1s, 30s)`) across reconnect attempts.' },
            { q: 'Which feature is uniquely enabled by WebSockets vs plain SSE?', opts: ['HTTPS encryption', 'Low-overhead binary full-duplex Client <-> Server interactive streaming on one open frame socket', 'JSON serialization', 'HTTP headers'], ans: 1, exp: 'Interactive gaming/collaborative cursors need continuous client-to-server push.' },
            { q: 'Why drop sticky load balancing cleanly or terminate sockets at dedicated Edge Gateways?', opts: ['Avoids state', 'WebSockets stay long-lived; separating thin WS gateways from stateless business APIs allows rolling deploys independently', 'Skips auth', 'Halves DNS'], ans: 1, exp: 'Decoupling WS edge connection tiers keeps core backend services stateless.' }
          ]
        }
      ]
    },
    {
      id: 'sd-m4-case-studies',
      title: 'Module 4: Classic Production System Designs',
      description: 'Architect real flagship systems end-to-end: URL shorteners, social feeds (fan-out tradeoffs), distributed search, and live rate limiters.',
      topics: [
        {
          id: 'sd-case-url-shortener',
          title: 'Case Study: Global URL Shortener (`TinyURL` / `Bitly`)',
          chapterTitle: 'Designing a 100M/Day URL Shortener',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Base62 Short Codes', 'Hash Collisions vs Counter', '301 Permanent vs 302 Analytics', 'Redis Cache + Read Replicas'],
          shortSummary: 'Design a low-latency 100:1 read-heavy URL shortener picking Base62 encoding, 301 vs 302 redirect semantics, and collision-free code generation.',
          whyImportant: 'Classic system design test evaluating capacity estimation, collision handling, HTTP caching semantics, and heavy read scaling.',
          realWorldUse: 'Generating compact `7`-character Base62 links (`62^7 ≈ 3.5 trillion` codes) served under 10ms via Redis caches.',
          explanation: [
            '**Base62** (`0-9, a-z, A-Z`) encodes numbers compactly into URL-safe 7-char codes offering `62^7 ≈ 3.5 trillion` unique slots — enough for 100 years at 1,000 new URLs/sec! Generate unique numeric sequences via KGS/range blocks allocated per app node so inserts never collide or hit central locks.',
            'Crucial HTTP choice: `301 Moved Permanently` lets browsers cache redirects locally (slashing origin load, losing analytics click counts!), whereas `302 Found` hits your gateway cleanly for live click tracking.'
          ],
          howItWorks: 'Write API saves `(shortCode, longUrl)` atomically (`PRIMARY KEY shortCode`); Redirect GET checks fast in-memory Redis cache first, asynchronously increments analytics counters via Kafka/batch streams.',
          syntax: 'Base62(id) -> 7 chars = 3.52T space | HTTP 302 (analytics) vs 301 (browser-cached)',
          keyRules: [
            'Do NOT block `GET /{code}` waiting synchronously on heavy DB click-analytics writes — emit click events asynchronously!',
            'Understand `301` (cacheable) vs `302` (uncached, captures every redirect click).',
            'Never compute naive un-salted MD5 prefix slices without checking uniqueness retries or pre-allocated ranges.'
          ],
          commonMistakes: [
            'Running `UPDATE urls SET clicks = clicks + 1` synchronously inside every viral link redirect — causing massive hot-row lock contention!'
          ],
          terminology: [
            { term: 'Base62 Encoding', definition: 'URL-safe radix representation using `0–9`, `a–z`, and `A–Z` for concise short identifiers.' },
            { term: 'HTTP 301 vs 302', definition: '301 permanently caches redirect in browser; 302 stays temporary so every click hits origin analytics.' },
            { term: 'Range-Based KGS', definition: 'Allocating disjoint numeric blocks (`1M..2M`) per API node from a coordinator for lock-free local Base62 generation.' }
          ],
          code: `const B62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function toBase62(n) {
  if (n === 0) return '0';
  let out = '';
  while (n > 0) { out = B62[n % 62] + out; n = Math.floor(n / 62); }
  return out;
}
console.log(toBase62(125), toBase62(1_000_000));`,
          expectedOutput: `21 4c92`,
          lineByLine: [
            { line: 'out = B62[n % 62] + out; n = Math.floor(n / 62);', explanation: 'Converts unique 64-bit integer IDs cleanly into short URL strings with zero collisions.' }
          ],
          exercise: {
            title: 'Base62 Decoder Verification',
            question: 'Write `fromBase62(str)` converting `"4c92"` back cleanly into `1000000`.',
            requirements: ['Invert Base62 string cleanly back to numeric primary key'],
            starterCode: `const B62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function fromBase62(str) {
  // Decode Base62 string to integer
}
console.log(fromBase62('21'), fromBase62('4c92'));`,
            hint: 'Accumulate `acc = acc * 62 + B62.indexOf(ch)`.',
            testCases: [
              { input: '', expectedOutput: '125 1000000' }
            ],
            solutionCode: `const B62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function fromBase62(str) {
  let n = 0;
  for (const ch of str) n = n * 62 + B62.indexOf(ch);
  return n;
}
console.log(fromBase62('21'), fromBase62('4c92'));`,
            solutionExplanation: 'Decodes short URLs directly into numeric integer primary keys for compact fast DB lookups.'
          },
          mcqs: [
            { q: 'Why do analytics-driven URL shorteners return HTTP `302 Found` instead of `301 Moved Permanently`?', opts: ['301 is slower', 'Browsers cache 301 locally forever and stop notifying the server of repeat clicks', '302 encrypts URLs', '301 rejects HTTPS'], ans: 1, exp: '302 forces clients to re-query your edge server per click for accurate telemetry.' },
            { q: 'Why must click counters NOT execute synchronous SQL `UPDATE clicks = clicks + 1` on every viral redirect?', opts: ['SQL drops floats', 'Serialized row locking on one hot viral URL stalls millions of reads completely', 'Breaks Base62', 'Forces Base64'], ans: 1, exp: 'Emit click events asynchronously into queues/Redis HyperLogLog buffers.' },
            { q: 'How many unique 7-character Base62 short codes exist (`62^7`)?', opts: ['~6.2 million', '~3.5 trillion', '4.3 billion', '64 thousand'], ans: 1, exp: 'Vast headroom prevents code exhaustion for decades.' },
            { q: 'Advantage of disjoint worker range allocation (`100k` ID blocks per node -> Base62) over truncating MD5 hashes:', opts: ['Slower math', 'Zero hash collision checking or DB uniqueness retries needed per write', 'Predictable security only', 'Shorter SQL logs'], ans: 1, exp: 'Guaranteed mathematical uniqueness without round-trip duplicate failures.' },
            { q: 'Primary scaling layer protecting SQL on a 100:1 read-heavy URL shortener:', opts: ['Bigger forms', 'In-memory Redis cluster caching hot `shortCode -> longUrl` lookups', 'Manual sharding only', 'Disable TLS'], ans: 1, exp: 'Zipf distribution means top hot links stay in RAM >95% of hits.' }
          ]
        },
        {
          id: 'sd-case-social-feed',
          title: 'Case Study: News Feed Fan-Out (Push vs Pull Hybrid)',
          chapterTitle: 'Designing Social Feeds & Celebrity Fan-Out',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Fan-Out-on-Write (Push)', 'Fan-Out-on-Read (Pull)', 'Hybrid Celebrity Split', 'Redis Sorted Set Timelines'],
          shortSummary: 'Balance instant timeline reads via Redis Push Fan-Out for regular accounts with Pull merges for 50M-follower celebrities.',
          whyImportant: 'Pure Push explodes into 50 million Redis writes per tweet from one celebrity, while pure Pull requires querying 500 followed friends on every feed refresh.',
          realWorldUse: 'Twitter/Instagram hybrid timeline architecture precomputing normal followers in Redis and merging followed VIPs at read time.',
          explanation: [
            '**Fan-Out-on-Write (Push)**: when a normal user with 200 followers posts, async workers push the `postId` straight into all 200 followers’ precomputed Redis timeline sorted sets -> **O(1) instant feed read**! Yet if a celebrity with `50M` followers posts, Push saturates workers for minutes.',
            '**Hybrid Model**: Push into active followers’ caches for standard users (`< 50k` followers), mark high-fanout VIP accounts (`> 50k`) as **Pull-at-Read-Time** and merge top recent VIP posts dynamically during timeline hydration!'
          ],
          howItWorks: 'Store compact `(postId, timestamp)` lists inside follower Redis Sorted Sets (`ZADD`), keep VIP posts in separate VIP timeline caches, and hydrate full post objects + author metadata in batch at read time.',
          syntax: 'Normal Author -> Push postId to follower Redis ZSETs\nCelebrity Author (>threshold followers) -> Pull recent posts & merge on Feed Read',
          keyRules: [
            'Push ONLY `postId + timestamp` (~16 bytes) into follower timelines rather than duplicating massive text/media JSON millions of times.',
            'Switch authors cleanly across Push vs Pull threshold dynamically (`e.g. > 50,000 followers`).',
            'Skip fanning out to dormant users inactive for >30 days to slash unused Redis RAM.'
          ],
          commonMistakes: [
            'Running pure synchronous Push inside the HTTP `POST /tweet` handler — timing out whenever a popular account posts.'
          ],
          terminology: [
            { term: 'Fan-Out-on-Write (Push)', definition: 'Pre-populating follower timeline caches asynchronously at post creation time for O(1) read speed.' },
            { term: 'Fan-Out-on-Read (Pull)', definition: 'Querying followed authors’ post timelines dynamically during feed load and merging chronologically.' },
            { term: 'Hydration', definition: 'Fetching latest post bodies, like counts, and author avatars in bulk for a resolved list of `postIds`.' }
          ],
          code: `function planPostDelivery(followerCount, threshold = 50000) {
  return followerCount > threshold ? 'HYBRID_PULL_ON_READ' : 'ASYNC_PUSH_FANOUT';
}
console.log(planPostDelivery(450), planPostDelivery(2_000_000));`,
          expectedOutput: `ASYNC_PUSH_FANOUT HYBRID_PULL_ON_READ`,
          lineByLine: [
            { line: 'followerCount > threshold ? "HYBRID_PULL_ON_READ" : "ASYNC_PUSH_FANOUT"', explanation: 'Prevents celebrity fan-out floods from starving normal timeline queues.' }
          ],
          exercise: {
            title: 'K-Way Hybrid Timeline Merger',
            question: 'Merge cached follower feed `[{ id: "p5", ts: 50 }, { id: "p2", ts: 20 }]` with VIP pull feed `[{ id: "v4", ts: 40 }, { id: "v1", ts: 10 }]` sorted descending by `ts`, returning top `3` IDs.',
            requirements: ['Simulate hybrid feed read merging pre-pushed + VIP pull posts'],
            starterCode: `function mergeFeeds(pushed, vipPulled, limit = 3) {
  // Return top 'limit' IDs sorted newest ts first
}
console.log(mergeFeeds([{ id: 'p5', ts: 50 }, { id: 'p2', ts: 20 }], [{ id: 'v4', ts: 40 }, { id: 'v1', ts: 10 }], 3).join(','));`,
            hint: 'Concat `[...pushed, ...vipPulled]`, sort `(a, b) => b.ts - a.ts`, slice `0..limit` and map `id`.',
            testCases: [
              { input: '', expectedOutput: 'p5,v4,p2' }
            ],
            solutionCode: `function mergeFeeds(pushed, vipPulled, limit = 3) {
  return [...pushed, ...vipPulled]
    .sort((a, b) => b.ts - a.ts)
    .slice(0, limit)
    .map(p => p.id);
}
console.log(mergeFeeds([{ id: 'p5', ts: 50 }, { id: 'p2', ts: 20 }], [{ id: 'v4', ts: 40 }, { id: 'v1', ts: 10 }], 3).join(','));`,
            solutionExplanation: 'Combines O(1) pushed lists with tiny on-read celebrity merges cleanly.'
          },
          mcqs: [
            { q: 'Why does pure Fan-Out-on-Write fail for users with 50 million followers?', opts: ['Redis rejects IDs', 'One single post triggers 50M Redis writes saturating queues and lagging everyone else’s feeds by minutes', 'Browsers crash on JSON', 'SQL locks IDs'], ans: 1, exp: 'VIP posts trigger the Celebrity Problem under pure Push.' },
            { q: 'How does the Hybrid Social Feed architecture solve both fast reads AND celebrity writes?', opts: ['Deletes VIP posts', 'Async Push for normal accounts + Pull-on-read merge for followed high-follower celebrities', 'Polls every millisecond', 'Uses Big Endian'], ans: 1, exp: 'Merges precomputed timelines with a tiny list of followed VIPs cleanly.' },
            { q: 'Why store ONLY `(postId, timestamp)` in cached Redis timelines instead of full post text + avatar + like counts?', opts: ['Saves 100x Redis RAM AND prevents stale likes/edits from going out of sync across millions of copies', 'Faster SQL triggers', 'Blocks XSS', 'Skips TLS'], ans: 1, exp: 'Batch hydration fetches fresh counts cleanly at read time.' },
            { q: 'Simple Redis RAM optimization when pushing feeds to 5,000 followers:', opts: ['Push to users inactive > 2 years', 'Skip inactive dormant followers; reconstruct their feed via Pull if they ever log back in', 'Duplicate images', 'Drop indexes'], ans: 1, exp: 'Paying RAM for dormant accounts wastes massive memory.' },
            { q: 'Redis data structure naturally suited for storing per-user chronological `(timestamp, postId)` timelines:', opts: ['Plain String', 'Sorted Set (`ZSET`) scored by timestamp', 'HyperLogLog', 'Pub/Sub channel'], ans: 1, exp: '`ZREVRANGE` retrieves top N newest entries in O(log N + K).' }
          ]
        },
        {
          id: 'sd-case-distributed-search',
          title: 'Case Study: Inverted Index Search & Typeahead Autocomplete',
          chapterTitle: 'Search Engines & Top-K Autocomplete Tries',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Inverted Index Posting Lists', 'Scatter-Gather Document Shards', 'Precomputed Trie Top-K', 'Edge Prefix Caching'],
          shortSummary: 'Build fast full-text search via sharded Inverted Indexes and sub-20ms typeahead autocomplete using Top-K cached Trie nodes.',
          whyImportant: 'Running `WHERE body LIKE "%term%"` across 100M rows triggers catastrophic full-table scans; inverted indexes resolve lookups in milliseconds.',
          realWorldUse: 'Elasticsearch sharded full-text catalogs and Google-style precomputed top-5 prefix autocomplete.',
          explanation: [
            'An **Inverted Index** maps every normalized token (`"cache" -> [doc4, doc19, doc82]`) instead of document -> words, intersecting sorted posting lists in milliseconds. At scale, shard documents horizontally across search nodes and run **scatter-gather** top-K TF-IDF/BM25 scoring.',
            'For **Typeahead Autocomplete**, maintain a Trie where EVERY prefix node caches its precomputed **Top-10 popular completions** (`"sy" -> ["system design", "sync", ...]`) asynchronously updated by offline MapReduce/stream counters — yielding instant O(prefixLength) responses.'
          ],
          howItWorks: 'Normalize/stem tokens cleanly at ingest, intersect posting lists across shards, and serve autocomplete prefixes straight from edge CDN/Redis Trie snapshots.',
          syntax: 'Inverted Index: "redis" -> [doc2, doc9, doc41]\nTrie Prefix Cache: node["re"] -> topK(["react", "redis", "rest"])',
          keyRules: [
            'Partition large search indexes by **document ID** (not term ID!) if queries must scale scatter-gather uniformly across hot words.',
            'Precompute Top-K lists inside Trie prefix nodes offline instead of traversing millions of child leaf nodes on every keystroke.',
            'Debounce client autocomplete keystrokes (`150ms`) + cache common 1–3 char prefixes cleanly on Edge CDNs.'
          ],
          commonMistakes: [
            'Running `SELECT * FROM products WHERE title LIKE "%shoe%"` synchronously on every user keystroke against Postgres.'
          ],
          terminology: [
            { term: 'Inverted Index', definition: 'Mapping from normalized search terms to sorted posting lists of containing document IDs.' },
            { term: 'Top-K Cached Trie', definition: 'Prefix tree storing pre-ranked best suggestions right at each prefix node for constant-time typeahead lookup.' },
            { term: 'Posting List Intersection', definition: 'Merging/skipping sorted document ID lists for multi-word `AND` queries.' }
          ],
          code: `function buildInvertedIndex(docs) {
  const idx = {};
  for (const d of docs) {
    for (const w of new Set(d.text.toLowerCase().split(/\\s+/))) {
      (idx[w] = idx[w] || []).push(d.id);
    }
  }
  return idx;
}
const index = buildInvertedIndex([{ id: 1, text: 'Redis cache' }, { id: 2, text: 'Fast cache store' }]);
console.log(JSON.stringify(index['cache']), JSON.stringify(index['redis']));`,
          expectedOutput: `[1,2] [1]`,
          lineByLine: [
            { line: 'for (const w of new Set(...))', explanation: 'Deduplicates repeated words within one document and appends docId to sorted posting lists.' }
          ],
          exercise: {
            title: 'Posting List AND Intersection',
            question: 'Intersect two sorted ascending docId posting lists `[1, 4, 8, 12]` and `[2, 4, 10, 12]` in `O(A + B)` two-pointer time.',
            requirements: ['Advance smaller pointer cleanly without `Set` overhead'],
            starterCode: `function intersectPostings(a, b) {
  // Two-pointer sorted merge returning common IDs
}
console.log(intersectPostings([1, 4, 8, 12], [2, 4, 10, 12]).join(','));`,
            hint: 'Keep `i = 0, j = 0`; push & advance both if equal, else advance smaller.',
            testCases: [
              { input: '', expectedOutput: '4,12' }
            ],
            solutionCode: `function intersectPostings(a, b) {
  const out = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { out.push(a[i]); i++; j++; }
    else if (a[i] < b[j]) i++;
    else j++;
  }
  return out;
}
console.log(intersectPostings([1, 4, 8, 12], [2, 4, 10, 12]).join(','));`,
            solutionExplanation: 'Two-pointer traversal mirrors Lucene/Elasticsearch posting list intersections.'
          },
          mcqs: [
            { q: 'Why does `WHERE name LIKE "%abc%"` collapse under search traffic where an Inverted Index flies?', opts: ['LIKE fails UTF-8', 'Leading wildcards invalidate B-Trees forcing full table scans, whereas Inverted Indexes look up word posting lists directly', 'Inverted indexes lack RAM', 'LIKE skips NULLs'], ans: 1, exp: 'Tokenized inverted indexes resolve term matches in milliseconds.' },
            { q: 'Why cache Top-K suggestions directly inside EVERY prefix node of an Autocomplete Trie?', opts: ['Uses less CSS', 'Eliminates traversing tens of thousands of descendant leaves per keystroke (`O(len(prefix))` instant lookup)', 'Encrypts text', 'Skips sorting'], ans: 1, exp: 'Precomputed lists turn keystroke lookups into O(1)/O(L) array slices.' },
            { q: 'Why build autocomplete frequencies asynchronously in background batches rather than synchronously on every search?', opts: ['No reason', 'Reads outnumber query popularity updates 1000:1, keeping live serving trees lock-free and ultra-fast', 'Avoids HTTPS', 'Disables DNS'], ans: 1, exp: 'Eventual updates preserve fast typeahead SLAs cleanly.' },
            { q: 'Which client habit slashes useless autocomplete backend QPS cleanly by >60%?', opts: ['Firing every pixel move', 'Frontend input debouncing (~150–250ms) + local browser cache of recent prefixes', 'Disabling TLS', 'Sending POST requests'], ans: 1, exp: 'Waits briefly while users type fast bursts.' },
            { q: 'In Elasticsearch, why partition documents across shards (`docId % K`) rather than partitioning words across servers (`term % K`)?', opts: ['Disk size only', 'Querying 5 words on term-sharded clusters triggers cross-network merges for giant posting lists of popular words like "shoes"', 'SQL syntax', 'Faster JSON'], ans: 1, exp: 'Document sharding runs local intersections cleanly on every node.' }
          ]
        },
        {
          id: 'sd-case-metrics-observability',
          title: 'Case Study: Metrics Ingestion, Time-Series DB & Real-Time Alerts',
          chapterTitle: 'Designing a Time-Series Metrics Pipeline',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['High Write Ingestion', 'Downsampling & Retention Rollups', 'Delta-of-Delta / Gorilla Compression', 'Alert Threshold Windows'],
          shortSummary: 'Handle millions of metrics/sec cleanly using write-optimized LSM/TSDB storage, time-partitioned rollups, and buffered alerting pipelines.',
          whyImportant: 'Time-series monitoring reverses typical web ratios: massive continuous 99:1 WRITE dominance with rolling 90-day retention windows.',
          realWorldUse: 'Ingesting server telemetry (`cpu, latency`) cleanly across Prometheus/TimescaleDB with 1-min -> 1-hour rollups.',
          explanation: [
            'Telemetry differs sharply from social feeds: millions of agents continuously push timestamps (`write-heavy`), while engineers read dashboards sporadically. Use **time-partitioned WAL + append storage** so deleting 30-day expired data drops entire directories/files instantly instead of running slow `DELETE FROM ...` vacuum!',
            '**Rollups / Downsampling** compress 1-second samples older than 7 days into `(min, max, avg, count, p99)` 1-minute or 1-hour aggregates to slash long-term storage 60x.'
          ],
          howItWorks: 'Buffer agent batches over HTTP/gRPC, partition chunks cleanly by fixed time windows (e.g., 2-hour blocks), compress monotonic timestamps via delta-of-delta encoding, and evaluate sliding alert windows continuously.',
          syntax: 'Partition chunks by 2h windows -> Drop expired chunks O(1)\nRollup: 1s raw (7d) -> 1m rollup (30d) -> 1h rollup (1y)',
          keyRules: [
            'Partition time-series data into immutable time blocks so retention cleanup is instant file deletion (`DROP PARTITION`), not row-by-row SQL `DELETE`.',
            'Never compute p99 accurately by averaging averages (`avg(p99)`) — track quantized histograms or HDR histograms across buckets.',
            'Alert evaluators must keep state across continuous `K` failed minutes (`FOR 3m`) to filter brief transient single-packet blips.'
          ],
          commonMistakes: [
            'Averaging regional `p95` latencies mathematically (`(p95_a + p95_b)/2`) — mathematically invalid! Merge bucketed histograms instead.'
          ],
          terminology: [
            { term: 'Downsampling Rollup', definition: 'Compressing granular historical metrics into coarser summaries (`min, max, sum, count`) cleanly after retention age.' },
            { term: 'Time-Chunk Partitioning', definition: 'Splitting metrics cleanly into fixed-duration files so expired retention deletes files instantaneously.' },
            { term: 'Delta-of-Delta Encoding', definition: 'TSDB compression encoding regular intervals as near-zero bits (`0` when scrape period stays constant).' }
          ],
          code: `function rollupMinute(samples) {
  const min = Math.min(...samples);
  const max = Math.max(...samples);
  const avg = Number((samples.reduce((a, b) => a + b, 0) / samples.length).toFixed(1));
  return { min, max, avg, count: samples.length };
}
console.log(JSON.stringify(rollupMinute([10, 12, 50, 11, 12])));`,
          expectedOutput: `{"min":10,"max":50,"avg":19,"count":5}`,
          lineByLine: [
            { line: '{ min, max, avg, count: samples.length }', explanation: 'Preserves spikes (`max`) and weighted average accuracy (`avg + count`) during historical compaction.' }
          ],
          exercise: {
            title: 'Alert Window Consecutive Breach Detector',
            question: 'Trigger `"ALERT_FIRING"` only when `breachCount >= requiredConsecutive` (`[92, 95, 91]` with threshold `90`, required `3` -> `"ALERT_FIRING"`).',
            requirements: ['Suppress single transient spike false alarms cleanly'],
            starterCode: `function evalAlert(series, threshold, needed) {
  // Return 'ALERT_FIRING' if 'needed' consecutive readings > threshold
}
console.log(evalAlert([40, 95, 45, 92, 93, 94], 90, 3), evalAlert([95, 40, 96], 90, 2));`,
            hint: 'Increment `streak` when `v > threshold`, else reset `streak = 0`; return `"ALERT_FIRING"` if `streak >= needed`.',
            testCases: [
              { input: '', expectedOutput: 'ALERT_FIRING OK' }
            ],
            solutionCode: `function evalAlert(series, threshold, needed) {
  let streak = 0;
  for (const v of series) {
    streak = v > threshold ? streak + 1 : 0;
    if (streak >= needed) return 'ALERT_FIRING';
  }
  return 'OK';
}
console.log(evalAlert([40, 95, 45, 92, 93, 94], 90, 3), evalAlert([95, 40, 96], 90, 2));`,
            solutionExplanation: 'Mirrors Prometheus `FOR 3m` alert stabilization preventing alert fatigue.'
          },
          mcqs: [
            { q: 'Why do time-series databases partition chunks into 2-hour or 1-day physical blocks?', opts: ['Better colors', 'Deleting 90-day-old metrics simply unlinks old files instantaneously without expensive row-level SQL vacuuming', 'Supports regex', 'Prevents TLS'], ans: 1, exp: 'Partition dropping runs in O(1) I/O regardless of million-row block contents.' },
            { q: 'Why is averaging two regional `p95` metrics (`(p95_us + p95_eu) / 2`) statistically wrong?', opts: ['Floats fail', 'Percentiles are non-additive across differing sample counts and distributions — merge histogram buckets instead', 'Division is slow', 'Zero values fail'], ans: 1, exp: 'Only raw sums/counts or quantized histograms combine accurately.' },
            { q: 'What problem does `FOR 3m` consecutive evaluation solve in alerting?', opts: ['Drops disk', 'Prevents waking on-call engineers at 3 AM over harmless 10-second single-sample jitter', 'Increases QPS', 'Compresses DNS'], ans: 1, exp: 'Sustained condition confirmation cuts false-positive pager noise.' },
            { q: 'Why do downsampled rollups store `sum` and `count` separately instead of ONLY `avg`?', opts: ['Smaller ints', 'Re-aggregating 1-minute rollups accurately into 1-hour averages requires weighted `sum / count` totals', 'Faster JSON', 'Avoids NaN'], ans: 1, exp: 'Unweighted averages of averages skew unequal window counts.' },
            { q: 'Why does Gorilla delta-of-delta timestamp compression achieve huge ratios on 15s metrics?', opts: ['Uses ZIP', 'Consistent `t2 - t1 === 15s` intervals yield delta-of-delta `= 0`, encoding in 1 single bit!', 'Drops timestamps', 'Uses Base64'], ans: 1, exp: 'Regular scrape ticks compress to almost nothing.' }
          ]
        }
      ]
    },
    {
      id: 'sd-m5-projects-interview',
      title: 'Module 5: Architecture Projects & System Design Interviews',
      description: 'Build rate-limiter & consistent-hashing prototypes and practice the 4-step System Design interview framework under real constraints.',
      topics: [
        {
          id: 'sd-proj-rate-limiter',
          title: 'Project: Multi-Tenant Token Bucket Rate Limiter & Headers',
          chapterTitle: 'Capstone: Distributed Rate Limiter Simulator',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Per-Tenant Isolated Buckets', 'Standard X-RateLimit Headers', '429 Retry Calculation'],
          shortSummary: 'Build a multi-tenant Token Bucket rate limiter emitting standard `remaining` and `retryAfterSec` API headers accurately.',
          whyImportant: 'Polite API gateways communicate remaining quota transparently so well-behaved SDK clients throttle before hitting `429`.',
          realWorldUse: 'Rate limiting tenant API keys cleanly across public REST gateways.',
          explanation: [
            'Per-tenant buckets track `{ tokens, lastSec }` cleanly in isolated map entries (`tenantId:route`), refilling lazily on incoming requests rather than running expensive background ticks for idle tenants.',
            'Rejections return exact `retryAfterSec = Math.ceil((1 - tokens) / rate)` so clients resume seamlessly.'
          ],
          howItWorks: 'Refill `(now - last) * rate`, cap at `burst`, consume 1 token if available, and compute `retryAfter` cleanly otherwise.',
          syntax: '429 Too Many Requests | Retry-After: ceil((1 - tokens) / rate)',
          keyRules: [
            'Lazy timestamp-delta refill eliminates background timers for millions of idle accounts.',
            'Include clear per-tenant quotas and accurate `Retry-After` guidance.'
          ],
          commonMistakes: [
            'Sharing one global rate-limit bucket across all tenants so one abusive tenant locks out every innocent customer!'
          ],
          terminology: [
            { term: 'Lazy Refill', definition: 'Calculating accumulated tokens purely on demand from `(now - lastSeen) * rate` instead of background loops.' },
            { term: 'Noisy Neighbor', definition: 'One abusive tenant exhausting shared capacity unless quotas isolate per tenant.' }
          ],
          code: `function createTenantLimiter(rate, burst) {
  const buckets = new Map();
  return function check(tenant, nowSec) {
    const b = buckets.get(tenant) || { tokens: burst, last: nowSec };
    b.tokens = Math.min(burst, b.tokens + (nowSec - b.last) * rate);
    b.last = nowSec;
    if (b.tokens >= 1) {
      b.tokens -= 1;
      buckets.set(tenant, b);
      return { status: 200, remaining: Math.floor(b.tokens) };
    }
    buckets.set(tenant, b);
    return { status: 429, retryAfter: Math.ceil((1 - b.tokens) / rate) };
  };
}
const limit = createTenantLimiter(1, 2);
console.log(JSON.stringify(limit('t1', 0)), JSON.stringify(limit('t1', 0)), JSON.stringify(limit('t1', 0)));`,
          expectedOutput: `{"status":200,"remaining":1} {"status":200,"remaining":0} {"status":429,"retryAfter":1}`,
          lineByLine: [
            { line: 'const b = buckets.get(tenant) || { tokens: burst, last: nowSec };', explanation: 'Isolates noisy-neighbor tenants cleanly into independent token buckets.' },
            { line: 'retryAfter: Math.ceil((1 - b.tokens) / rate)', explanation: 'Calculates exact seconds until one token refills.' }
          ],
          exercise: {
            title: 'Sliding Burst Recovery Test',
            question: 'Verify calling `limit("t1", 1)` right after exhaustion returns `status: 200` (`1` sec later at `rate=1/s`).',
            requirements: ['Confirm elapsed time replenishment restores quota cleanly'],
            starterCode: `function testReplenish() {
  // Burst 1, rate 1/s: hit at t=0 (200), t=0 (429), t=1 (200)
}
console.log(testReplenish());`,
            hint: 'Track statuses across `t=0, 0, 1` and return `statuses.join(",")`.',
            testCases: [
              { input: '', expectedOutput: '200,429,200' }
            ],
            solutionCode: `function testReplenish() {
  const b = { tokens: 1, last: 0 }, rate = 1, burst = 1;
  const hit = t => {
    b.tokens = Math.min(burst, b.tokens + (t - b.last) * rate);
    b.last = t;
    if (b.tokens >= 1) { b.tokens--; return 200; }
    return 429;
  };
  return [hit(0), hit(0), hit(1)].join(',');
}
console.log(testReplenish());`,
            solutionExplanation: 'Verifies seamless recovery after transient bursts.'
          },
          mcqs: [
            { q: 'Why compute Token Bucket replenishment lazily using `(now - last)` instead of running a 1-second timer for 10M users?', opts: ['Timers use less RAM', 'Lazy calculation consumes ZERO CPU or timers for inactive tenants', 'Skips math', 'Fixes DNS'], ans: 1, exp: 'Only active incoming requests trigger constant-time refill math.' },
            { q: 'Why partition rate-limiter buckets by `tenantId` instead of one global bucket?', opts: ['Smaller JSON', 'Blocks a Noisy Neighbor DoS spike on Tenant A from triggering 429s for healthy Tenant B', 'Avoids TLS', 'Halves headers'], ans: 1, exp: 'Tenant isolation guarantees SLA fairness across customers.' },
            { q: 'Which formula gives polite `Retry-After` seconds when current `tokens = 0.25` and `rate = 0.5/sec`?', opts: ['`0`', '`Math.ceil((1 - 0.25) / 0.5) = 2` seconds', '`60` seconds', '`5` seconds'], ans: 1, exp: 'Remaining `0.75` token at `0.5/s` takes `1.5s -> ceil = 2s`.' },
            { q: 'When Redis goes completely unreachable, rate limiters for non-billing read routes often **fail open** (`allow`) so:', opts: ['Redis outage does not knock out the entire application unnecessarily', 'Attackers get admin', 'SQL deletes rows', 'TLS shuts off'], ans: 0, exp: 'Keep graceful degradation aligned with business risk (fail closed on sensitive logins, open on general reads).' },
            { q: 'What allows short legitimate bursts above average QPS smoothly?', opts: ['Strict `burst = 0`', 'Setting bucket `burst > rate` (e.g., rate 10/s with burst capacity 30)', 'Fixed windows', 'Dropping cookies'], ans: 1, exp: 'Burst headroom absorbs human UI page-load spikes gracefully.' }
          ]
        },
        {
          id: 'sd-proj-consistent-ring',
          title: 'Project: Elastic Consistent Hash Ring with Virtual Nodes',
          chapterTitle: 'Capstone: Virtual-Node Hash Ring Router',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Deterministic FNV/Poly Hash', 'Virtual Node Ring Building', 'Minimal Churn Validation'],
          shortSummary: 'Build a reusable Consistent Hash Ring supporting configurable Virtual Nodes per host and verify low key migration when adding nodes.',
          whyImportant: 'Writing a real ring router turns Consistent Hashing theory into concrete production intuition.',
          realWorldUse: 'Routing sharded WebSocket rooms or Memcached/Redis cluster partitions deterministically.',
          explanation: [
            'A real ring generates `vnodes` distinct hash positions per node (`node#0..node#K-1`), sorts all tokens ascending once, and resolves lookups via binary search (`O(log V)`).',
            'Measuring migration across `3 -> 4` nodes confirms roughly `~25%` churn rather than `75%+`.'
          ],
          howItWorks: 'Sort `{ pos, node }` entries cleanly at topology change time and binary-search `pos >= keyHash` with wrap-around fallback.',
          syntax: 'Binary search VNode tokens -> O(log(Nodes * VNodesPerNode))',
          keyRules: [
            'Use a deterministic cross-process hash function (NOT random memory hashes) so all API servers compute identical key -> shard placement!',
            'Re-sort the VNode array once only when cluster membership changes.'
          ],
          commonMistakes: [
            'Using non-deterministic per-process JS seeds causing Server A and Server B to route the same user to different shards.'
          ],
          terminology: [
            { term: 'Deterministic Hash', definition: 'Pure hash function producing identical outputs for identical keys across every server and restart.' },
            { term: 'Topology Rebalance', definition: 'Re-sorting VNode ring positions when servers join or fail.' }
          ],
          code: `function hash32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function createRing(nodes, vnodes = 5) {
  const ring = [];
  for (const n of nodes) for (let i = 0; i < vnodes; i++) ring.push({ pos: hash32(\`\${n}#\${i}\`), node: n });
  ring.sort((a, b) => a.pos - b.pos);
  return key => {
    const h = hash32(key);
    return (ring.find(x => x.pos >= h) || ring[0]).node;
  };
}
const getNode = createRing(['s1', 's2', 's3'], 10);
console.log(getNode('user_101'), getNode('user_102'));`,
          expectedOutput: `s3 s3`,
          lineByLine: [
            { line: 'h = Math.imul(h, 16777619);', explanation: 'FNV-1a 32-bit hash mixes strings evenly across `[0..2^32-1]` consistently on every node.' }
          ],
          exercise: {
            title: 'Measure Consistent Ring Churn on Node Join',
            question: 'Using `createRing`, compute how many keys out of `key_0..key_99` change target when adding `s4` to `["s1","s2","s3"]` (`vnodes=20`), returning `moved < 45` (`true`).',
            requirements: ['Quantify low key migration upon adding a 4th node'],
            starterCode: `function hash32(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
function verifyLowChurn() {
  // Compare 3-node vs 4-node ring across key_0..key_99, return true if moved < 45
}
console.log(verifyLowChurn());`,
            hint: 'Compare `r3("key_" + i) !== r4("key_" + i)` — ideally ~25% move, strictly `< 45`.',
            testCases: [
              { input: '', expectedOutput: 'true' }
            ],
            solutionCode: `function hash32(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
function makeRing(nodes, vnodes = 50) {
  const ring = [];
  for (const n of nodes) for (let i = 0; i < vnodes; i++) ring.push({ pos: hash32(\`\${n}#\${i}\`), node: n });
  ring.sort((a, b) => a.pos - b.pos);
  return k => { const h = hash32(k); return (ring.find(x => x.pos >= h) || ring[0]).node; };
}
function verifyLowChurn() {
  const r3 = makeRing(['s1', 's2', 's3']), r4 = makeRing(['s1', 's2', 's3', 's4']);
  let moved = 0;
  for (let i = 0; i < 100; i++) if (r3('key_' + i) !== r4('key_' + i)) moved++;
  return moved < 45;
}
console.log(verifyLowChurn());`,
            solutionExplanation: 'Proves adding a 4th host leaves ~75% of cache/shard placements completely intact.'
          },
          mcqs: [
            { q: 'Why use a deterministic 32/64-bit hash (`FNV-1a`/`Murmur`/`xxHash`) across every stateless API node?', opts: ['Pretty numbers', 'Ensures every gateway routes key `"user_42"` identically to the same target shard without central lookup', 'Encrypts JSON', 'Replaces TLS'], ans: 1, exp: 'Inconsistent per-process hashing scatters reads onto wrong shards.' },
            { q: 'Adding 1 new cache node onto an existing 9-node Consistent Hash Ring ideally disturbs roughly:', opts: ['90% of keys', '~10% (`1/10`) of keys', '100% of keys', '50% of keys'], ans: 1, exp: 'Only the newly covered ring arcs relocate.' },
            { q: 'Why wrap lookup past the highest ring token (`ring.find(...) || ring[0]`)?', opts: ['Skips index 0', 'Completes the circular ring modulo topology smoothly', 'Avoids loops', 'Forces failure'], ans: 1, exp: 'Hashes exceeding the max VNode wrap clockwise past `0` to `ring[0]`.' },
            { q: 'What happens if `vnodes = 1` instead of `vnodes = 100` in a 3-node cluster?', opts: ['Zero variance', 'Random hash luck can stick one server with 70% of the ring and another with 5%', 'Breaks FNV', 'Double speed'], ans: 1, exp: 'High VNode counts tighten standard deviation evenly.' },
            { q: 'Ideal upgrade to replace linear `ring.find()` inside high-QPS routers with 1,000+ VNodes:', opts: ['Bubble sort', 'Binary search `O(log V)` over the sorted token array', 'Recursion depth 1000', 'SQL join'], ans: 1, exp: 'Binary search finishes in ~10 comparisons.' }
          ]
        },
        {
          id: 'sd-interview-framework',
          title: 'System Design Interview Framework & Deep-Dive Tactics',
          chapterTitle: 'The 4-Step System Design Blueprint',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Step 1: Clarify & Bound Scope', 'Step 2: High-Level Architecture', 'Step 3: Bottleneck Deep Dives', 'Step 4: Observability & Failure Modes'],
          shortSummary: 'Lead senior System Design interviews methodically: clarify scope and QPS constraints first, propose a clean baseline diagram, then dive deep into bottlenecks and failure modes.',
          whyImportant: 'Jumping straight into drawing 12 boxes with Kafka and Cassandra before asking "How many users and what consistency does this need?" fails senior interviews immediately.',
          realWorldUse: 'Running structured 45-minute architecture design reviews at work or technical interviews.',
          explanation: [
            'Follow the disciplined **4-Step System Design Arc**: (1) Clarify functional & non-functional requirements (`DAU, QPS, Read:Write ratio, CP vs AP SLA`); (2) Establish clean baseline APIs, DB schema, and end-to-end architecture; (3) Deep-dive the toughest 2–3 scaling bottlenecks (sharding, fan-out, idempotency, caching); (4) Close with failure modes, monitoring, and capacity wrap-up.',
            'Drive the conversation proactively: explain *why* you rejected an alternative (`"Skipping microservices here — modular monolith with Redis cache cleanly handles 1,000 QPS"`).'
          ],
          howItWorks: 'Budget ~5 mins clarifying scope/math, ~15 mins APIs + core flow diagram, ~20 mins bottleneck deep dives, and ~5 mins resilience + wrap-up.',
          syntax: '45m Arc: 5m Scope & Math -> 15m Baseline Flow -> 20m Deep Dives -> 5m Resilience & Ops',
          keyRules: [
            'Never drop buzzwords (`Kafka`, `Kubernetes`, `DynamoDB`) without tying them directly to an estimated bottleneck.',
            'Explicitly name data schemas, primary keys, indexes, and failure-handling semantics.',
            'Address single points of failure (`SPOF`) and cascading outage recovery proactively.'
          ],
          commonMistakes: [
            'Jumping to draw boxes silently for 20 minutes without validating core constraints or read/write volumes with the interviewer.'
          ],
          terminology: [
            { term: 'Functional vs Non-Functional Requirements', definition: 'What the user clicks/does vs scale, latency p99, availability, and consistency SLAs.' },
            { term: 'Single Point of Failure (SPOF)', definition: 'Unreplicated node whose crash knocks out the entire platform cleanly.' }
          ],
          code: `function budgetInterviewMinutes(total = 45) {
  return { clarifyMath: 5, baselineFlow: 15, deepDives: 20, resilienceWrap: total - 40 };
}
console.log(JSON.stringify(budgetInterviewMinutes(45)));`,
          expectedOutput: `{"clarifyMath":5,"baselineFlow":15,"deepDives":20,"resilienceWrap":5}`,
          lineByLine: [
            { line: '{ clarifyMath: 5, baselineFlow: 15, deepDives: 20, resilienceWrap: 5 }', explanation: 'Prevents rushing past bottlenecks or running out of time before discussing failure handling.' }
          ],
          exercise: {
            title: 'Identify SPOF Gaps in Proposal',
            question: 'Return array of single-instance components (`replicas < 2`) representing Single Points of Failure in an architecture manifest.',
            requirements: ['Flag unreplicated tiers cleanly during design wrap-up'],
            starterCode: `function findSpofs(tiers) {
  // Return comma-joined tier names with replicas < 2
}
console.log(findSpofs([{ name: 'LB', replicas: 2 }, { name: 'PrimaryDB', replicas: 1 }, { name: 'Redis', replicas: 1 }]));`,
            hint: 'Filter `t.replicas < 2` and map `.name`.',
            testCases: [
              { input: '', expectedOutput: 'PrimaryDB,Redis' }
            ],
            solutionCode: `function findSpofs(tiers) {
  return tiers.filter(t => t.replicas < 2).map(t => t.name).join(',');
}
console.log(findSpofs([{ name: 'LB', replicas: 2 }, { name: 'PrimaryDB', replicas: 1 }, { name: 'Redis', replicas: 1 }]));`,
            solutionExplanation: 'Auditing SPOFs across LB, API, Cache, and DB layers closes System Design reviews cleanly.'
          },
          mcqs: [
            { q: 'What MUST come in the first 5 minutes of any System Design interview before drawing architecture boxes?', opts: ['Pick Kubernetes YAML', 'Clarify core scope, DAU/QPS estimates, latency/consistency SLAs, and constraints', 'Write CSS', 'Configure DNS'], ans: 1, exp: 'Requirements determine whether you need 1 Postgres box or 20 geo-sharded clusters.' },
            { q: 'What demonstrates mature engineering judgment vs buzzword-dropping in design reviews?', opts: ['Adding Kafka everywhere', 'Articulating tradeoffs honestly ("1 Redis + Postgres read replica suffices up to 10k QPS; here is when we shard")', 'Skipping schemas', 'Avoiding numbers'], ans: 1, exp: 'Right-sizing complexity with explicit scaling triggers impresses interviewers.' },
            { q: 'Why explicitly discuss database schemas and access queries alongside boxes?', opts: ['No reason', 'Query patterns directly govern shard keys, B-Tree vs LSM suitability, and join bottlenecks', 'Replaces tests', 'Reduces CSS'], ans: 1, exp: 'Data modeling exposes concrete query hot spots immediately.' },
            { q: 'Which tier in `[2x ALB -> 4x Stateless API -> 1x Postgres Primary]` remains a dangerous SPOF?', opts: ['ALB', 'Stateless API', 'Single unreplicated `Postgres Primary` with no synchronous standby failover', 'Browser'], ans: 2, exp: 'Add multi-AZ automated failover standbys cleanly.' },
            { q: 'Strong way to finish the final 5 minutes of a System Design discussion:', opts: ['Stop abruptly', 'Audit SPOFs, graceful degradation under overload, metrics/SLOs, and alerting wrap-up', 'Rewrite JS syntax', 'Delete queues'], ans: 1, exp: 'Operational maturity completes end-to-end production architecture.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'system-design-proj-1',
      title: 'Distributed Rate Limiter & Back-of-Envelope Planner',
      difficulty: 'Intermediate',
      overview: 'Combine capacity estimation (`avg/peak QPS`, 5-year replicated storage) with a working multi-tenant Token Bucket API gateway rate limiter.',
      objectives: ['Estimate daily/peak request scale cleanly', 'Isolate noisy tenants with lazy Token Bucket rate limits'],
      requiredConcepts: ['Capacity Estimation', 'Token Bucket Limiting', 'Noisy Neighbor Isolation'],
      steps: [
        'Calculate peak QPS and multi-year replicated storage footprint cleanly.',
        'Isolate per-tenant token buckets with lazy timestamp refill.',
        'Emit HTTP 429 + `Retry-After` guidance when bursts saturate.'
      ],
      sourceCode: `function sizeAndLimit(dau, reqsDay, requests) {
  const peakQps = Math.round((dau * reqsDay) / 86400) * 3;
  const bucket = { tokens: 2, last: 0 }, rate = 1, burst = 2;
  const statuses = requests.map(t => {
    bucket.tokens = Math.min(burst, bucket.tokens + (t - bucket.last) * rate);
    bucket.last = t;
    if (bucket.tokens >= 1) { bucket.tokens--; return 200; }
    return 429;
  });
  return \`PeakQPS:\${peakQps}|Statuses:\${statuses.join(',')}\`;
}
console.log(sizeAndLimit(1_000_000, 10, [0, 0, 0, 1]));`,
      expectedResult: `PeakQPS:348|Statuses:200,200,429,200`,
      explanation: 'Pairs accurate scale planning with clean token-bucket overload protection.',
      extensions: ['Back state inside atomic Redis Lua script', 'Compute `Retry-After` header dynamically'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'sd-proj-consistent-ring',
      title: 'Virtual-Node Consistent Hash Cache Router',
      difficulty: 'Intermediate',
      overview: 'Implement an elastic Consistent Hash Ring with configurable Virtual Nodes and measure key rebalancing churn cleanly during node scaling.',
      objectives: ['Implement cross-node FNV-1a hashing', 'Build a Virtual-Node sorted token ring'],
      requiredConcepts: ['Consistent Hashing', 'FNV-1a Deterministic Hash', 'Virtual Nodes'],
      steps: [
        'Build an FNV-1a 32-bit cross-node deterministic string hasher.',
        'Populate sorted ring tokens for each physical host * VNodes.',
        'Measure rebalancing churn across 3 -> 4 nodes cleanly.'
      ],
      sourceCode: `function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
function buildRouter(nodes, vnodes = 15) {
  const ring = [];
  for (const n of nodes) for (let i = 0; i < vnodes; i++) ring.push({ pos: fnv(\`\${n}:\${i}\`), node: n });
  ring.sort((a, b) => a.pos - b.pos);
  return k => (ring.find(e => e.pos >= fnv(k)) || ring[0]).node;
}
const r3 = buildRouter(['cacheA', 'cacheB', 'cacheC']);
const r4 = buildRouter(['cacheA', 'cacheB', 'cacheC', 'cacheD']);
console.log('movedPct<45:', (() => { let m = 0; for (let i = 0; i < 100; i++) if (r3('u' + i) !== r4('u' + i)) m++; return m < 45; })());`,
      expectedResult: `movedPct<45: true`,
      explanation: 'Demonstrates stable cache ownership across node additions without global cache flushes.',
      extensions: ['Upgrade `ring.find` to binary search `O(log V)`', 'Weight VNode counts by RAM capacity'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'sd-proj-outbox-saga',
      title: 'Outbox Dispatcher & Circuit-Breaker Saga Orchestrator',
      difficulty: 'Advanced',
      overview: 'Simulate atomic Transactional Outbox event queuing, idempotent deduplication, Circuit Breaker tripping, and reverse Saga compensation.',
      objectives: ['Deduplicate at-least-once broker deliveries', 'Trigger reverse compensating rollbacks cleanly on Saga failures'],
      requiredConcepts: ['Transactional Outbox', 'Idempotency Keys', 'Saga Rollback', 'Circuit Breaker'],
      steps: [
        'Record domain mutations + outbox events atomically and drain safely once.',
        'Deduplicate at-least-once deliveries using processed idempotency keys.',
        'Execute reverse compensating rollbacks whenever a downstream Saga step fails.'
      ],
      sourceCode: `function orchestrateOrder(steps, duplicateKeys) {
  const seen = new Set(duplicateKeys), committed = [];
  for (const s of steps) {
    if (seen.has(s.key)) continue;
    if (!s.ok) return \`COMPENSATE:\${[...committed].reverse().join('->')}\`;
    seen.add(s.key);
    committed.push(s.undo);
  }
  return 'ORDER_COMPLETE';
}
console.log(orchestrateOrder([
  { key: 'k1', ok: true, undo: 'releaseStock' },
  { key: 'k2', ok: true, undo: 'refundCard' },
  { key: 'k3', ok: false, undo: 'cancelShip' }
], []));`,
      expectedResult: `COMPENSATE:refundCard->releaseStock`,
      explanation: 'Unifies Saga rollback and idempotent step tracking cleanly across distributed workflows.',
      extensions: ['Route poison events into Dead-Letter Queue (DLQ)', 'Expose Half-Open Circuit Breaker probes'],
      languageLabel: 'JavaScript'
    }
  ]
};
