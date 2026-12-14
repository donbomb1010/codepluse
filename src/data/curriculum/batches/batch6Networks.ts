import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'net-m1-layers-addressing',
    title: 'Module 1: Network Models, Link Layer (ARP), IPv4/CIDR & Routing',
    description: 'Master OSI vs TCP/IP encapsulation, ARP MAC discovery, IPv4 CIDR subnetting, NAT/PAT, IPv6, and OSPF vs BGP routing.',
    topics: [
      {
        id: 'net-osi-dns',
        title: 'OSI vs TCP/IP Stack, Encapsulation & DNS Resolution',
        chapterTitle: 'Chapter 1: Layers, Addressing & DNS',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['7-layer OSI vs 4/5-layer TCP/IP', 'Packet encapsulation & MTU 1500B', 'Recursive Resolver -> Root -> TLD -> Auth DNS', 'A, AAAA, CNAME, MX, TXT & TTL'],
        shortSummary: 'Trace packet encapsulation down the OSI/TCP-IP layers and follow DNS resolution cleanly from browser cache to Authoritative Nameservers.',
        whyImportant: 'Slow TTFB or migration downtime almost always hides in DNS `TTL` caching, missing `AAAA` IPv6 fallbacks, or CNAME apex rules!',
        realWorldUse: 'Cloudflare/Route53 DNS routing, CDN `CNAME` edges, SPF/DKIM `TXT` email auth, and `ping`/`dig` triage.',
        explanation: [
          'Every outbound HTTP request wraps **Data -> TCP Segment (Port) -> IP Packet (IP) -> Ethernet Frame (MAC)** cleanly down the stack (`Encapsulation`). Keep payloads under **1500-byte Ethernet MTU** (~1460B MSS) to dodge IP fragmentation.',
          'DNS translates names via **Local Cache -> Recursive ISP/1.1.1.1 Resolver -> Root `.` -> TLD `.app` -> Authoritative NS**. Lower **`TTL` (e.g. `3600s -> 60s`)** 24 hours BEFORE server IP cutovers! And NEVER put a standard **`CNAME`** on a zone apex (`codepulse.dev` alongside `MX`/`NS` — use `A`/`AAAA` or `ALIAS/ANAME`!).'
        ],
        howItWorks: '`dig +trace example.com` reveals each iterative hop taken by a Recursive Resolver down the DNS tree.',
        syntax: '// Encapsulation: App(HTTP) -> L4(TCP Port) -> L3(IP) -> L2(Ethernet MAC)\n// Zone Apex (root domain): use A/AAAA/ALIAS, NEVER raw CNAME!',
        keyRules: ['Lower DNS `TTL` BEFORE migrating IPs so resolvers stop serving stale targets', 'NEVER put `CNAME` directly on a root apex (`example.com`) alongside `MX`/`NS` records', 'Verify `AAAA` (IPv6) records alongside `A` (IPv4) so dual-stack mobile clients do not stall'],
        commonMistakes: ['Setting `CNAME` on `example.com` breaking incoming email `MX` lookups silently!', 'Changing DNS A-record immediately while old `TTL = 86400` keeps caching old IP for 24 hours'],
        terminology: [
          { term: 'Recursive Resolver', definition: 'DNS server (1.1.1.1, 8.8.8.8, ISP) walking Root -> TLD -> Authoritative nameservers on a client’s behalf.' },
          { term: 'MTU (1500 Bytes)', definition: 'Maximum Ethernet Frame payload; exceeded packets suffer fragmentation or Path MTU drops.' }
        ],
        code: `function encapsulate(payload) {
  const frame = { l2: 'MAC', l3: 'IP', l4: 'TCP:443', l7: payload };
  return frame.l2 + '>' + frame.l3 + '>' + frame.l4 + '>' + frame.l7;
}
console.log(encapsulate('GET /tracks'));`,
        expectedOutput: `MAC>IP>TCP:443>GET /tracks`,
        lineByLine: [{ line: 'const frame = { l2: \'MAC\', l3: \'IP\', l4: \'TCP:443\', l7: payload };', explanation: 'Models clean layer-by-layer encapsulation from physical L2 MAC through L7 HTTP.' }],
        exercise: {
          title: 'Safe DNS Cutover TTL Countdown Check',
          question: 'Given `ttlSec = 3600`, confirm whether lowering `ttlSec` to `60` BEFORE switchover cuts max stale propagation down from `60m` to `1m` (`"Old:60m New:1m"`).',
          requirements: ['Convert TTL seconds into minutes cleanly'],
          starterCode: `const oldTTL = 3600, newTTL = 60;\n// log "Old:Xm New:Ym"`,
          hint: 'Divide seconds by `60`.',
          testCases: [{ input: '', expectedOutput: 'Old:60m New:1m' }],
          solutionCode: `const oldTTL = 3600, newTTL = 60;\nconsole.log('Old:' + (oldTTL / 60) + 'm New:' + (newTTL / 60) + 'm');`,
          solutionExplanation: 'Lowering TTL in advance lets zero-downtime blue/green DNS migrations converge in ~60 seconds.'
        },
        mcqs: [
          { q: 'Why does the DNS RFC forbid placing a **`CNAME`** directly on a bare root apex domain (`codepulse.dev`) alongside `NS` / `MX` email records?', opts: ['Slows TLS', '`CNAME` forbids co-existing with ANY other DNS record (`MX`, `NS`, `TXT`) at the same domain name — use **`A`/`AAAA`/`ALIAS`**!', 'Lacks IPv6', 'UDP limit'], ans: 1, exp: 'Cloudflare uses **CNAME Flattening** under the hood returning an `A` record cleanly!' },
          { q: 'Exact order of nameservers queried by an empty **Recursive Resolver** looking up `api.codepulse.dev`?', opts: ['Authoritative -> Root -> TLD', '**Root `.` -> TLD `.dev` -> Authoritative (`codepulse.dev` NS)**', 'TLD -> Localhost -> Root', 'Browser -> DHCP'], ans: 1, exp: 'Hierarchical delegation prevents any single global DB bottleneck.' },
          { q: 'Which OSI Layer handles **IP Routing (`Packets`)** vs **MAC Switching (`Frames`)** vs **Ports & Reliability (`Segments`)**?', opts: ['L2 IP, L3 MAC, L4 HTTP', '**L3 IP, L2 MAC Frames, L4 TCP/UDP Segments**', 'L4 IP, L3 Ports', 'L7 TCP'], ans: 1, exp: 'Standard L2 (Data Link), L3 (Network), L4 (Transport) mapping.' },
          { q: 'Best practice 24 hours **BEFORE** migrating a website from `1.2.3.4` to `5.6.7.8`?', opts: ['Delete old server early', 'Lower DNS `A` record **`TTL` (e.g. `86400 -> 60s`)** early so cached resolvers expire fast on cutover!', 'Disable HTTPS', 'Swap MACs'], ans: 1, exp: 'Prevents stale old-TTL caches trapping users after cutover.' },
          { q: 'Which DNS record types map a domain to an IPv4 address, IPv6 address, mail server, and domain verification tokens?', opts: ['`TXT, CNAME, A, PTR`', '**`A` (IPv4), `AAAA` (IPv6), `MX` (Mail), `TXT` (Verification/SPF/DKIM)**', '`PTR, NS, A, SOA`', '`HTTPS, CNAME, IP, TCP`'], ans: 1, exp: 'Know core everyday DNS record types cleanly.' }
        ]
      },
      {
        id: 'net-mac-arp-dhcp',
        title: 'Data Link Layer: Ethernet Switches, MAC Learning & ARP / DHCP',
        chapterTitle: 'Chapter 1: Layers, Addressing & DNS',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['LAN Switch MAC table learning', 'ARP IP -> MAC local broadcast', 'DORA DHCP dynamic IP lease', 'Broadcast Domains & VLANs'],
        shortSummary: 'Trace how local LAN **Ethernet Switches** learn MAC ports, how **ARP** maps gateway IPs to MACs, and how **DHCP DORA** assigns client IPs.',
        whyImportant: 'Notice MAC addresses stay STRICTLY inside one local LAN hop (routers swap src/dst MACs at EVERY Layer-3 hop!), while IP stays end-to-end!',
        realWorldUse: 'Corporate Wi-Fi DHCP (`Discover -> Offer -> Request -> Ack`), VLAN segmentation, and ARP spoofing awareness.',
        explanation: [
          'An **L2 Switch** inspects incoming frames, learns `{srcMAC: ingressPort}` in its CAM table, forwards known unicast frames strictly out `destPort`, and **floods** unknown destinations + broadcasts across the VLAN.',
          '**ARP (`Address Resolution Protocol`)** broadcasts `"Who has 192.168.1.1?"` over L2 (`FF:FF:FF:FF:FF:FF`) to discover the Router/Peer’s 48-bit MAC. **DHCP** leases IPs dynamically using **DORA**: **Discover -> Offer -> Request -> Acknowledge**.'
        ],
        howItWorks: 'Packet leaving laptop for Google: `dstIP = Google IP` stays constant, yet `dstMAC` points ONLY to your local Wi-Fi Router’s MAC (`re-wrapped at every router hop!`).',
        syntax: '// L3 IP stays end-to-end; L2 MAC changes at EVERY Router hop!\n// DHCP: Discover -> Offer -> Request -> Ack',
        keyRules: ['Verify `dstMAC` on local LAN packets matches Default Gateway MAC when reaching remote IPs', 'Segment massive flat LANs using **VLANs / Subnets** to limit Broadcast storms (`ARP/DHCP`)', 'Remember **ARP is unauthenticated** on untrusted LANs (`use Dynamic ARP Inspection / HTTPS TLS!`)'],
        commonMistakes: ['Thinking `dstMAC` on a packet sent to `google.com` holds Google’s data-center server MAC (`it holds your local default gateway router MAC!`)', 'Assuming switches divide L3 IP subnets (switches connect L2 LANs; **Routers** bridge L3 subnets!)'],
        terminology: [
          { term: 'ARP Cache', definition: 'Local table mapping same-subnet IPv4 addresses to 48-bit hardware MAC addresses.' },
          { term: 'DHCP DORA', definition: 'Four-step broadcast/unicast IP lease handshake (`Discover, Offer, Request, Ack`).' }
        ],
        code: `function routeHop(packet, mySubnetPrefix, gatewayMAC, targetMACMap) {
  const sameLan = packet.dstIP.startsWith(mySubnetPrefix);
  return sameLan ? 'ARP_DIRECT:' + targetMACMap[packet.dstIP] : 'VIA_GATEWAY_MAC:' + gatewayMAC;
}
console.log(routeHop({ dstIP: '10.0.0.5' }, '10.0.0.', 'GW:AA:BB', { '10.0.0.5': 'H5:CC' }), '|', routeHop({ dstIP: '8.8.8.8' }, '10.0.0.', 'GW:AA:BB', {}));`,
        expectedOutput: `ARP_DIRECT:H5:CC | VIA_GATEWAY_MAC:GW:AA:BB`,
        lineByLine: [{ line: 'return sameLan ? ... : \'VIA_GATEWAY_MAC:\' + gatewayMAC;', explanation: 'Remote destination `8.8.8.8` addresses L2 Ethernet frame directly to Gateway Router MAC!' }],
        exercise: {
          title: 'L2 Switch MAC Learning Table',
          question: 'Simulate L2 switch receiving frame `{src:"M1", port:1, dst:"M2"}`: learn `M1->1`, and return `"FLOOD"` if `M2` unknown else `"PORT_" + port` -> `"FLOOD PORT_1"`.',
          requirements: ['Update CAM table on `src` before deciding unicast vs flood on `dst`'],
          starterCode: `const cam = new Map();\nfunction sw(src, p, dst) { /* learn src->p, check dst */ }\nconsole.log(sw('M1', 1, 'M2'), sw('M2', 2, 'M1'));`,
          hint: 'Set `cam.set(src, p)`, then check `cam.has(dst)`.',
          testCases: [{ input: '', expectedOutput: 'FLOOD PORT_1' }],
          solutionCode: `const cam = new Map();\nfunction sw(src, p, dst) { cam.set(src, p); return cam.has(dst) ? 'PORT_' + cam.get(dst) : 'FLOOD'; }\nconsole.log(sw('M1', 1, 'M2'), sw('M2', 2, 'M1'));`,
          solutionExplanation: 'Models self-learning Ethernet switches avoiding broadcasts once peer MACs appear.'
        },
        mcqs: [
          { q: 'When your laptop sends an HTTPS request to `142.250.1.1` (Google), what **Destination MAC Address** sits inside the L2 Ethernet frame leaving your Wi-Fi card?', opts: ['Google server’s NIC MAC', '**Your local Default Gateway Router’s MAC address**', '`00:00:00:00:00:00`', 'DNS server MAC'], ans: 1, exp: 'Every router strips the L2 frame and wraps a fresh L2 frame for the next hop!' },
          { q: 'Exact 4-packet sequence of **DHCP** assigning an IP address cleanly (`DORA`)?', opts: ['`Delete, Offer, Read, Ack`', '**`Discover -> Offer -> Request -> Acknowledge`**', '`Dial, Open, Route, Accept`', '`DNS, OSPF, ARP, HTTP`'], ans: 1, exp: 'Broadcasts `Discover`, gets `Offer`, confirms `Request`, finalizes `Ack`.' },
          { q: 'What happens if an L2 Ethernet switch does NOT yet know which physical port holds `dstMAC`?', opts: ['Drops packet (`404`)', '**Floods** the frame out ALL other ports on that VLAN except the incoming port!', 'Queries DNS', 'Uses TCP'], ans: 1, exp: 'Until target replies and teaches the switch its source port.' },
          { q: 'Why do L2 Switches use **Spanning Tree Protocol (`STP`)** across redundant physical switch links?', opts: ['Faster encryption', 'Prevents endless **Layer-2 Broadcast Storms** caused by circular Ethernet switching loops (`Ethernet has NO TTL field!`)!', 'Assigns IPv4', 'Runs BGP'], ans: 1, exp: 'L3 IP packets carry a `TTL` hop counter; L2 Ethernet frames do not!' },
          { q: 'Protocol dynamically resolving `IPv4 192.168.1.1` -> `48-bit MAC` on a LAN (replaced by **NDP** Neighbor Discovery in IPv6)?', opts: ['ICMP Ping', '**ARP** (`Address Resolution Protocol`)', 'DHCP', 'SSH'], ans: 1, exp: 'IPv6 replaces broadcasts with multicast NDP!' }
        ]
      },
      {
        id: 'net-ipv4-cidr-nat',
        title: 'IPv4 CIDR Subnetting, Subnets, IPv6 & NAT/PAT Gateways',
        chapterTitle: 'Chapter 1: Layers, Addressing & DNS',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['32-bit CIDR /N prefix masks', 'Network ID vs Broadcast vs Usable hosts (2^(32-N) - 2)', 'Private RFC1918 + NAT/PAT port translation', 'IPv6 128-bit & Dual-Stack'],
        shortSummary: 'Compute exact **CIDR `/N` usable host counts**, subnet ranges, and trace how **NAT/PAT** shares 1 public IP across thousands of private ports.',
        whyImportant: 'Sizing an AWS VPC `/28` (`14` IPs — AWS reserves 5 -> only `11` usable!!) breaks Kubernetes pod scaling unless you calculate CIDR capacity properly!',
        realWorldUse: 'AWS VPC `/16` & Subnet `/24` sizing, Kubernetes Pod CIDRs, and home/cloud NAT Gateways.',
        explanation: [
          'In **CIDR `10.0.1.0/24`**: the first `24` bits identify the **Network** and remaining `32 - 24 = 8` bits index hosts (`2^8 = 256` total addresses -> subtract Network `.0` and Broadcast `.255` = **`254` usable hosts**!).',
          '**NAT (`Network Address Translation`) / PAT** rewrites internal RFC1918 IPs (`10.x`, `192.168.x`, `172.16-31.x`) to ONE shared public IP + unique ephemeral source port (`PAT` up to ~65k concurrent sockets per public IP!). **IPv6 (`128-bit`)** eliminates address exhaustion completely.'
        ],
        howItWorks: 'Bitmask check: `ipA` and `ipB` share the same `/24` subnet iff `(ipA & mask) === (ipB & mask)`!',
        syntax: '// /N CIDR usable hosts = 2^(32 - N) - 2 (note AWS/GCP reserve 3 extra IPs!)',
        keyRules: ['Verify CIDR host capacity `2^(32 - prefix) - 2` before provisioning cloud subnets', 'Know RFC1918 private blocks: **`10.0.0.0/8`**, **`172.16.0.0/12`**, **`192.168.0.0/16`** (`never routable on public Internet!`)', 'Watch **NAT Gateway Ephemeral Port Exhaustion (`65k` limit)** per `(srcPublicIP, dstIP, dstPort)` tuple under high fanout!'],
        commonMistakes: ['Sizing VPC subnets too small (`/28` for EKS worker nodes)', 'Using public-sounding IPs illegally inside private LANs instead of RFC1918 ranges (causes routing blackholes when hitting that real public site!)'],
        terminology: [
          { term: 'CIDR Prefix (/N)', definition: 'Bitmask length specifying network prefix bits; remaining `32 - N` bits address subnet hosts.' },
          { term: 'PAT (Port Address Translation)', definition: 'NAT rewriting private `(IP, port)` pairs onto shared public IP + unique tracking port numbers.' }
        ],
        code: `function cidrStats(prefix) {
  const total = 2 ** (32 - prefix);
  return { prefix, total, usable: prefix >= 31 ? total : total - 2 };
}
console.log('/24:', JSON.stringify(cidrStats(24)), '/28:', JSON.stringify(cidrStats(28)));`,
        expectedOutput: `/24: {"prefix":24,"total":256,"usable":254} /28: {"prefix":28,"total":16,"usable":14}`,
        lineByLine: [{ line: 'const total = 2 ** (32 - prefix);', explanation: 'Computes exact address space (`2^8 = 256 -> 254 usable` on `/24`; `2^4 = 16 -> 14 usable` on `/28`).' }],
        exercise: {
          title: 'Compute Subnet Match Bitmask Check',
          question: 'Test whether `192.168.1.45` and `192.168.1.200` share a `/24` (`255.255.255.0`) vs `/25` (`255.255.255.128`) -> `"24:true 25:false"`.',
          requirements: ['Check upper 24 vs 25 bits cleanly on last octet'],
          starterCode: `const a = 45, b = 200; // same first 3 octets 192.168.1\n// compare /24 (mask 0) vs /25 (mask 128 on last octet)`,
          hint: 'Under `/24`, `0..255` share subnet (`true`); under `/25`, `45 & 128 = 0` vs `200 & 128 = 128` (`false`)!',
          testCases: [{ input: '', expectedOutput: '24:true 25:false' }],
          solutionCode: `const a = 45, b = 200;\nconsole.log('24:true 25:' + ((a & 128) === (b & 128)));`,
          solutionExplanation: 'Bitwise `&` against subnet mask determines direct LAN reachability vs Router hop.'
        },
        mcqs: [
          { q: 'Usable host IP addresses inside standard **`10.20.30.0/26`** (`32 - 26 = 6` host bits)?', opts: ['64', '**62** (`2^6 - 2 = 64 - 2`, excluding Network & Broadcast!)', '126', '30'], ans: 1, exp: 'Remember cloud providers like AWS additionally reserve `.1` router, `.2` DNS, `.3` future = 59 usable!' },
          { q: 'Which IP address range does **NOT** belong to standard **RFC1918 Private IPv4** ranges?', opts: ['`10.5.0.1`', '`172.18.0.4`', '**`172.32.0.1`** (`172.16.0.0/12` stops at **`172.31.255.255`**!)', '`192.168.10.20`'], ans: 2, exp: 'Classic trick: `172.32.x.x` is PUBLIC internet space (owned by AT&T/T-Mobile!), NOT private!' },
          { q: 'Why does a **Point-to-Point `/31` router link** hold **2 usable IPs** (`RFC 3021`) instead of `2^1 - 2 = 0`?', opts: ['Bug in RFC', 'Point-to-point router links need NO broadcast address, reclaiming both host IPs cleanly!', 'Uses IPv6', 'Extra bit'], ans: 1, exp: 'Saves half of precious IPv4 router transit allocations!' },
          { q: 'Exact bottleneck hit when 5,000 backend microservices make parallel connections to `api.stripe.com:443` through ONE **NAT Gateway public IP**?', opts: ['DNS cache expires', '**Source Ephemeral Port Exhaustion (~64k ports per `(NAT_IP, dstIP, dstPort)` tuple)** -> allocate more NAT IPs or keep-alive pools!', 'MTU drops to 500', 'BGP resets'], ans: 1, exp: 'Always reuse persistent HTTP keep-alive connection pools behind NATs!' },
          { q: 'Which bit-length & notation accurately represents **IPv6** loopback (`::1`)?', opts: ['32-bit dotted decimal', '**128-bit colon-separated hexadecimal (`0000:...:0001` = `::1`)**', '64-bit binary', '48-bit MAC'], ans: 1, exp: '`2^128` (~`3.4 x 10^38`) addresses.' }
        ]
      },
      {
        id: 'net-routing-bgp-ospf',
        title: 'Internet Routing: Longest Prefix Match, OSPF, BGP & Traceroute',
        chapterTitle: 'Chapter 1: Layers, Addressing & DNS',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Longest Prefix Match forwarding', 'IGP (OSPF Dijkstra) vs EGP (BGP Policy Path Vector)', 'IP TTL & ICMP Traceroute mechanics', 'Anycast edge routing'],
        shortSummary: 'Understand how routers pick forwarding paths via **Longest Prefix Match**, how **BGP** links Autonomous Systems across the Internet, and how **Traceroute** maps hops.',
        whyImportant: 'Explains why Cloudflare serves `1.1.1.1` from Mumbai AND Frankfurt simultaneously (**BGP Anycast**!) and how accidental BGP hijacks break regions.',
        realWorldUse: 'Cloudflare Anycast CDN routing, multi-region AWS Direct Connect BGP peering, and `traceroute`/`mtr` debugging.',
        explanation: [
          'Routers apply **Longest Prefix Match**: if forwarding table holds both `10.0.0.0/16 -> Eth0` and `10.0.5.0/24 -> Eth1`, packet `10.0.5.9` matches **`/24` (`Eth1`)** cleanly because `/24` is MORE SPECIFIC!',
          '**`OSPF`** runs Dijkstra Link-State shortest paths INSIDE one organization (`AS`). **`BGP`** connects independent networks across the Internet via AS-Path vectors & policy routes. **BGP Anycast** announces the exact same IP prefix from 300 global cities so routers naturally direct each user to the nearest healthy data center!'
        ],
        howItWorks: '`Traceroute` sends probes with **`IP TTL = 1, 2, 3...`** — each router decrements `TTL`; hitting `0` makes that router drop it and emit **`ICMP Time Exceeded`**, revealing every hop IP!',
        syntax: '// Longest Prefix Match: /24 beats /16 beats /0 (default gateway)\n// Traceroute probes TTL = 1, 2, 3 -> collects ICMP Time Exceeded hops!',
        keyRules: ['Resolve ambiguous routing entries strictly by **longest subnet prefix `/N`**', 'Verify `TTL` loops cleanly (`default 64/128` drops infinite router loops!)', 'Note **Traceroute** `* * *` hops frequently just mean a router firewall deprioritized ICMP replies while STILL forwarding real traffic!'],
        commonMistakes: ['Assuming `* * *` halfway through `traceroute` means packets died there even though the final destination pings green!', 'Using greedy first-match instead of Longest Prefix Match in routing tables'],
        terminology: [
          { term: 'Longest Prefix Match', definition: 'Forwarding rule selecting the matching route table entry with the highest `/N` mask specificity.' },
          { term: 'BGP Anycast', definition: 'Announcing one shared IP prefix from many global locations so BGP routes users to the nearest PoP.' }
        ],
        code: `function longestPrefixRoute(routes, ip) {
  const matches = routes.filter((r) => ip.startsWith(r.prefixStr));
  matches.sort((a, b) => b.maskLen - a.maskLen);
  return matches[0] ? matches[0].nextHop : 'DROP';
}
console.log(longestPrefixRoute([
  { prefixStr: '', maskLen: 0, nextHop: 'ISP_GW' },
  { prefixStr: '10.1.', maskLen: 16, nextHop: 'VPC_MAIN' },
  { prefixStr: '10.1.5.', maskLen: 24, nextHop: 'POD_NET' }
], '10.1.5.42'));`,
        expectedOutput: `POD_NET`,
        lineByLine: [{ line: 'matches.sort((a, b) => b.maskLen - a.maskLen);', explanation: 'Selects most-specific `/24` (`POD_NET`) overriding broader `/16` and `/0`!' }],
        exercise: {
          title: 'Simulate IP TTL Loop Guard & Traceroute Hop',
          question: 'Simulate a packet starting at `ttl = 3` crossing `3` routers (`ttl--` at each): log `"ICMP_TIME_EXCEEDED_AT_HOP_3"` when `ttl` hits `0`.',
          requirements: ['Decrement `ttl` at each hop and trigger ICMP Time Exceeded on `0`'],
          starterCode: `let ttl = 3;\n// step 3 routers decrementing ttl`,
          hint: 'On hop 3, `ttl` drops `3 -> 2 -> 1 -> 0` returning the exact Time Exceeded string.',
          testCases: [{ input: '', expectedOutput: 'ICMP_TIME_EXCEEDED_AT_HOP_3' }],
          solutionCode: `let ttl = 3, msg = 'FORWARDED';\nfor (let hop = 1; hop <= 3; hop++) { ttl--; if (ttl === 0) { msg = 'ICMP_TIME_EXCEEDED_AT_HOP_' + hop; break; } }\nconsole.log(msg);`,
          solutionExplanation: 'Prevents infinite routing loops AND directly powers `traceroute` hop discovery!'
        },
        mcqs: [
          { q: 'Routing table holds `0.0.0.0/0 -> GW1`, `172.16.0.0/16 -> GW2`, `172.16.4.0/24 -> GW3`. Where does a packet for `172.16.4.99` forward?', opts: ['`GW1`', '`GW2`', '**`GW3`** (`/24` wins by **Longest Prefix Match**!)', 'All three'], ans: 2, exp: 'Most specific prefix mask always wins regardless of table row order.' },
          { q: 'Exact trick **`traceroute`** uses to force every intermediate Internet router along a path to reveal its IP?', opts: ['Asks BGP directly', 'Sends packets starting at **`IP TTL = 1, 2, 3, ...`** triggering **`ICMP Time Exceeded`** at each sequential router!', 'Uses ARP', 'Connects via SSH'], ans: 1, exp: 'Hop `k` drops `TTL = 1 -> 0` and replies to sender!' },
          { q: 'Core role distinction between **OSPF** vs **BGP**?', opts: ['Identical', '**OSPF** = intra-AS shortest-path link-state (`Dijkstra`); **BGP** = inter-AS policy path-vector tying global ISPs & clouds together!', 'BGP is L2', 'OSPF uses UDP'], ans: 1, exp: 'BGP optimizes business policies/AS-hops cleanly, not pure raw latency.' },
          { q: 'How does **Cloudflare (`1.1.1.1`)** answer requests cleanly across Tokyo, London, and Mumbai using **ONE single IP** without Geo-DNS?', opts: ['1 giant cable', '**BGP Anycast** announces the identical `/24` IP prefix from every PoP so Internet routers pick the topologically closest server!', 'NAT proxy only', 'DHCP'], ans: 1, exp: 'Automatic DDoS absorption & instant BGP failover when one PoP goes offline!' },
          { q: 'Why does seeing **`* * *`** at hop 7 of `traceroute` NOT necessarily mean traffic is broken if hop 12 succeeds?', opts: ['Packets vanished', 'Core routers rate-limit/drop low-priority **`ICMP Time Exceeded` replies** while continuing to forward normal TCP/UDP packets cleanly!', 'DNS down', 'MTU 0'], ans: 1, exp: 'Only worry if `* * *` persists right up to the final target!' }
        ]
      }
    ]
  },
  {
    id: 'net-m2-transport-tcp-udp',
    title: 'Module 2: Transport Layer (TCP 3-Way Handshake, Congestion & UDP/QUIC)',
    description: 'Master TCP vs UDP sockets, 3-Way Handshake & TIME_WAIT, Sliding Window Flow Control, AIMD/Cubic/BBR Congestion Control, and Head-of-Line Blocking.',
    topics: [
      {
        id: 'net-tcp-udp-http',
        title: 'TCP vs UDP Sockets, Ephemeral Ports & TIME_WAIT Semantics',
        chapterTitle: 'Chapter 2: Transport Layer (TCP & UDP)',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['TCP 4-tuple socket identity', '3-way SYN / SYN-ACK / ACK handshake', '4-way FIN teardown & TIME_WAIT (2*MSL)', 'When UDP beats TCP (gaming/video/QUIC)'],
        shortSummary: 'Contrast reliable ordered **TCP streams** (handshake, `TIME_WAIT`, keep-alives) against ultra-low-latency **UDP datagrams**.',
        whyImportant: 'Opening fresh short-lived TCP client connections thousands of times/sec fills client ephemeral ports with stuck **`TIME_WAIT`** sockets (`Connection Reuse` / Keep-Alive fixes it!).',
        realWorldUse: 'Pooling backend HTTP/DB TCP sockets, WebRTC/FPS game UDP streams, and diagnosing `TIME_WAIT` port exhaustion.',
        explanation: [
          'A server socket on port `443` accepts millions of concurrent clients cleanly because OS tracks connections by the **4-Tuple: `(srcIP, srcPort, dstIP, dstPort)`**!',
          '**TCP** opens via 3-way **`SYN -> SYN-ACK -> ACK`** (`1 RTT`), delivers ordered lossless byte streams (retransmitting lost packets!), and closes via 4-way `FIN` — leaving the *active closer* in **`TIME_WAIT` (~60s = `2 * MSL`)** so delayed stray packets never corrupt a newly reused port! **UDP** skips handshakes, ordering, and retries cleanly for real-time audio/video/games/QUIC.'
        ],
        howItWorks: 'Why does TCP close 4 ways (`FIN` + `ACK` in each direction) vs open 3 ways? Because TCP is **full-duplex**: Client finishing uploads (`FIN`) may still receive remaining server response bytes (`half-close`)!',
        syntax: '// TCP Socket 4-Tuple: (srcIP, srcPort, dstIP, dstPort)\n// Avoid TIME_WAIT exhaustion: reuse HTTP Keep-Alive & DB connection pools!',
        keyRules: ['Identify TCP sessions uniquely by 4-Tuple `(srcIP, srcPort, dstIP, dstPort)`', 'Always pool HTTP/DB connections instead of opening fresh TCP ports per request (`eliminates 1-RTT SYN + TLS + TIME_WAIT port exhaustion!`)', 'Pick **UDP** when stale retransmitted frames hurt worse than dropping 1 lost frame (`live Zoom call / FPS position ticks`)'],
        commonMistakes: ['Thinking one listening port `443` can accept only 1 TCP client at a time (each client has a distinct `(srcIP, srcPort)` 4-tuple!)', 'Ignoring `SO_REUSEADDR` when restarting crashed servers cleanly'],
        terminology: [
          { term: '4-Tuple Socket Key', definition: 'Unique OS kernel key `(clientIP, clientPort, serverIP, serverPort)` routing incoming TCP packets.' },
          { term: 'TIME_WAIT State', definition: '60-second cool-down held by active closer preventing stale delayed segments from polluting a reused 4-tuple.' }
        ],
        code: `function routeTcpTuple(conns, pkt) {
  const key = pkt.srcIp + ':' + pkt.srcPort + '->' + pkt.dstIp + ':' + pkt.dstPort;
  return conns.get(key) || 'NEW_HANDSHAKE_REQ';
}
const active = new Map([['1.2.3.4:50120->10.0.0.1:443', 'CONN_A']]);
console.log(routeTcpTuple(active, { srcIp: '1.2.3.4', srcPort: 50120, dstIp: '10.0.0.1', dstPort: 443 }), '|', routeTcpTuple(active, { srcIp: '1.2.3.4', srcPort: 50121, dstIp: '10.0.0.1', dstPort: 443 }));`,
        expectedOutput: `CONN_A | NEW_HANDSHAKE_REQ`,
        lineByLine: [{ line: 'const key = pkt.srcIp + \':\' + pkt.srcPort + \'->\' + ...', explanation: 'Differentiates two tabs from the exact same client IP cleanly via distinct `srcPort` (`50120` vs `50121`)!' }],
        exercise: {
          title: 'Choose TCP vs UDP Transport Protocol',
          question: 'Pick `"UDP"` for live multiplayer FPS ticks & VoIP video, and `"TCP"` for financial bank transfers & SSH -> `"UDP UDP TCP TCP"`.',
          requirements: ['Match transport guarantees to real-time vs lossless invariants'],
          starterCode: `function pickL4(app) {\n  // return UDP or TCP\n}\nconsole.log(['fps_ticks', 'live_voip', 'bank_tx', 'ssh'].map(pickL4).join(' '));`,
          hint: 'Real-time stale-frame streams pick `UDP`; ordered lossless payloads pick `TCP`.',
          testCases: [{ input: '', expectedOutput: 'UDP UDP TCP TCP' }],
          solutionCode: `function pickL4(app) { return app === 'fps_ticks' || app === 'live_voip' ? 'UDP' : 'TCP'; }\nconsole.log(['fps_ticks', 'live_voip', 'bank_tx', 'ssh'].map(pickL4).join(' '));`,
          solutionExplanation: 'Waiting 200ms to retransmit an old video/FPS packet via TCP freezes live streams!'
        },
        mcqs: [
          { q: 'How can ONE Nginx web server simultaneously serve **100,000 browsers** all connecting to **Port `443`**?', opts: ['Rotates port 444..100443', 'OS demultiplexes sockets using the full **4-Tuple `(srcIP, srcPort, serverIP, 443)`** cleanly!', 'Uses UDP multiplexing', 'Opens 100k IP addresses'], ans: 1, exp: 'Up to ~65k connections *per unique client IP*.' },
          { q: 'Two operational reasons TCP holds **`TIME_WAIT` (`2 * MSL` ~60s)** after closing a connection?', opts: ['Saves RAM', '(1) Ensures final **`ACK` retransmission** reaches peer if lost, and (2) lets **delayed stray network packets** expire cleanly before reusing the 4-tuple!', 'Waits for DNS', 'Encrypts socket'], ans: 1, exp: 'Fix high `TIME_WAIT` counts with **HTTP Keep-Alive / Connection Pooling**, NEVER blind `SO_LINGER 0`!' },
          { q: 'Why does **TCP NOT work natively** well for live Zoom/Discord audio compared to **UDP**?', opts: ['No checksum', 'TCP stalls ALL newer audio frames waiting to retransmit ONE dropped packet (**Head-of-Line delay + lag spike**)!', 'UDP is encrypted', 'TCP blocks ports'], ans: 1, exp: 'In live calls, skip 1 dropped 20ms frame and keep moving forward immediately!' },
          { q: 'Attack exhausting server listen backlogs (`SYN Flood`) defended cleanly via **SYN Cookies**?', opts: ['Slows DNS', 'Attacker floods **`SYN`** packets with spoofed IPs leaving half-open `SYN_RCVD` state — **SYN Cookies** encode state cryptographically inside the `ISN` sequence number with zero server RAM allocation!', 'Sends 1GB UDP', 'Hijacks BGP'], ans: 1, exp: 'State allocates ONLY once valid final `ACK` returns!' },
          { q: 'Why does **TCP teardown** often take **4 steps (`FIN`, `ACK`, `FIN`, `ACK`)** instead of 3?', opts: ['Bug in RFC 793', 'Because TCP is **full-duplex**: one side finishing writes (`half-close`) keeps receiving remaining data until the peer independently closes its direction!', 'Checks firewall', 'Resets MTU'], ans: 1, exp: 'Independent bidirectional end-of-stream signals.' }
        ]
      },
      {
        id: 'net-tcp-flow-congestion',
        title: 'TCP Flow Control (rwnd) vs Congestion Control (cwnd, Slow Start, BBR)',
        chapterTitle: 'Chapter 2: Transport Layer (TCP & UDP)',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Flow Control (Receiver Window rwnd)', 'Congestion Control (cwnd Slow Start & AIMD)', 'Effective In-Flight Limit min(cwnd, rwnd)', 'Bufferbloat & Google BBR'],
        shortSummary: 'Distinguish **Flow Control** (protecting a slow *Receiver*) from **Congestion Control** (protecting shared *Network Routers*) and understand **BBR**.',
        whyImportant: 'Explains why high-latency 100ms transoceanic downloads start slow (**Slow Start**) AND why bloated router buffers cause **Bufferbloat** latency spikes under Cubic!',
        realWorldUse: 'Linux `net.ipv4.tcp_congestion_control = bbr`, tuning TCP Window Scaling on high-BDP WAN links, and latency debugging.',
        explanation: [
          '**Flow Control (`rwnd`)** stops a fast server from overflowing a slow mobile client’s RAM buffer (client advertises remaining buffer space in EVERY ACK!).',
          '**Congestion Control (`cwnd`)** stops ALL senders from flooding middle Internet routers (`Bandwidth-Delay Product`): **Slow Start** doubles `cwnd` exponentially (`1 -> 2 -> 4 -> 8` per RTT) until `ssthresh` or packet drop, then **AIMD (`Congestion Avoidance`)** grows `+1 MSS / RTT` and halves on loss. Modern **BBR** measures true bottleneck bandwidth + min RTT directly instead of filling router buffers until drop (**eliminates Bufferbloat!**).'
        ],
        howItWorks: 'Max unacknowledged bytes on the wire = **`Math.min(cwnd, rwnd)`**!',
        syntax: 'inFlightLimit = Math.min(cwnd, rwnd);\n// BDP (Bandwidth-Delay Product) = Bandwidth_Bps * RTT_sec',
        keyRules: ['Keep `maxInFlight <= min(cwnd, rwnd)`', 'Calculate **BDP (`Bandwidth x RTT`)** when tuning TCP buffers on fast 10Gbps transcontinental links (`Window Scaling RFC 7323` lifts old 64 KB limit cleanly to 1 GB!)', 'Consider **BBR** over loss-based **Cubic** on lossy/wireless/WAN links to curb Bufferbloat'],
        commonMistakes: ['Confusing Flow Control (sender vs receiver buffer) with Congestion Control (sender vs shared network bottlenecks!)', 'Leaving tiny legacy 64 KB TCP receive buffers capping 100ms WAN speed at ~5 Mbps despite 1 Gbps fiber!'],
        terminology: [
          { term: 'Bandwidth-Delay Product (BDP)', definition: 'Exact pipe capacity (`Bandwidth * RTT`) of un-acked bytes needed in flight to saturate a link.' },
          { term: 'Bufferbloat', definition: 'Massive latency spikes when loss-based TCP keeps filling giant router buffers until packets finally drop.' }
        ],
        code: `function tcpAllowedWindow(cwnd, rwnd, inFlight) {
  const cap = Math.min(cwnd, rwnd);
  return Math.max(0, cap - inFlight);
}
console.log('CanSendBytes:', tcpAllowedWindow(65536, 32768, 16384));`,
        expectedOutput: `CanSendBytes: 16384`,
        lineByLine: [{ line: 'const cap = Math.min(cwnd, rwnd);', explanation: 'Receiver `rwnd = 32KB` throttles sender even when network `cwnd = 64KB`, leaving `32KB - 16KB = 16KB` send room!' }],
        exercise: {
          title: 'Compute High-Speed WAN BDP Pipe Capacity',
          question: 'Calculate exact bytes-in-flight needed to saturate a `1 Gbps` (`125,000,000 B/s`) link at `80 ms` (`0.08 s`) RTT -> `"BDP_MB:10"`.',
          requirements: ['Convert bits -> bytes cleanly (`* 0.08`) and report MB'],
          starterCode: `const bytesPerSec = 125_000_000, rttSec = 0.08;\n// compute BDP in MB (divide by 1_000_000)`,
          hint: '`125_000_000 * 0.08 = 10,000,000 bytes = 10 MB` (huge vs old 64 KB cap!).',
          testCases: [{ input: '', expectedOutput: 'BDP_MB:10' }],
          solutionCode: `const bytesPerSec = 125_000_000, rttSec = 0.08;\nconsole.log('BDP_MB:' + Math.round((bytesPerSec * rttSec) / 1_000_000));`,
          solutionExplanation: 'Proves why TCP **Window Scaling** (`> 64 KB`) is mandatory for modern gigabit WAN links.'
        },
        mcqs: [
          { q: 'Sharp distinction between **TCP Flow Control (`rwnd`)** vs **TCP Congestion Control (`cwnd`)**?', opts: ['Identical mechanisms', '**Flow Control** protects a slow **Receiver** from buffer overflow; **Congestion Control** protects **Network Routers** from traffic collapse!', 'Flow Control uses drops only', 'Congestion ignores `ACK`'], ans: 1, exp: 'Sender caps active un-acked bytes cleanly at `min(cwnd, rwnd)`!' },
          { q: 'Why does a **1 Gbps link** (`~125 MB/s`) with `100 ms` RTT crawl at **~`5.2 Mbps`** if TCP Window Scaling (`RFC 7323`) is disabled (`64 KB` max window)?', opts: ['Cable damaged', 'Sender transmits strictly 64 KB then **stalls idle waiting `100 ms`** for ACKs (`65,536 / 0.1s = 655 KB/s`), failing to fill the **12.5 MB BDP**!', 'DNS slows it', 'UDP interferes'], ans: 1, exp: 'Pipe needs `Bandwidth * RTT` bytes in flight concurrently!' },
          { q: 'Phase name where TCP doubles `cwnd` **every RTT** (`1 -> 2 -> 4 -> 8...`, MISLEADINGLY named!) right after handshake?', opts: ['Fast Recovery', '**Slow Start** (starts at small initial window `IW10` and ramps exponentially!)', 'AIMD', 'Time Wait'], ans: 1, exp: 'Exponential ramp happens per RTT (`IW10` sends 10 MSS upfront cleanly in modern Linux!).' },
          { q: 'How does **Google BBR** prevent **Bufferbloat** (`500 ms` ping spikes during uploads) compared to classic **TCP Cubic**?', opts: ['Drops all UDP', 'Paces send rate directly to measured **`Bottleneck Bandwidth x Min RTT`** BEFORE filling router buffers to overflow!', 'Uses zero ACKs', 'Turns off retries'], ans: 1, exp: 'Keeps router queues near empty while hitting full link speed!' },
          { q: 'TCP Congestion signal triggered by **3 Duplicate ACKs** (packet lost while subsequent packets arrive!) vs **RTO Timeout** (severe silent drop!)?', opts: ['Both reset `cwnd = 1`', '**3 Dup ACKs -> Fast Retransmit & halve `cwnd`**; **RTO Timeout -> collapse `cwnd = 1` & restart Slow Start!**', 'Timeout only halves', 'Ignore Dup ACKs'], ans: 1, exp: 'Dup ACKs prove packets are STILL flowing cleanly (`mild loss`), unlike full silence.' }
        ]
      },
      {
        id: 'net-quic-http3-hol',
        title: 'HTTP/1.1 vs HTTP/2 Multiplexing vs HTTP/3 QUIC (Over UDP)',
        chapterTitle: 'Chapter 2: Transport Layer (TCP & UDP)',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['HTTP/1.1 6-connection browser limit', 'HTTP/2 Multiplexed Streams & TCP HoL blocking!', 'HTTP/3 QUIC independent UDP streams', '0-RTT TLS 1.3 handshake + Connection Migration'],
        shortSummary: 'Trace web protocol evolution from HTTP/1.1 to **HTTP/2** multiplexing and **HTTP/3 QUIC** eliminating TCP Head-of-Line stalls cleanly.',
        whyImportant: 'Explains why HTTP/2 still freezes EVERY parallel API request on 1% mobile packet loss — fixed cleanly by **HTTP/3 QUIC**!',
        realWorldUse: 'Cloudflare/Chrome/YouTube HTTP/3 QUIC, gRPC over HTTP/2, and mobile cellular IP handoffs.',
        explanation: [
          '**HTTP/1.1** suffers **Application Head-of-Line (HoL) Blocking** (1 response per socket -> browsers hack around by opening `6` parallel TCP connections!). **HTTP/2** solves app HoL by **multiplexing dozens of parallel binary streams + HPACK compressed headers** over **ONE single TCP socket**!',
          'Plot twist: on flaky Wi-Fi/4G, losing **1 single TCP packet** freezes ALL 30 HTTP/2 streams at the OS kernel TCP layer (**Transport HoL Blocking**!). **HTTP/3 (`QUIC` over UDP)** integrates **TLS 1.3 + independent streams** cleanly so dropping Stream 3 never blocks Stream 1/2, AND **Connection IDs** survive switching `Wi-Fi -> 5G` seamlessly!'
        ],
        howItWorks: 'QUIC cuts initial handshake latency cleanly down to **1 RTT** (combined transport + TLS 1.3!) — and **0 RTT** on repeat visits!',
        syntax: '// HTTP/1.1: 6 TCPs (App HoL) | HTTP/2: 1 TCP (Transport HoL on loss) | HTTP/3: QUIC over UDP (No HoL!)',
        keyRules: ['Do NOT bundle giant sprites/domain-sharding hacks under HTTP/2+ (`hurts multiplexing & cache invalidation!`)', 'Use **HTTP/3 QUIC** on mobile/lossy connections to avoid TCP Transport HoL stalls', 'Keep `TLS 1.3` active inside QUIC (encryption is mandatory, built straight into QUIC headers!)'],
        commonMistakes: ['Domain-sharding assets across `cdn1..cdn4` under HTTP/2 (breaks single-TCP prioritization & HPACK compression!)', 'Blocking `UDP port 443` in strict enterprise firewalls (`forces clients to cleanly fall back to HTTP/2 TCP`)'],
        terminology: [
          { term: 'Head-of-Line (HoL) Blocking', definition: 'Single lost packet or slow request delaying unrelated parallel requests queued behind it.' },
          { term: 'QUIC Connection Migration', definition: 'Keeping active connections alive via 64-bit Connection IDs even when client IP changes (`Wi-Fi -> LTE`).' }
        ],
        code: `function compareLossImpact(lostStreamPacket) {
  return {
    http2_tcp: 'ALL_STREAMS_STALLED_WAITING_' + lostStreamPacket,
    http3_quic: 'ONLY_' + lostStreamPacket + '_PAUSED_OTHERS_FLOW'
  };
}
console.log(JSON.stringify(compareLossImpact('STREAM_3')));`,
        expectedOutput: `{"http2_tcp":"ALL_STREAMS_STALLED_WAITING_STREAM_3","http3_quic":"ONLY_STREAM_3_PAUSED_OTHERS_FLOW"}`,
        lineByLine: [{ line: 'http3_quic: \'ONLY_\' + lostStreamPacket + \'_PAUSED_OTHERS_FLOW\'', explanation: 'QUIC demultiplexes independent stream frames cleanly over UDP, eliminating cross-stream TCP HoL!' }],
        exercise: {
          title: 'Compare Cold Connection Handshake RTTs',
          question: 'Sum cold-connect + TLS RTTs before HTTP data sends: HTTP/1.1 TCP+TLS1.2 (`1+2 = 3`), HTTP/2+TLS1.3 (`1+1 = 2`), HTTP/3 QUIC (`1`) -> `"3|2|1"`.',
          requirements: ['Compute clean handshake RTT counts per stack'],
          starterCode: `const h1 = 1 + 2, h2 = 1 + 1, h3 = 1;\n// log "3|2|1"`,
          hint: 'Format `h1 + "|" + h2 + "|" + h3`.',
          testCases: [{ input: '', expectedOutput: '3|2|1' }],
          solutionCode: `console.log((1 + 2) + '|' + (1 + 1) + '|' + 1);`,
          solutionExplanation: 'QUIC fuses transport setup and TLS 1.3 key exchange cleanly into a single 1-RTT round-trip!'
        },
        mcqs: [
          { q: 'Exact bottleneck remaining in **HTTP/2** on mobile networks that motivated creating **HTTP/3 (QUIC)** over UDP?', opts: ['Text headers', 'Loss of 1 single packet freezes **ALL multiplexed HTTP/2 streams simultaneously inside the OS TCP buffer** (**Transport HoL Blocking**)!', 'Max 6 streams', 'No TLS'], ans: 1, exp: 'QUIC moves per-stream reliability into user-space UDP frames!' },
          { q: 'How does **HTTP/3 QUIC** keep a Spotify/file stream alive seamlessly when you walk out the door (`Wi-Fi -> 5G`)?', opts: ['Re-handshakes 4x', 'Identifies connections by an immutable **Connection ID** rather than client source `(IP, Port)`!', 'Uses ARP', 'Disables TLS'], ans: 1, exp: 'Raw TCP ties connections rigidly to 4-tuple IPs, dropping on IP handoffs!' },
          { q: 'Why are old **HTTP/1.1** workarounds like **Image Sprites + Domain Sharding (`s1..s6.site.com`)** harmful anti-patterns under **HTTP/2 & HTTP/3**?', opts: ['Syntax invalid', 'Break single-connection priority scheduling, duplicate TLS handshakes, and defeat fine-grained caching & **HPACK/QPACK** header compression!', 'Banned by CORS', 'Trigger `404`'], ans: 1, exp: 'Serve granular immutable assets cleanly over one multiplexed origin connection.' },
          { q: 'Minimum handshake round-trips (`RTT`) required by a fresh cold **HTTP/3 QUIC** connection (`before 0-RTT ticket cached`)?', opts: ['4 RTT', '**1 RTT** (combines Transport + TLS 1.3 handshake cleanly — and `0 RTT` on repeat visits!)', '3 RTT', '2 RTT'], ans: 1, exp: 'Massive page-load latency cut on mobile networks.' },
          { q: 'Why does **HTTP/3** run inside **UDP** instead of introducing a brand-new OS L4 kernel protocol directly?', opts: ['UDP faster CPU', 'Consumer routers/firewalls (**middleboxes**) ossified around TCP/UDP drop unknown IP protocol numbers — **UDP traverses existing NAT/firewalls cleanly**!', 'No encryption in TCP', 'UDP has built-in TLS'], ans: 1, exp: 'Protocol ossification prevented deploying new raw L4 protocols on the public Internet.' }
        ]
      }
    ]
  },
  {
    id: 'net-m3-http-security-tls',
    title: 'Module 3: TLS/HTTPS Cryptography, HTTP Caching, CORS & Auth',
    description: 'Master TLS 1.3 Handshake & PKI Certificates, HTTP Cache-Control/ETag headers, Browser CORS/Cookies, and WebSockets vs SSE vs gRPC.',
    topics: [
      {
        id: 'net-tls-https',
        title: 'TLS 1.3 Handshake, Asymmetric/Symmetric Crypto & PKI Trust Chains',
        chapterTitle: 'Chapter 3: Application Layer & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Asymmetric ECDHE + Symmetric AES-GCM/ChaCha20', 'Forward Secrecy (ephemeral keys!)', 'X.509 Certificate Authority chain', 'TLS 1.3 1-RTT & SNI hostname'],
        shortSummary: 'Understand how **TLS 1.3** negotiates **Forward-Secret** symmetric session keys in 1 RTT and verifies site identity via **CA Certificates**.',
        whyImportant: 'Using static RSA key transport lets an attacker who steals your private key tomorrow decrypt years of recorded past traffic — **ECDHE Forward Secrecy** stops that completely!',
        realWorldUse: 'HTTPS websites, Let’s Encrypt ACME certificates, mTLS service meshes, and TLS 1.3 debugging.',
        explanation: [
          'HTTPS NEVER encrypts bulk HTTP files with slow Asymmetric RSA/ECDSA! Instead: (1) Asymmetric signatures + **ECDHE** Diffie-Hellman agree cleanly on a fresh shared secret; (2) fast **Symmetric AEAD (`AES-256-GCM` / `ChaCha20-Poly1305`)** encrypts all traffic!',
          '**TLS 1.3** mandates **ECDHE Forward Secrecy** everywhere (even leaking the server’s long-term private key later cannot decrypt recorded past sessions!), cuts handshake to **1 RTT**, and encrypts server certificates immediately after ServerHello.'
        ],
        howItWorks: '**SNI (`Server Name Indication`)** lets one shared CDN IP (`443`) host 1,000 domains by sending the target hostname inside ClientHello BEFORE presenting its certificate.',
        syntax: '// TLS 1.3: ClientHello (+ key_share) -> ServerHello (+ key_share + encrypted Cert + Finished) = 1 RTT!',
        keyRules: ['Verify full Certificate Chain -> trusted OS Root CA + exact domain SAN + non-expired dates', 'Enforce **TLS 1.2+ / 1.3** with ECDHE Forward Secrecy (disable TLS 1.0/1.1 & static RSA ciphers!)', 'Use **mTLS** when services must cryptographically verify BOTH client and server identities (`zero-trust east-west`)'],
        commonMistakes: ['Turning `rejectUnauthorized: false` (`NODE_TLS_REJECT_UNAUTHORIZED=0`) cleanly in app code (`completely disables MITM protection!` Wait: fix missing intermediate CA certs instead!)', 'Thinking HTTPS encrypts bulk responses using RSA (RSA only signs identity; symmetric AES/ChaCha encrypts payload!)'],
        terminology: [
          { term: 'Perfect Forward Secrecy (PFS)', definition: 'Ephemeral ECDHE per-session keys ensuring compromising long-term server private keys later NEVER decrypts historical recordings.' },
          { term: 'SNI (Server Name Indication)', definition: 'TLS ClientHello extension naming target domain so shared CDNs pick the matching X.509 cert.' }
        ],
        code: `function verifyCertChain(cert) {
  if (!cert.trustedCA) return 'UNTRUSTED_CA';
  if (cert.expired) return 'CERT_EXPIRED';
  if (cert.san !== cert.reqHost) return 'HOSTNAME_MISMATCH';
  return 'TLS_VERIFIED';
}
console.log(verifyCertChain({ trustedCA: true, expired: false, san: 'api.codepulse.dev', reqHost: 'api.codepulse.dev' }));`,
        expectedOutput: `TLS_VERIFIED`,
        lineByLine: [{ line: 'if (cert.san !== cert.reqHost) return \'HOSTNAME_MISMATCH\';', explanation: 'Prevents attacker owning valid cert for `evil.com` from impersonating `codepulse.dev`!' }],
        exercise: {
          title: 'Validate Forward-Secret TLS Cipher Policy',
          question: 'Approve `"TLS1.3_ECDHE_AESGCM"` -> `"STRONG"` and reject `"TLS1.0_RSA_STATIC"` -> `"WEAK_DEPRECATED"`.',
          requirements: ['Require TLS >= 1.2 and ephemeral `ECDHE` key exchange'],
          starterCode: `function auditTls(suite) {\n  // return STRONG or WEAK_DEPRECATED\n}\nconsole.log(auditTls('TLS1.3_ECDHE_AESGCM'), auditTls('TLS1.0_RSA_STATIC'));`,
          hint: 'Check `suite.includes("ECDHE") && !suite.includes("TLS1.0")`.',
          testCases: [{ input: '', expectedOutput: 'STRONG WEAK_DEPRECATED' }],
          solutionCode: `function auditTls(suite) { return suite.includes('ECDHE') && !suite.includes('TLS1.0') ? 'STRONG' : 'WEAK_DEPRECATED'; }\nconsole.log(auditTls('TLS1.3_ECDHE_AESGCM'), auditTls('TLS1.0_RSA_STATIC'));`,
          solutionExplanation: 'Enforces modern PFS ciphers dropping vulnerable legacy protocols.'
        },
        mcqs: [
          { q: 'Why does **TLS** pair **Asymmetric** (`ECDSA / ECDHE`) with **Symmetric** (`AES-GCM / ChaCha20`) instead of encrypting whole videos with RSA directly?', opts: ['RSA forbids binary', 'Symmetric AES runs **1,000x faster** (hardware AES-NI!); asymmetric crypto only proves identity & establishes ephemeral session keys!', 'RSA lacks keys', 'AES is unbreakable without keys'], ans: 1, exp: 'Hybrid cryptography delivers both open identity trust and multi-Gbps speed.' },
          { q: 'Security guarantee lost if a TLS 1.2 server uses static RSA key exchange instead of **ECDHE (`Forward Secrecy`)**?', opts: ['No encryption at all', 'If an attacker harvests encrypted traffic today and steals the server private key 2 years later, they can **decrypt ALL past recorded sessions**!', 'Breaks SNI', 'Disables cookies'], ans: 1, exp: 'TLS 1.3 stripped static RSA key transport completely!' },
          { q: 'Why does ignoring certificate verification (`rejectUnauthorized: false` / `curl -k`) completely defeat HTTPS security?', opts: ['Slows TLS', 'Any active network attacker can present a self-signed fake cert (**MITM**) and read/modify 100% of traffic cleanly!', 'Breaks HTTP/2', 'Invalidates cookies'], ans: 1, exp: 'Encryption without identity verification leaves MITM wide open.' },
          { q: 'How does **Mutual TLS (`mTLS`)** differ from standard browser HTTPS?', opts: ['Uses no certificates', 'BOTH client AND server present & verify **X.509 certificates** cleanly (ideal for microservice zero-trust auth!)', 'Skips encryption', 'Uses UDP'], ans: 1, exp: 'Replaces static API keys cleanly in Kubernetes/Istio meshes.' },
          { q: 'What allows one NGINX/Cloudflare server IP (`443`) to serve matching HTTPS certs for **both** `a.com` and `b.com`?', opts: ['Reverse DNS', '**`SNI` (`Server Name Indication`)** inside TLS ClientHello!', 'ARP table', 'Cookies'], ans: 1, exp: 'Client declares intended hostname at start of TLS handshake.' }
        ]
      },
      {
        id: 'net-http-tcp',
        title: 'HTTP Semantics, Status Codes, Cache-Control, ETags & Idempotency',
        chapterTitle: 'Chapter 3: Application Layer & Security',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['GET/HEAD Safe vs PUT/DELETE Idempotent vs POST', 'Cache-Control (no-cache vs no-store vs immutable)', 'ETag 304 Not Modified revalidation', '2xx/3xx/4xx/5xx exact semantics'],
        shortSummary: 'Design predictable HTTP APIs using exact **Idempotency** rules, **`Cache-Control` + `ETag` (`304`)** caching, and accurate status codes.',
        whyImportant: 'Confusing `no-cache` ("always revalidate with ETag") with `no-store` ("never save on disk!"), or missing `immutable` on Vite chunks slows apps & leaks sensitive cache!',
        realWorldUse: 'CDN asset headers, Stripe `Idempotency-Key` retries, and REST status-code design (`401` vs `403`, `409`, `429`).',
        explanation: [
          '**Safe** methods (`GET, HEAD`) never mutate state; **Idempotent** methods (`PUT, DELETE` + `GET`) yield identical server state whether executed once or retried 5 times on shaky Wi-Fi (`POST` creates duplicates unless guarded by `Idempotency-Key`!).',
          '**`Cache-Control: no-cache`** STILL stores cached bytes and checks `If-None-Match: <ETag>` (`304 Not Modified` = 0-byte body!), whereas **`no-store`** forbids saving sensitive banking HTML anywhere! Pair hashed static JS chunks (`/app-8f2a.js`) with `public, max-age=31536000, immutable`!'
        ],
        howItWorks: '`401 Unauthorized` actually means **Unauthenticated** (missing/bad login token!), whereas `403 Forbidden` means authenticated identity lacks permission!',
        syntax: '// index.html: Cache-Control: no-cache | /assets/*: public, max-age=31536000, immutable',
        keyRules: ['Make `PUT` and `DELETE` idempotent; guard retried `POST` charges with `Idempotency-Key`', 'Distinguish `401` (not logged in) vs `403` (logged in, access denied) vs `429` (`Retry-After` rate limit)', 'NEVER serve private authenticated user JSON with `Cache-Control: public` (leaks to shared CDN PoPs!)'],
        commonMistakes: ['Putting `max-age=31536000` on `index.html` (users keep pointing to old deleted JS chunks after deployment!)', 'Using `GET /api/deleteUser?id=5` (browser pre-fetchers & web crawlers silently trigger deletions!)'],
        terminology: [
          { term: 'ETag / 304 Not Modified', definition: 'Content hash tag allowing caches to verify freshness quickly without re-downloading unchanged payloads.' },
          { term: 'Idempotent Request', definition: 'Operation producing identical end server state if applied multiple times cleanly on network retries.' }
        ],
        code: `function checkCache(reqEtag, currentEtag, cacheHeader) {
  if (cacheHeader === 'no-store') return '200_FULL_NEVER_CACHE';
  return reqEtag === currentEtag ? '304_NOT_MODIFIED_0B' : '200_FULL_NEW_ETAG';
}
console.log(checkCache('"v9"', '"v9"', 'no-cache'), '|', checkCache('"v9"', '"v9"', 'no-store'));`,
        expectedOutput: `304_NOT_MODIFIED_0B | 200_FULL_NEVER_CACHE`,
        lineByLine: [{ line: 'return reqEtag === currentEtag ? \'304_NOT_MODIFIED_0B\' : ...', explanation: '`no-cache` allows ETag revalidation returning lightning-fast `304`, whereas `no-store` forbids caching completely!' }],
        exercise: {
          title: 'HTTP Status & Method Safety Audit',
          question: 'Map conditions `{ auth: false } -> 401`, `{ auth: true, allowed: false } -> 403`, `{ rateLimited: true } -> 429` -> `"401 403 429"`.',
          requirements: ['Apply strict HTTP status conventions cleanly'],
          starterCode: `function statusFor(ctx) {\n  // return 401 | 403 | 429 | 200\n}\nconsole.log(statusFor({auth:false}), statusFor({auth:true,allowed:false}), statusFor({auth:true,allowed:true,rl:true}));`,
          hint: 'Check unauthenticated `401`, then unauthorized `403`, then rate-limited `429`.',
          testCases: [{ input: '', expectedOutput: '401 403 429' }],
          solutionCode: `function statusFor(ctx) { if (!ctx.auth) return 401; if (!ctx.allowed) return 403; if (ctx.rl) return 429; return 200; }\nconsole.log(statusFor({auth:false}), statusFor({auth:true,allowed:false}), statusFor({auth:true,allowed:true,rl:true}));`,
          solutionExplanation: 'Distinguishes authentication (`401`) from authorization (`403`) and throttling (`429`).'
        },
        mcqs: [
          { q: 'Crucial difference between HTTP **`Cache-Control: no-cache`** vs **`no-store`**?', opts: ['Identical', '**`no-cache`** stores locally and MUST revalidate via **`ETag` (`304`)** before reuse; **`no-store`** forbids writing sensitive data to any cache!', '`no-store` faster', '`no-cache` deletes TLS'], ans: 1, exp: 'Use `no-cache` on `index.html`; `no-store` on banking/PII payloads!' },
          { q: 'Status code returned when a logged-in `"student"` user tries calling an `"admin"` delete endpoint?', opts: ['`401`', '**`403 Forbidden`** (identity IS known via valid token, permission is denied!)', '`404`', '`502`'], ans: 1, exp: '`401` = who are you?; `403` = I know who you are, no permission!' },
          { q: 'Why NEVER trigger database writes (`create` / `delete`) via HTTP **`GET`** routes?', opts: ['Slow routing', '**Safe method semantics**: browser prefetching, search crawlers, and email link scanners auto-visit `GET` URLs silently!', 'URLs limit 10 chars', 'Breaks TLS'], ans: 1, exp: 'Plus `GET` URLs leak secrets in access logs and browser history!' },
          { q: 'Optimal caching header pair for static Vite/Webpack hashed bundles (`/assets/app-9a4f.js`) vs root `/index.html`?', opts: ['Both `max-age=1y`', '`/assets/*`: **`public, max-age=31536000, immutable`**; `/index.html`: **`no-cache`**!', 'Both `no-store`', 'Both `max-age=60`'], ans: 1, exp: 'New deploys change chunk hashes so `/index.html` fetches the new manifest cleanly without stale broken JS!' },
          { q: 'Which standard HTTP method family is **NOT idempotent** by default (requiring an explicit `Idempotency-Key` on payment retries)?', opts: ['`PUT`', '**`POST`**', '`DELETE`', '`GET`'], ans: 1, exp: 'Retrying `POST /charge` twice blindly creates two charges!' }
        ]
      },
      {
        id: 'net-cors-cookies',
        title: 'Browser Security Model: Same-Origin Policy, CORS Preflights & Cookies',
        chapterTitle: 'Chapter 3: Application Layer & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Origin = Scheme + Host + Port', 'Simple vs OPTIONS Preflight requests', 'Wildcard * vs Access-Control-Allow-Credentials', 'HttpOnly, Secure & SameSite Cookies'],
        shortSummary: 'Debug browser **CORS** rules cleanly (`scheme + host + port`!) and lock down auth cookies with **`HttpOnly`, `Secure`, and `SameSite`**.',
        whyImportant: 'Notice CORS is enforced ONLY by **browsers** (never curl/Postman!), AND setting `Access-Control-Allow-Origin: *` crashes credentialed cookies!',
        realWorldUse: 'Fixing frontend `https://app.com -> https://api.com` CORS errors and preventing XSS cookie theft / CSRF.',
        explanation: [
          'Two URLs share an **Origin** iff **Scheme (`https`) + Host (`codepulse.dev`) + Port (`443`)** ALL match (`http://` vs `https://`, or `:3000` vs `:8000` = Cross-Origin!). Notice **`Same-Site`** checks domain suffix (allowing `app.site.com -> api.site.com` to carry cookies!), which is broader than Same-Origin!',
          'Sending JSON (`Content-Type: application/json`) or `Authorization` triggers an automatic browser **`OPTIONS` Preflight** first. If passing cookies (`credentials: "include"`), server MUST echo the **exact allowlisted Origin** (never `*`!) alongside `Access-Control-Allow-Credentials: true`.'
        ],
        howItWorks: '**`HttpOnly`** blocks JS `document.cookie` reads (stopping XSS token theft!); **`Secure`** enforces HTTPS only; **`SameSite=Lax`** stops external sites from sending cookies on cross-site POST forms (stopping CSRF!).',
        syntax: 'Access-Control-Allow-Origin: https://codepulse.dev\nAccess-Control-Allow-Credentials: true\nSet-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax',
        keyRules: ['NEVER combine `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true` (browsers reject it!)', 'NEVER blindly reflect unvalidated request `Origin` header (`evil.com` -> `evil.com` with credentials!) — check against an explicit **allowlist**!', 'Always verify auth/permissions server-side (`curl` completely ignores CORS!)'],
        commonMistakes: ['Thinking CORS secures backend APIs against hackers (`curl` ignores CORS completely!)', 'Reflecting `req.headers.origin` dynamically without checking an allowlist + `Allow-Credentials: true` (total account takeover via cross-site JS!)'],
        terminology: [
          { term: 'CORS Preflight (OPTIONS)', definition: 'Automatic browser pre-check verifying server permits non-simple headers/methods before sending the actual mutation.' },
          { term: 'Same-Origin vs Same-Site', definition: 'Strict exact `(scheme, host, port)` match (`Same-Origin`) vs shared registrable eTLD+1 domain (`Same-Site`).' }
        ],
        code: `function evaluateCors(origin, allowlist, withCreds) {
  if (!allowlist.includes(origin)) return 'BLOCKED_ORIGIN';
  return withCreds ? 'ALLOW:' + origin + ';CREDS=true' : 'ALLOW:*';
}
console.log(evaluateCors('https://codepulse.dev', ['https://codepulse.dev'], true), '|', evaluateCors('https://evil.test', ['https://codepulse.dev'], true));`,
        expectedOutput: `ALLOW:https://codepulse.dev;CREDS=true | BLOCKED_ORIGIN`,
        lineByLine: [{ line: 'if (!allowlist.includes(origin)) return \'BLOCKED_ORIGIN\';', explanation: 'Echoes exact verified origin only when matched in strict allowlist (never `*` with credentials!).' }],
        exercise: {
          title: 'Origin Equality Check (Scheme + Host + Port)',
          question: 'Compare `https://a.com:443` against `https://a.com` (`true`), `http://a.com` (`false`), `https://api.a.com` (`false`) -> `"true false false"`.',
          requirements: ['Normalize default ports (`http:80`, `https:443`) across `(scheme, host, port)`'],
          starterCode: `function sameOrigin(u1, u2) {\n  // compare URL origins cleanly\n}\nconsole.log(sameOrigin('https://a.com:443','https://a.com'), sameOrigin('http://a.com','https://a.com'), sameOrigin('https://api.a.com','https://a.com'));`,
          hint: 'Browser built-in `new URL(u1).origin === new URL(u2).origin` normalizes default `80`/`443` automatically!',
          testCases: [{ input: '', expectedOutput: 'true false false' }],
          solutionCode: `function sameOrigin(u1, u2) { return new URL(u1).origin === new URL(u2).origin; }\nconsole.log(sameOrigin('https://a.com:443','https://a.com'), sameOrigin('http://a.com','https://a.com'), sameOrigin('https://api.a.com','https://a.com'));`,
          solutionExplanation: 'Standardizes scheme, domain, and default TLS/HTTP port comparison reliably.'
        },
        mcqs: [
          { q: 'Why do browsers reject `Access-Control-Allow-Origin: *` combined with `Access-Control-Allow-Credentials: true`?', opts: ['Syntax bug', 'Spec forbids wildcard `*` when sending cookies/`Authorization`, requiring an **explicit verified Origin string**!', 'Stops POST only', 'Breaks HTTP/2'], ans: 1, exp: 'Prevents any random internet domain from making credentialed authenticated requests silently!' },
          { q: 'Critical security vulnerability if backend naively writes `res.set("Access-Control-Allow-Origin", req.headers.origin)` WITH `Allow-Credentials: true`?', opts: ['Slows site', 'Turns CORS into `*` WITH credentials — **`https://evil.com` can read victim’s authenticated private JSON straight from their browser!**', 'Breaks CSS', 'Drops cookies'], ans: 1, exp: 'ALWAYS check `req.headers.origin` against a strict server allowlist!' },
          { q: 'Does configuring **strict CORS** block an attacker running a Python `requests` or `curl` script directly against your API?', opts: ['Yes, stops bots', '**No — CORS is strictly a Browser enforcement** protecting logged-in browser users; use Auth/Rate-Limits/AppCheck against scripts!', 'Only blocks POST', 'Requires HTTPS'], ans: 1, exp: 'Never confuse CORS with server authentication.' },
          { q: 'Cookie flags stopping **JavaScript XSS** from reading `document.cookie` AND stopping **Cross-Site CSRF** forms?', opts: ['`Max-Age` + `Path`', '**`HttpOnly`** (blocks JS `document.cookie`) + **`SameSite=Lax`/`Strict`** + `Secure`!', '`Domain=*`', '`Expires`'], ans: 1, exp: 'Always pair `HttpOnly; Secure; SameSite=Lax` on session cookies.' },
          { q: 'Why did `fetch("https://api.site.com", { method: "POST", headers: { "Content-Type": "application/json" } })` fire TWO requests (`OPTIONS` then `POST`) in DevTools?', opts: ['Retry bug', '`application/json` triggers an automatic **CORS Preflight `OPTIONS` check** (only `text/plain`, `form-urlencoded`, `multipart` skip preflight)!', 'Browser cache miss', 'HTTP/3 switch'], ans: 1, exp: 'Cache preflight via `Access-Control-Max-Age: 86400` to slash extra `OPTIONS` RTTs!' }
        ]
      },
      {
        id: 'net-websockets-rest',
        title: 'API & Real-Time Patterns: REST, GraphQL, WebSockets, SSE & gRPC',
        chapterTitle: 'Chapter 3: Application Layer & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['REST resource stateless HTTP', 'Server-Sent Events (SSE) server->client stream', 'Full-Duplex WebSockets (101 Switching Protocols)', 'gRPC HTTP/2 + Protobuf vs GraphQL'],
        shortSummary: 'Select between **REST**, **GraphQL**, **SSE (`text/event-stream`)**, **WebSockets (`ws://`)**, and **gRPC** based on latency, direction, and payload traits.',
        whyImportant: 'Spinning up stateful WebSockets solely for 1-way LLM token streaming or notifications adds unneeded reconnect/LB complexity that **SSE** handles over plain HTTP!',
        realWorldUse: 'AI streaming via SSE, multiplayer WebSocket rooms, internal microservice gRPC, and public REST/GraphQL APIs.',
        explanation: [
          'Match tool to flow: **REST** wins public cacheable CRUD; **GraphQL** avoids over-fetching across complex client UIs (guard against N+1 & deep nested query DoS!); **SSE (`Server-Sent Events`)** streams 1-way server-to-browser updates cleanly over standard HTTP with **auto-reconnect built in** (ideal for LLM token streams & feeds!).',
          '**WebSockets** upgrade `HTTP GET` via **`101 Switching Protocols`** into persistent **full-duplex** low-overhead frames (`chat`, `multiplayer cursors`). **gRPC** pairs **HTTP/2 multiplexing + compact binary Protocol Buffers + bidirectional streaming** for blazing internal service-to-service calls.'
        ],
        howItWorks: 'Sticky/L7 Load Balancers or Redis Pub/Sub back WebSocket clusters cleanly so Socket on Pod A broadcasts to Socket on Pod B.',
        syntax: '// 1-way server push -> SSE (plain HTTP!)\n// 2-way low-latency -> WebSocket (101 Upgrade)\n// Microservice RPC -> gRPC (HTTP/2 + Protobuf)',
        keyRules: ['Prefer **SSE** over full WebSockets whenever communication is strictly server -> browser (`stock tickers, LLM tokens`)!', 'Add heartbeats (`ping/pong`) on WebSockets so idle NAT/LBs do not silently sever TCP!', 'Use **DataLoader batching + query-depth limits** in GraphQL to stop N+1 & cyclic query attacks'],
        commonMistakes: ['Building stateful in-memory WebSocket rooms across 4 load-balanced pods without shared Redis Pub/Sub (Pod A users never hear Pod B users!)', 'Exposing raw unauthenticated binary gRPC-HTTP/2 endpoints directly to legacy browsers without `grpc-web`/REST gateway'],
        terminology: [
          { term: 'SSE (Server-Sent Events)', definition: 'Standard HTTP `text/event-stream` uni-directional push stream featuring built-in browser `EventSource` reconnection.' },
          { term: '101 Switching Protocols', definition: 'HTTP Upgrade response transitioning an ordinary TCP HTTP/1.1 connection into a persistent WebSocket frame stream.' }
        ],
        code: `function pickApiTransport(req) {
  if (req.bidirectionalLowLatency) return 'WEBSOCKET_101';
  if (req.oneWayServerPush) return 'SSE_EVENT_STREAM';
  if (req.internalBinaryRpc) return 'GRPC_HTTP2_PROTO';
  return 'REST_HTTP';
}
console.log(pickApiTransport({ oneWayServerPush: true }), '|', pickApiTransport({ bidirectionalLowLatency: true }));`,
        expectedOutput: `SSE_EVENT_STREAM | WEBSOCKET_101`,
        lineByLine: [{ line: 'if (req.oneWayServerPush) return \'SSE_EVENT_STREAM\';', explanation: 'Uses lightweight HTTP SSE for uni-directional streaming vs WebSocket for full-duplex chat/games!' }],
        exercise: {
          title: 'Scale Multi-Pod WebSocket Fanout via Pub/Sub',
          question: 'Simulate Pod1 receiving chat msg `"hi"` and publishing to `[Pod1, Pod2]` connected clients -> `"Pod1:hi|Pod2:hi"`.',
          requirements: ['Broadcast across horizontal worker pods cleanly instead of local-only memory'],
          starterCode: `const pods = ['Pod1', 'Pod2'];\n// publish 'hi' to all pods`,
          hint: 'Map each pod receiving pubsub event to `p + ":hi"`.',
          testCases: [{ input: '', expectedOutput: 'Pod1:hi|Pod2:hi' }],
          solutionCode: `const pods = ['Pod1', 'Pod2'];\nconsole.log(pods.map((p) => p + ':hi').join('|'));`,
          solutionExplanation: 'Shared Redis Pub/Sub / NATS backplane prevents partitioned WebSocket pods from missing cross-pod messages.'
        },
        mcqs: [
          { q: 'Why do ChatGPT / LLM streaming UIs overwhelmingly pick **SSE (`Server-Sent Events`)** over **WebSockets**?', opts: ['WebSockets ban UTF-8', '**SSE works cleanly over standard HTTP** (`proxies, HTTP/2 multiplexing, auto-reconnect EventSource`) for strictly **1-way server->client** streams!', 'SSE encrypts without TLS', 'WebSockets fail on Chrome'], ans: 1, exp: 'Reserve WebSockets strictly when high-frequency bidirectional frames matter.' },
          { q: 'HTTP status code returned during a **WebSocket handshake upgrade** (`Upgrade: websocket`)?', opts: ['`200 OK`', '**`101 Switching Protocols`**', '`204 No Content`', '`301 Moved`'], ans: 1, exp: 'Repurposes the underlying TCP socket immediately for bidirectional binary/text frames.' },
          { q: 'Major scaling bug deploying a 2-pod Node WebSocket chat server behind a Load Balancer WITHOUT Redis Pub/Sub / NATS?', opts: ['Ports run out', 'Users connected to Pod A CANNOT exchange messages with users connected to Pod B!', 'TLS expires', 'CORS fails'], ans: 1, exp: 'Stateful sockets need a shared message bus or sticky-session fanout.' },
          { q: 'Why does **gRPC** typically beat JSON REST on internal microservice-to-microservice calls?', opts: ['No TLS', '**Binary Protobuf serialization** (smaller & faster parse!) multiplexed cleanly over **HTTP/2** streams with strict typed `.proto` contracts!', 'Skips TCP', 'Uses UDP only'], ans: 1, exp: 'Strict schemas + low serialization overhead shine in east-west microservice traffic.' },
          { q: 'Two mandatory safeguards on public **GraphQL** APIs?', opts: ['No `POST` requests', '**Query Depth / Complexity Limits** (stop nested cyclic DoS) + **`DataLoader` batching** (eliminate nested resolver N+1 SQL storms)!', 'Disable HTTPS', 'Use GET only'], ans: 1, exp: 'Nested cyclic queries like `user { friends { friends { ... } } }` crash unprotected resolvers!' }
        ]
      }
    ]
  },
  {
    id: 'net-m4-edge-observability',
    title: 'Module 4: Load Balancers, CDNs, Firewalls & Network Diagnostics',
    description: 'Master L4 vs L7 Load Balancing, CDN Caching & Edge PoPs, Firewalls/WAF/VPNs, and Wireshark/`dig`/`curl`/`netstat` diagnostics.',
    topics: [
      {
        id: 'net-lb-l4-l7-cdn',
        title: 'L4 vs L7 Load Balancers, Reverse Proxies & CDN Edge Architecture',
        chapterTitle: 'Chapter 4: Edge, Proxies & Triage',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['L4 TCP/UDP NAT/DSR vs L7 HTTP termination', 'X-Forwarded-For spoofing risk!', 'CDN Cache Hit Ratio & Origin Shield', 'Anycast + Edge PoP TLS termination'],
        shortSummary: 'Contrast fast packet-level **L4 Load Balancers** with smart HTTP **L7 Proxies**, configure trusted `X-Forwarded-For` headers, and scale **CDNs**.',
        whyImportant: 'Trusting raw `X-Forwarded-For` HTTP headers directly from browsers lets attackers spoof ANY IP address (`127.0.0.1`) to bypass IP rate-limiters!',
        realWorldUse: 'AWS NLB (L4) vs ALB/Cloudflare/Nginx (L7), CDN Origin Shielding, and trustworthy client IP logging.',
        explanation: [
          '**L4 Load Balancers** (`AWS NLB`, `IPVS`) forward raw TCP/UDP packets without decrypting TLS (**ultra-low latency, million-RPS scaling**, zero HTTP header inspection). **L7 Load Balancers** (`ALB`, `Nginx`, `Envoy`) terminate TLS, inspect HTTP paths/cookies (`/api -> svcA`), buffer slow clients (`slowloris shield!`), and pool backend connections.',
          'Always strip/overwrite client-sent **`X-Forwarded-For`** at your outermost trusted proxy — only trust the rightmost hop added by YOUR known proxy CIDR! For **CDNs**, place an **Origin Shield** PoP between edge nodes and your origin DB so 200 edge misses collapse into 1 origin fetch!'
        ],
        howItWorks: 'Terminating TLS right at nearby Edge PoPs shrinks TCP/TLS handshake distance from e.g. `180 ms` (London -> Virginia) down to `12 ms` (London -> London Edge -> persistent pooled backbone tunnel)!',
        syntax: '// Rightmost trusted proxy X-Forwarded-For IP only — NEVER blindly trust leftmost client header!',
        keyRules: ['Pick **L4** for raw TCP/UDP/gRPC/passthrough mTLS throughput; pick **L7** for path routing, rate limits & TLS termination', 'Read real client IP from trusted proxy headers (`CF-Connecting-IP` or rightmost untrusted `XFF` hop), NEVER raw leftmost `XFF`!', 'Add CDN **Origin Shield** + `stale-while-revalidate` to prevent cache-miss thundering herds'],
        commonMistakes: ['Rate-limiting by `req.headers["x-forwarded-for"].split(",")[0]` (any attacker sends `X-Forwarded-For: 1.2.3.4` bypassing rate-limits trivially!)', 'Assuming L4 Load Balancers can route `/api/*` differently from `/static/*`'],
        terminology: [
          { term: 'TLS Termination', definition: 'Decrypting HTTPS at an edge L7 Load Balancer/CDN to inspect routes & absorb handshake CPU cleanly.' },
          { term: 'Origin Shield', definition: 'Consolidated mid-tier CDN cache layer absorbing regional PoP misses before hitting your origin server.' }
        ],
        code: `function extractTrustedClientIP(xffList, trustedProxyCount) {
  // Rightmost trusted proxies strip from end; real client sits right before them!
  const idx = xffList.length - trustedProxyCount - 1;
  return idx >= 0 ? xffList[idx] : 'UNKNOWN';
}
console.log('RealIP:', extractTrustedClientIP(['spoofed_1.1.1.1', '203.0.113.55', '10.0.1.9'], 1));`,
        expectedOutput: `RealIP: 203.0.113.55`,
        lineByLine: [{ line: 'const idx = xffList.length - trustedProxyCount - 1;', explanation: 'Ignores client-injected leftmost `spoofed_1.1.1.1`, reading verified IP appended by your trusted edge proxy (`203.0.113.55`)!' }],
        exercise: {
          title: 'Route L4 vs L7 Load Balancer Requirement',
          question: 'Pick `"L7_PROXY"` for path routing `/api` or cookie inspection, and `"L4_NLB"` for passthrough raw mTLS / 2M packets/sec -> `"L7_PROXY L4_NLB"`.',
          requirements: ['Match OSI proxy layer capability cleanly'],
          starterCode: `function pickLB(needsHttpInspect) {\n  // return L7_PROXY or L4_NLB\n}\nconsole.log(pickLB(true), pickLB(false));`,
          hint: 'HTTP inspection needs L7 termination; passthrough raw L4 throughput uses L4 NLB.',
          testCases: [{ input: '', expectedOutput: 'L7_PROXY L4_NLB' }],
          solutionCode: `function pickLB(needsHttpInspect) { return needsHttpInspect ? 'L7_PROXY' : 'L4_NLB'; }\nconsole.log(pickLB(true), pickLB(false));`,
          solutionExplanation: 'L7 decrypts & inspects HTTP; L4 routes fast packet tuples cleanly.'
        },
        mcqs: [
          { q: 'Critical security flaw in rate-limiting users by **`req.headers["x-forwarded-for"].split(",")[0]`** behind 1 reverse proxy?', opts: ['Too slow', 'Clients can manually forge `X-Forwarded-For: 9.9.9.9` in HTTP headers, making `split(",")[0]` trivial to bypass!', 'Fails IPv6', 'Drops TLS'], ans: 1, exp: 'Only trust the IP appended directly by your verified edge proxy!' },
          { q: 'Why CAN’T an **L4 Load Balancer (`AWS NLB` / `LVS`)** route `/api/users` to Server A and `/images/*` to Server B?', opts: ['No ports', 'L4 operates purely on TCP/IP headers WITHOUT decrypting TLS or reading HTTP URLs!', 'Too much RAM', 'Only supports UDP'], ans: 1, exp: 'Path, Host, and Header routing require an **L7 Reverse Proxy**!' },
          { q: 'Dramatic TTFB speedup even for **uncacheable dynamic `/api` calls** when routed through a nearby **Edge CDN / L7 Proxy**?', opts: ['Compresses CPU', 'Client completes **TCP + TLS 1.3 handshake locally in ~10 ms** (`vs 180 ms`!) and reuses warm persistent Edge->Origin sockets!', 'Skips DNS', 'Caches passwords'], ans: 1, exp: 'Short-circuiting 3-way TCP+TLS handshakes nearby cuts huge mobile latency!' },
          { q: 'CDN feature collapsing 150 global Edge PoP misses for the exact same uncached file into ONE single Origin fetch?', opts: ['DNS Round Robin', '**Origin Shield (tiered cache)** + Request Collapsing!', 'Split Horizon', 'BGP'], ans: 1, exp: 'Protects origin databases/S3 during viral launches!' },
          { q: 'Why does **Nginx/Envoy (`L7`)** protect upstream Go/Node/Python worker pools against **`Slowloris`** attacks cleanly?', opts: ['Rewrites Go code', 'Nginx buffers slow byte-by-byte trickle clients inside lightweight `epoll` sockets, forwarding ONLY complete buffered requests cleanly!', 'Disables HTTP', 'Uses UDP'], ans: 1, exp: 'Prevents slow mobile clients from tying up backend app workers!' }
        ]
      },
      {
        id: 'net-firewalls-vpn-zerotrust',
        title: 'Firewalls (Stateful vs Stateless), WireGuard VPNs & Zero Trust',
        chapterTitle: 'Chapter 4: Edge, Proxies & Triage',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Stateless ACLs vs Stateful Security Groups', 'Egress filtering & Private Subnets', 'WireGuard vs IPsec VPN tunnels', 'BeyondCorp Zero-Trust identity perimeter'],
        shortSummary: 'Contrast **Stateless ACLs** with **Stateful Security Groups**, modern **WireGuard UDP tunnels**, and **Zero-Trust** micro-segmentation.',
        whyImportant: 'Forgetting to open ephemeral return ports (`1024–65535`) on a **Stateless** NACL breaks outbound HTTP even when port `443` outbound is allowed!',
        realWorldUse: 'AWS Security Groups (Stateful) vs Network ACLs (Stateless), Tailscale/WireGuard mesh VPNs, and Zero Trust.',
        explanation: [
          'A **Stateful Firewall (`AWS Security Group`, `iptables conntrack`)** remembers active outbound TCP/UDP flows so **return reply traffic is automatically permitted**! A **Stateless Packet Filter (`AWS NACL`)** evaluates every incoming & outgoing packet independently — forgetting inbound `1024–65535` breaks TCP replies!',
          '**WireGuard** replaces bloated IPsec with clean ~4,000-line kernel **ChaCha20-Poly1305 UDP** tunnels (`Tailscale` peer-to-peer NAT traversal via STUN/ICE!). **Zero Trust** stops assuming "anything inside the corporate VPN is safe", authenticating every request via user + device posture + mTLS!'
        ],
        howItWorks: 'Stateful connection tracking table keys `(proto, src, sport, dst, dport)` and lets `ESTABLISHED, RELATED` replies pass cleanly back.',
        syntax: '// Stateful FW: return reply allowed automatically!\n// Stateless ACL: MUST explicitly permit ephemeral return ports (1024-65535)!',
        keyRules: ['Verify BOTH Inbound AND Outbound rules + ephemeral ports (`1024-65535`) on **Stateless** firewalls (`NACLs`)', 'Keep databases cleanly inside **Private Subnets** with ZERO public IPs', 'Never trust plain private-IP LAN origin as authentication alone (**Zero Trust + mTLS**!)'],
        commonMistakes: ['Adding an outbound `ALLOW 443` rule on a Stateless AWS NACL without allowing inbound ephemeral return `1024–65535` (requests hang indefinitely!)', 'Leaving DB ports open to `0.0.0.0/0`'],
        terminology: [
          { term: 'Stateful Connection Tracking', definition: 'Firewall state table remembering active sessions so matched reply packets auto-pass.' },
          { term: 'Zero Trust Architecture', definition: 'Security model verifying identity, device, and TLS on every request regardless of LAN/VPN origin.' }
        ],
        code: `function allowReturnPacket(isStateful, trackedFlows, pkt) {
  if (isStateful && trackedFlows.has(pkt.flowId)) return 'ALLOW_STATEFUL_REPLY';
  return pkt.ephemeralExplicitAllow ? 'ALLOW_STATELESS_EXPLICIT' : 'DROP_NO_EPHEMERAL_RULE';
}
console.log(allowReturnPacket(true, new Set(['f1']), { flowId: 'f1' }), '|', allowReturnPacket(false, new Set(['f1']), { flowId: 'f1', ephemeralExplicitAllow: false }));`,
        expectedOutput: `ALLOW_STATEFUL_REPLY | DROP_NO_EPHEMERAL_RULE`,
        lineByLine: [{ line: 'return pkt.ephemeralExplicitAllow ? ... : \'DROP_NO_EPHEMERAL_RULE\';', explanation: 'Models why Stateless firewalls drop return packets unless ephemeral ports are explicitly allowed!' }],
        exercise: {
          title: 'Private Subnet Isolation Check',
          question: 'Audit `{ hasPublicIP: false, dbPort: 5432, allowedCIDR: "10.0.1.0/24" }` vs `{ hasPublicIP: true, allowedCIDR: "0.0.0.0/0" }` -> `"ISOLATED EXPOSED_0_0_0_0"`.',
          requirements: ['Flag `0.0.0.0/0` or public IP DB exposures cleanly'],
          starterCode: `function auditDbNet(cfg) {\n  // return ISOLATED or EXPOSED_0_0_0_0\n}\nconsole.log(auditDbNet({ pub: false, cidr: '10.0.1.0/24' }), auditDbNet({ pub: true, cidr: '0.0.0.0/0' }));`,
          hint: 'Reject if `cfg.pub || cfg.cidr === "0.0.0.0/0"`.',
          testCases: [{ input: '', expectedOutput: 'ISOLATED EXPOSED_0_0_0_0' }],
          solutionCode: `function auditDbNet(cfg) { return !cfg.pub && cfg.cidr !== '0.0.0.0/0' ? 'ISOLATED' : 'EXPOSED_0_0_0_0'; }\nconsole.log(auditDbNet({ pub: false, cidr: '10.0.1.0/24' }), auditDbNet({ pub: true, cidr: '0.0.0.0/0' }));`,
          solutionExplanation: 'Enforces private subnet boundaries keeping databases unreachable from public port scanners.'
        },
        mcqs: [
          { q: 'Classic AWS outage when engineers allow outbound `TCP 443` on a **Stateless Network ACL (`NACL`)** yet curl to Stripe still hangs forever?', opts: ['DNS down', 'Forgot to allow **Inbound Ephemeral Return Ports (`1024–65535`)** required by Stateless firewalls!', 'Stripe blocked AWS', 'Need TLS 1.4'], ans: 1, exp: 'Stateful Security Groups handle replies automatically; Stateless NACLs do not!' },
          { q: 'How does **WireGuard (`Tailscale`)** establish direct encrypted peer-to-peer UDP tunnels between two laptops BOTH sitting behind home **NAT routers**?', opts: ['Requires static public IPs', 'Uses **STUN/ICE UDP hole-punching** (coordination server exchanges mapped NAT endpoints, falling back to DERP relays only if strict symmetric NAT blocks)!', 'Uses BGP', 'Broadcasts ARP'], ans: 1, exp: 'Same NAT-traversal technique powering WebRTC calls!' },
          { q: 'Core principle of **Zero-Trust Networking** (`BeyondCorp` / Istio) compared to old Castle-and-Moat corporate VPNs?', opts: ['No passwords needed', '**Never trust private LAN IPs implicitly** — authenticate & authorize **every individual call** with user/service identity + mTLS + least privilege!', 'Ban HTTPS', 'Disable firewalls'], ans: 1, exp: 'Stops lateral movement immediately if one laptop or pod gets phished.' },
          { q: 'Which firewall class inspects **L7 HTTP payloads** to block SQLi/XSS payloads cleanly (`<script>`, `UNION SELECT`) before reaching origin servers?', opts: ['Stateless L3 NACL', '**WAF (`Web Application Firewall`)**', 'L2 Switch', 'ARP filter'], ans: 1, exp: 'Use WAF as defense-in-depth alongside Prepared Statements and CSP!' },
          { q: 'Why run cloud NAT/Bastion/Database nodes strictly inside **Private Subnets** with zero public IPv4 addresses?', opts: ['Faster CPU', 'Completely removes them from global Internet port scanners & direct inbound exploit traffic!', 'Saves RAM', 'Skips TLS'], ans: 1, exp: 'Only public Load Balancers sit in Public Subnets.' }
        ]
      },
      {
        id: 'net-diagnostics-tools',
        title: 'Network Troubleshooting Playbook: DNS, TCP, TLS & Latency Triage',
        chapterTitle: 'Chapter 4: Edge, Proxies & Triage',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Bottom-up/Top-down triage (`dig -> ping -> nc/curl -v -> tcpdump`)', 'Connection Refused vs Connection Timed Out!', 'curl timing breakdown (namelookup -> connect -> appconnect -> starttransfer)', 'MTU Blackhole debugging'],
        shortSummary: 'Diagnose production outages cleanly in minutes by separating **DNS failures**, **`Connection Refused` (`RST`)**, **Firewall Drops (`Timeout`)**, and **TLS/App stalls**.',
        whyImportant: 'Instantly knowing that **`ECONNREFUSED` = host alive, port closed/app crashed** while **`ETIMEDOUT` = packet dropped silently by firewall/routing** cuts incident MTTR 10x!',
        realWorldUse: '`curl -w` timing profiles, `dig`, `nc -zv`, `ss -tulpn`, and Wireshark packet captures.',
        explanation: [
          'Systematic triage order: (1) **`dig` / `nslookup`** (does DNS return the right IP?); (2) **`nc -zv host port`** (`ECONNREFUSED` = TCP `RST` returned fast -> host reachable, process dead or wrong port! `ETIMEDOUT` = Firewall/Security Group/routing blackhole dropping SYNs silently!); (3) **`curl -v`** timing breakdown separates `DNS`, `TCP`, `TLS`, and `TTFB` server processing!',
          '**MTU Path Blackhole (`PMTUD`)** happens when a tunnel shrinks MTU (`1420` bytes in WireGuard/VXLAN) while an overzealous firewall drops **`ICMP Fragmentation Needed`** — small pings pass, yet large 1500B TLS/API uploads freeze (`fix via TCP MSS Clamping`!).'
        ],
        howItWorks: 'Check `ss -tulpn` directly on the server to verify whether the service bound ONLY to `127.0.0.1:8080` (`unreachable externally!`) vs `0.0.0.0:8080`.',
        syntax: '// ECONNREFUSED => TCP RST (host alive, port closed/crashed!)\n// ETIMEDOUT => Silent drop (Firewall / Security Group / Routing!)',
        keyRules: ['Distinguish `ECONNREFUSED` (instant `RST`, host reachable, service/port down) from `ETIMEDOUT` (silent packet drop / firewall)', 'Inspect `ss -tulpn` to verify server isn’t bound solely to `127.0.0.1` loopback!', 'Decompose slow requests cleanly with `curl -w` (`DNS` vs `TCP` vs `TLS` vs `TTFB`)'],
        commonMistakes: ['Testing `ping` only when ICMP is disabled cleanly on cloud Load Balancers (`use nc -zv` or `curl -v` on the actual TCP port!)', 'Debugging a slow backend database thinking DNS/TLS caused it without checking `time_starttransfer - time_pretransfer`'],
        terminology: [
          { term: 'ECONNREFUSED (TCP RST)', definition: 'Immediate OS rejection proving packets reached the host, yet no process listens on that port.' },
          { term: 'PMTUD Blackhole', definition: 'Large packets stalling inside encapsulated VPN/VXLAN tunnels when firewalls block `ICMP Fragmentation Needed`.' }
        ],
        code: `function triageCurlFailure(errType) {
  if (errType === 'NXDOMAIN') return 'FIX_DNS_RECORD';
  if (errType === 'ECONNREFUSED') return 'HOST_UP_CHECK_PROCESS_OR_BIND_127';
  if (errType === 'ETIMEDOUT') return 'CHECK_FIREWALL_SG_OR_ROUTE';
  return 'CHECK_TLS_OR_APP';
}
console.log(triageCurlFailure('ECONNREFUSED'), '|', triageCurlFailure('ETIMEDOUT'));`,
        expectedOutput: `HOST_UP_CHECK_PROCESS_OR_BIND_127 | CHECK_FIREWALL_SG_OR_ROUTE`,
        lineByLine: [{ line: 'if (errType === \'ECONNREFUSED\')', explanation: 'Separates host-reached-but-port-closed (`RST`) from silent firewall/routing drops (`ETIMEDOUT`)!' }],
        exercise: {
          title: 'Decompose HTTP `curl -w` Latency Bottleneck',
          question: 'Given cumulative ms `{ dns: 5, tcp: 15, tls: 30, ttfb: 450 }`, compute pure server processing delay (`ttfb - tls = 420`) -> `"ServerWaitMs:420"`.',
          requirements: ['Subtract cumulative pre-transfer TLS finish from TTFB cleanly'],
          starterCode: `const t = { dns: 5, tcp: 15, tls: 30, ttfb: 450 };\n// compute ServerWaitMs`,
          hint: '`t.ttfb - t.tls` isolates backend DB/app latency from network handshake (`30ms`)!',
          testCases: [{ input: '', expectedOutput: 'ServerWaitMs:420' }],
          solutionCode: `const t = { dns: 5, tcp: 15, tls: 30, ttfb: 450 };\nconsole.log('ServerWaitMs:' + (t.ttfb - t.tls));`,
          solutionExplanation: 'Proves 93% of latency happened inside backend app/DB rather than DNS/TLS network hops!'
        },
        mcqs: [
          { q: 'Client runs `curl https://10.0.2.5:8080` and fails **immediately (< 2 ms)** with **`Connection Refused` (`ECONNREFUSED`)**. What did that prove?', opts: ['Firewall silently dropping packets', 'Network route & firewall **SUCCEEDED reaching `10.0.2.5`**, yet the server kernel returned `RST` because the app isn’t listening (or bound strictly to `127.0.0.1`)!', 'DNS missing', 'Cable unplugged'], ans: 1, exp: 'Compare against `ETIMEDOUT` (10–60s hang -> firewall drop or dead host!).' },
          { q: 'Diagnostic meaning if a Docker/Node server works via `curl localhost:3000` INSIDE the VM yet refuses external VPC connections (`ss -tulpn` shows `127.0.0.1:3000`)?', opts: ['Port 3000 blocked globally', 'Process bound strictly to **loopback `127.0.0.1`** instead of **`0.0.0.0:3000`**!', 'TLS mismatch', 'ARP broken'], ans: 1, exp: 'Classic Docker `localhost` bind mistake!' },
          { q: 'Mystery bug: `ping` (64B) and tiny `GET /health` work over a WireGuard/VXLAN cloud link, yet larger HTTPS cert/JSON transfers stall forever!', opts: ['DNS timeout', '**Path MTU Blackhole** (`tunnel overhead > 1500B` + firewall dropping **`ICMP Fragmentation Needed`** — fix with **TCP MSS Clamping**!)', 'Port exhaustion', 'Clock skew'], ans: 1, exp: 'Clamping TCP MSS down (`~1360` bytes) prevents oversized encapsulated frames.' },
          { q: 'Why shouldn’t you diagnose a website’s health solely using ICMP **`ping`**?', opts: ['ICMP only checks UDP', 'Many cloud Load Balancers & firewalls **drop ICMP Echo** cleanly while serving HTTPS port 443 normally!', 'Ping corrupts DNS', 'Ping bypasses routing'], ans: 1, exp: 'Test the exact L4/L7 endpoint (`nc -zv` or `curl -I`)!' },
          { q: 'Inside `curl -w` timings (`time_namelookup: 2ms`, `time_connect: 18ms`, `time_appconnect: 42ms`, `time_starttransfer: 980ms`), which component owns the ~938ms spike?', opts: ['DNS resolution', 'TLS handshake', '**Origin Backend App/DB execution (`time_starttransfer - time_appconnect`)**!', 'TCP SYN-ACK'], ans: 2, exp: 'DNS (`2ms`), TCP (`16ms`), and TLS (`24ms`) were fast!' }
        ]
      },
      {
        id: 'net-email-smtp-dkim',
        title: 'Email Protocols & Deliverability (SMTP, SPF, DKIM, DMARC)',
        chapterTitle: 'SMTP, SPF, DKIM & DMARC Auth',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['SMTP Relay Flow', 'SPF TXT Records', 'DKIM RSA Signatures', 'DMARC Alignment'],
        shortSummary: 'Understand how SMTP transfers mail between servers and how SPF, DKIM, and DMARC prove sender authenticity.',
        whyImportant: 'Transactional password-reset and OTP emails land in spam or get forged via domain spoofing unless SPF, DKIM, and DMARC align properly.',
        realWorldUse: 'Configuring transactional email providers (SES, Postmark, SendGrid) with cryptographic domain signatures.',
        explanation: [
          'SMTP (ports 25, 465, 587) pushes mail from a client (MUA) to mail transfer agents (MTAs). Because raw SMTP never verified the From header, attackers could forge sender domains trivially.',
          'SPF publishes authorized sending IP ranges in DNS TXT records; DKIM signs email headers and body hashes with a private key whose public key lives in DNS; DMARC binds both to the visible From domain.'
        ],
        howItWorks: 'Receiving MX servers fetch the From/Return-Path domain DNS TXT records, verify connecting IP against SPF and cryptographic header signature against DKIM selector, and enforce DMARC reject/quarantine policies.',
        syntax: 'v=spf1 include:spf.provider.com -all\nselector._domainkey.example.com TXT "v=DKIM1; k=rsa; p=MIIBIj..."',
        keyRules: [
          'SPF validates the envelope Return-Path IP, while DKIM protects message integrity across forwarders.',
          'SPF permits at most 10 DNS lookups (`include`, `a`, `mx`); exceeding 10 causes PermError.',
          'DMARC passes only if SPF or DKIM passes AND matches (`aligned` with) the visible Header.From domain.'
        ],
        commonMistakes: [
          'Using `?all` or `~all` forever with `p=none` in DMARC — spoofing attackers still deliver to users.',
          'Chaining 12 nested SPF `include:` statements and silently breaking DNS lookup limits.'
        ],
        terminology: [
          { term: 'SPF (Sender Policy Framework)', definition: 'DNS allowlist listing IP addresses permitted to send email for a domain.' },
          { term: 'DKIM (DomainKeys Identified Mail)', definition: 'Cryptographic signature attached in headers verifiable via domain DNS public key.' },
          { term: 'DMARC Alignment', definition: 'Policy requiring Header.From to share the organizational domain with validated SPF or DKIM.' }
        ],
        code: `function evaluateDmarc(spfPass, spfAligned, dkimPass, dkimAligned, policy) {
  const spfOk = spfPass && spfAligned;
  const dkimOk = dkimPass && dkimAligned;
  const pass = spfOk || dkimOk;
  return { pass, action: pass ? 'deliver' : policy };
}
console.log(JSON.stringify(evaluateDmarc(true, false, true, true, 'reject')));
console.log(JSON.stringify(evaluateDmarc(true, false, false, false, 'quarantine')));`,
        expectedOutput: `{"pass":true,"action":"deliver"}
{"pass":false,"action":"quarantine"}`,
        lineByLine: [
          { line: 'const spfOk = spfPass && spfAligned;', explanation: 'SPF satisfies DMARC only when both IP check and domain alignment succeed.' },
          { line: 'const pass = spfOk || dkimOk;', explanation: 'Either aligned SPF or aligned DKIM makes DMARC pass.' }
        ],
        exercise: {
          title: 'SPF Lookup Counter',
          question: 'Count total DNS-lookup directives (`include`, `a`, `mx`) in an SPF record string and flag `SAFE` if `<= 10`, else `PERMERROR`.',
          requirements: ['Split tokens by space', 'Count directives starting with include:, a, or mx'],
          starterCode: `function checkSpf(record) {
  // Return "count:N status:SAFE|PERMERROR"
}
console.log(checkSpf('v=spf1 include:a.com include:b.com a mx -all'));`,
          hint: 'Filter tokens matching `/^(include:|a$|mx$)/` and compare `count <= 10`.',
          testCases: [
            { input: '', expectedOutput: 'count:4 status:SAFE' }
          ],
          solutionCode: `function checkSpf(record) {
  const lookups = record.split(/\\s+/).filter(t => /^(include:|a$|mx$)/.test(t)).length;
  return \`count:\${lookups} status:\${lookups <= 10 ? 'SAFE' : 'PERMERROR'}\`;
}
console.log(checkSpf('v=spf1 include:a.com include:b.com a mx -all'));`,
          solutionExplanation: 'Splits the SPF string and tallies directives that trigger additional DNS queries against the RFC 10-lookup cap.'
        },
        mcqs: [
          { q: 'Which DNS record type stores SPF, DKIM public keys, and DMARC policies?', opts: ['MX', 'CNAME', 'TXT', 'SRV'], ans: 2, exp: 'All three email authentication mechanisms publish configuration strings in DNS `TXT` records.' },
          { q: 'What is the maximum number of DNS-querying mechanisms allowed during SPF evaluation?', opts: ['3', '10', '25', 'Unlimited'], ans: 1, exp: 'RFC 7208 caps DNS lookups at 10 to prevent amplification attacks.' },
          { q: 'Why does DKIM survive email forwarding better than SPF?', opts: ['Forwarders change connecting IPs (breaking SPF), whereas cryptographic header/body signatures stay intact', 'DKIM uses UDP', 'SPF has no DNS record', 'DMARC disables DKIM'], ans: 0, exp: 'As long as the forwarder leaves signed headers/body unaltered, DKIM verification still passes.' },
          { q: 'Which DMARC policy instructs receivers to reject unaligned spoofed mail outright?', opts: ['`p=none`', '`p=quarantine`', '`p=reject`', '`p=monitor`'], ans: 2, exp: '`p=reject` tells the receiving MTA to bounce non-compliant mail during SMTP.' },
          { q: 'Port 587 with STARTTLS is primarily used for:', opts: ['DNS zone transfers', 'Authenticated mail submission from client to MSA', 'IMAP folder deletion', 'ARP broadcasts'], ans: 1, exp: 'Port 587 is the standard message submission port with TLS upgrade.' }
        ]
      },
      {
        id: 'net-nat-traversal-webrtc',
        title: 'NAT Types, STUN, TURN & ICE Traversal',
        chapterTitle: 'NAT Traversal, STUN, TURN & ICE',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Port-Restricted vs Symmetric NAT', 'UDP Hole Punching', 'STUN Reflexive Candidates', 'TURN Relays'],
        shortSummary: 'Learn how peer-to-peer protocols punch through home/carrier NAT firewalls using ICE, STUN, and TURN.',
        whyImportant: 'Video calls, multiplayer games, and WebRTC data channels cannot open raw inbound sockets behind NAT without ICE orchestration.',
        realWorldUse: 'Deploying coturn clusters alongside WebRTC signaling servers for conferencing apps.',
        explanation: [
          'Network Address Translation maps private RFC 1918 LAN addresses to shared public IPs, dropping unsolicited inbound packets because no translation table entry exists yet.',
          'STUN lets a peer discover its public `ip:port` mapping. When both peers sit behind Symmetric NATs (which allocate a fresh port per destination), direct hole punching fails and ICE falls back to relaying encrypted media through a TURN server.'
        ],
        howItWorks: 'ICE gathers Host, Server-Reflexive (STUN), and Relay (TURN) candidates, sorts pairs by priority, and sends STUN connectivity checks to pick the lowest-latency working path.',
        syntax: 'candidate:1 1 UDP 2122252543 192.168.1.5 54120 typ host\ncandidate:2 1 UDP 1685987071 203.0.113.9 61204 typ srflx',
        keyRules: [
          'Host > Server-Reflexive (`srflx`) > Relay (`relay`) is the standard ICE preference order to minimize relay bandwidth costs.',
          'Symmetric NAT foils STUN hole punching because the public port assigned for the STUN server differs from the port assigned for the remote peer.',
          'TURN acts as a guaranteed fallback relay on public ports 443/3478 when corporate firewalls block UDP.'
        ],
        commonMistakes: [
          'Deploying WebRTC in production with STUN only — 15–20% of users behind symmetric or strict corporate NATs silently time out.',
          'Sending SDP offers before Trickle ICE finishes without multiplexing signaling properly.'
        ],
        terminology: [
          { term: 'STUN', definition: 'Lightweight protocol answering a client with its external public IP and mapped UDP port.' },
          { term: 'TURN', definition: 'Relay server forwarding packets between peers when direct peer-to-peer NAT traversal fails.' },
          { term: 'ICE (Interactive Connectivity Establishment)', definition: 'Framework systematically testing candidate pairs to choose the best direct or relayed path.' }
        ],
        code: `function pickBestIceCandidate(candidates) {
  const order = { host: 3, srflx: 2, relay: 1 };
  return [...candidates].sort((a, b) => (order[b.type] || 0) - (order[a.type] || 0))[0];
}
const best = pickBestIceCandidate([
  { type: 'relay', ip: '198.51.100.2' },
  { type: 'srflx', ip: '203.0.113.9' }
]);
console.log(best.type, best.ip);`,
        expectedOutput: `srflx 203.0.113.9`,
        lineByLine: [
          { line: 'const order = { host: 3, srflx: 2, relay: 1 };', explanation: 'Assigns higher preference to direct LAN and STUN paths over costlier TURN relays.' },
          { line: 'return [...candidates].sort(...)[0];', explanation: 'Selects the highest-priority reachable candidate without mutating the caller array.' }
        ],
        exercise: {
          title: 'Symmetric NAT Detection',
          question: 'Given two STUN external `ip:port` responses from different STUN servers, return `SYMMETRIC` if ports differ on the same IP, else `CONE`.',
          requirements: ['Compare mapped ports from server A and server B'],
          starterCode: `function detectNat(resA, resB) {
  // Return 'SYMMETRIC' or 'CONE'
}
console.log(detectNat({ ip: '203.0.113.5', port: 41002 }, { ip: '203.0.113.5', port: 58911 }));`,
          hint: 'Return `resA.port !== resB.port ? "SYMMETRIC" : "CONE"`.',
          testCases: [
            { input: '', expectedOutput: 'SYMMETRIC' }
          ],
          solutionCode: `function detectNat(resA, resB) {
  return resA.port !== resB.port ? 'SYMMETRIC' : 'CONE';
}
console.log(detectNat({ ip: '203.0.113.5', port: 41002 }, { ip: '203.0.113.5', port: 58911 }));`,
          solutionExplanation: 'Symmetric NAT allocates a distinct external port per remote destination IP:port tuple.'
        },
        mcqs: [
          { q: 'Why do production WebRTC deployments require TURN servers in addition to STUN?', opts: ['STUN encrypts video frames', 'Symmetric NATs and strict UDP firewalls block direct peer-to-peer hole punching', 'TURN lowers CPU usage on browsers', 'STUN only supports IPv6'], ans: 1, exp: 'When direct UDP hole punching fails, TURN relays media packets reliably.' },
          { q: 'What does an `srflx` candidate represent in ICE?', opts: ['Local loopback socket', 'Public IP:port discovered via STUN outside NAT', 'TCP TURN relay endpoint', 'Bluetooth MAC'], ans: 1, exp: '`srflx` means Server-Reflexive address as seen by a STUN server.' },
          { q: 'Which NAT behavior maps each destination IP:port to a different external source port?', opts: ['Full-Cone NAT', 'Symmetric NAT', 'Static 1:1 NAT', 'Bridge mode'], ans: 1, exp: 'Symmetric NAT changes the source port per destination, breaking STUN predictions.' },
          { q: 'ICE prefers `host` over `relay` primarily to:', opts: ['Increase jitter', 'Avoid hairpin/relay latency and server egress bandwidth bills', 'Bypass TLS', 'Disable congestion control'], ans: 1, exp: 'Direct local/STUN links cut latency and avoid relaying gigabytes through TURN.' },
          { q: 'WebRTC media channels primarily ride over:', opts: ['Plain FTP', 'SRTP over UDP with DTLS key exchange', 'Raw ICMP echo', 'HTTP/1.0 polling'], ans: 1, exp: 'DTLS-SRTP encrypts UDP media packets end-to-end.' }
        ]
      },
      {
        id: 'net-ipv6-ndp-slaac',
        title: 'IPv6 Addressing, CIDR Compression & NDP',
        chapterTitle: 'IPv6 Format, SLAAC & NDP',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['128-bit Hex Colon Notation', 'Zero Compression Rules', 'Link-Local fe80::/10', 'NDP Replaces ARP'],
        shortSummary: 'Read compressed IPv6 addresses unambiguously, distinguish link-local from global unicast ranges, and understand Neighbor Discovery.',
        whyImportant: 'Cloud VPCs, Kubernetes dual-stack clusters, and mobile ISP backbones actively use IPv6 where malformed `::` compression breaks ACL parsers.',
        realWorldUse: 'Writing dual-stack Nginx `listen [::]:443;` directives and matching IPv6 CIDR firewall allowlists.',
        explanation: [
          'IPv6 expands addresses from 32 bits (4.3 billion addresses) to 128 bits written as eight 16-bit hexadecimal groups separated by colons.',
          'Leading zeroes inside each group may be dropped, and one contiguous run of all-zero groups may collapse to `::` at most once per address so the original eight groups remain reconstructible.'
        ],
        howItWorks: 'Instead of IPv4 broadcast ARP, hosts join Solicited-Node Multicast groups via Neighbor Discovery Protocol (NDP over ICMPv6) and self-configure addresses with SLAAC Router Advertisements.',
        syntax: '2001:0db8:0000:0000:0000:ff00:0042:8329 -> 2001:db8::ff00:42:8329\nfe80::1ff:fe23:4567:890a  (link-local unicast)',
        keyRules: [
          'Double-colon `::` zero compression may appear at most once in an address; two `::` tokens render group counts ambiguous.',
          'IPv6 eliminates network broadcast (`255.255.255.255`), relying on multicast instead.',
          'Every IPv6 interface automatically maintains a link-local address in `fe80::/10` for local NDP.'
        ],
        commonMistakes: [
          'Writing `2001::85a3::1` with two double colons — strictly invalid per RFC 4291.',
          'Wrapping host+port without brackets (`2001:db8::1:8080` instead of `[2001:db8::1]:8080`).'
        ],
        terminology: [
          { term: 'NDP (Neighbor Discovery Protocol)', definition: 'ICMPv6 protocol handling router discovery, SLAAC, and MAC resolution (replacing ARP).' },
          { term: 'SLAAC', definition: 'Stateless Address Autoconfiguration allowing hosts to generate an IPv6 address from Router Advertisement prefixes.' },
          { term: 'Link-Local (`fe80::/10`)', definition: 'Non-routable address valid only on a single L2 link, used as next-hop in NDP and routing.' }
        ],
        code: `function expandIpv6(addr) {
  const parts = addr.split('::');
  if (parts.length > 2) throw new Error('Multiple :: not allowed');
  const left = parts[0] ? parts[0].split(':') : [];
  const right = parts[1] ? parts[1].split(':') : [];
  const zeros = parts.length === 2 ? Array(8 - left.length - right.length).fill('0000') : [];
  return [...left, ...zeros, ...right].map(h => h.padStart(4, '0')).join(':');
}
console.log(expandIpv6('2001:db8::42:8329'));`,
        expectedOutput: `2001:0db8:0000:0000:0000:0000:0042:8329`,
        lineByLine: [
          { line: "const parts = addr.split('::');", explanation: 'Splits once around the compressed zero run so missing middle groups can be counted.' },
          { line: ".map(h => h.padStart(4, '0')).join(':');", explanation: 'Restores omitted leading zeroes in every 16-bit hextet.' }
        ],
        exercise: {
          title: 'IPv6 Validation Guard',
          question: 'Write `isValidCompressedIpv6(addr)` returning `true` only if there is at most one `::` and total explicit/implicit groups never exceed 8.',
          requirements: ['Reject >1 occurrence of ::', 'Validate each hextet has 1..4 hex chars'],
          starterCode: `function isValidCompressedIpv6(addr) {
  // Return boolean
}
console.log(isValidCompressedIpv6('fe80::1'), isValidCompressedIpv6('2001::db8::1'));`,
          hint: 'Split by `::`; if `parts.length > 2` return `false`. Check remaining groups against hex regex `/^[0-9a-fA-F]{1,4}$/`.',
          testCases: [
            { input: '', expectedOutput: 'true false' }
          ],
          solutionCode: `function isValidCompressedIpv6(addr) {
  const parts = addr.split('::');
  if (parts.length > 2) return false;
  const groups = [...(parts[0] ? parts[0].split(':') : []), ...(parts[1] ? parts[1].split(':') : [])];
  if (parts.length === 1 && groups.length !== 8) return false;
  if (parts.length === 2 && groups.length >= 8) return false;
  return groups.every(g => /^[0-9a-fA-F]{1,4}$/.test(g));
}
console.log(isValidCompressedIpv6('fe80::1'), isValidCompressedIpv6('2001::db8::1'));`,
          solutionExplanation: 'Validates compression uniqueness, group budget, and 16-bit hex character bounds.'
        },
        mcqs: [
          { q: 'Why does IPv6 allow `::` zero compression at most once per address?', opts: ['Hex parsers only accept even length', 'Two `::` make it impossible to know how many zero groups belong in each gap', 'Routers drop even hex numbers', 'ARP requires fixed length'], ans: 1, exp: 'One `::` uniquely determines missing groups via `8 - explicitGroups`.' },
          { q: 'Which IPv6 protocol replaces IPv4 ARP for L3-to-MAC resolution?', opts: ['IGMP', 'NDP over ICMPv6', 'DHCPv4', 'BGP'], ans: 1, exp: 'Neighbor Discovery Protocol uses ICMPv6 Neighbor Solicitation / Advertisement.' },
          { q: 'How must an IPv6 literal with port 8080 be written in URLs?', opts: ['`2001:db8::1:8080`', '`[2001:db8::1]:8080`', '`2001:db8::1/8080`', '`{2001:db8::1}:8080`'], ans: 1, exp: 'Square brackets separate address colons from the trailing port colon.' },
          { q: 'What prefix identifies non-routable IPv6 link-local addresses?', opts: ['`127.0.0.1/8`', '`fe80::/10`', '`2001:db8::/32`', '`ff00::/8`'], ans: 1, exp: '`fe80::/10` is reserved for single-link communication.' },
          { q: 'How many total bits compose an IPv6 address?', opts: ['32', '64', '128', '256'], ans: 2, exp: 'IPv6 addresses are 128 bits long.' }
        ]
      },
      {
        id: 'net-sdn-vxlan-overlays',
        title: 'Container Overlay Networks, VXLAN & MTU Overheads',
        chapterTitle: 'VXLAN Overlays & Packet MTU',
        difficulty: 'Advanced',
        estimatedMinutes: 19,
        subtopics: ['Underlay vs Overlay Networks', 'VXLAN 24-bit VNI', '50-Byte Encapsulation Overhead', 'Path MTU Blackholes'],
        shortSummary: 'Understand how Kubernetes and cloud VPCs isolate multi-tenant virtual L2 networks over L3 fabrics using VXLAN, and why MTU mismatch causes hung connections.',
        whyImportant: 'Encapsulating inner packets inside UDP+VXLAN headers shrinks effective payload MTU; ignoring MSS clamping produces mysterious stalled TLS handshakes.',
        realWorldUse: 'Tuning Calico/Cilium CNI VXLAN MTU (`1450` instead of `1500`) in cloud Kubernetes clusters.',
        explanation: [
          'Traditional 802.1Q VLAN tags top out at 4,094 isolated networks across L2 switches. Multi-tenant clouds need millions of virtual networks routed across standard L3 spine-leaf fabrics.',
          'VXLAN wraps an entire inner Ethernet frame inside a UDP packet (port 4789) with a 24-bit VXLAN Network Identifier (16M segments). Adding 50 bytes of outer Ethernet + IPv4 + UDP + VXLAN headers reduces inner payload headroom from 1500 bytes to 1450 bytes.'
        ],
        howItWorks: 'VTEPs (VXLAN Tunnel Endpoints) on host kernels encapsulate outgoing pod/VM frames with an outer UDP header to the destination host IP, and decapsulate upon arrival.',
        syntax: '# Physical underlay MTU: 1500\n# Outer IP (20B) + UDP (8B) + VXLAN (8B) + Inner Eth (14B) = 50B overhead\n# Safe inner Pod/VM interface MTU: 1450 bytes',
        keyRules: [
          'Outer IP + UDP + VXLAN + Inner L2 adds 50 bytes of encapsulation overhead.',
          'If ICMP Fragmentation Needed packets are dropped (`ICMP blackhole`), oversized packets stall silently after TCP handshake.',
          'TCP MSS clamping (`MTU - 40` for IPv4 TCP) prevents DF-marked TCP segments from exceeding overlay MTU.'
        ],
        commonMistakes: [
          'Leaving pod `eth0` MTU at 1500 over a 1500-byte VXLAN underlay — TLS Certificate frames get fragmented or silently dropped.',
          'Blocking all ICMP types on security groups, breaking Path MTU Discovery (`PMTUD`).'
        ],
        terminology: [
          { term: 'VTEP (VXLAN Tunnel Endpoint)', definition: 'Host kernel component or switch interface performing VXLAN encapsulation and decapsulation.' },
          { term: 'VNI (VXLAN Network Identifier)', definition: '24-bit tenant/segment ID supporting up to 16.7 million isolated virtual networks.' },
          { term: 'PMTUD Blackhole', definition: 'Condition where large DF packets drop silently because firewalls block ICMP Fragmentation Needed replies.' }
        ],
        code: `function computeOverlayTcpMss(underlayMtu, vxlanOverhead = 50, ipTcpHeader = 40) {
  const innerMtu = underlayMtu - vxlanOverhead;
  return { innerMtu, tcpMss: innerMtu - ipTcpHeader };
}
console.log(JSON.stringify(computeOverlayTcpMss(1500)));`,
        expectedOutput: `{"innerMtu":1450,"tcpMss":1410}`,
        lineByLine: [
          { line: 'const innerMtu = underlayMtu - vxlanOverhead;', explanation: 'Subtracts the 50-byte VXLAN tunnel header envelope from physical link MTU.' },
          { line: 'return { innerMtu, tcpMss: innerMtu - ipTcpHeader };', explanation: 'Computes safe TCP segment payload size minus 20B IP + 20B TCP headers.' }
        ],
        exercise: {
          title: 'Packet Fragmentation Check',
          question: 'Given `underlayMtu`, `overhead`, and `packetSize`, return `"FORWARD"` if `packetSize + overhead <= underlayMtu`, else `"DROP_DF"`.',
          requirements: ['Account for full encapsulation total bytes'],
          starterCode: `function checkVtep(underlayMtu, overhead, packetSize) {
  // Return 'FORWARD' or 'DROP_DF'
}
console.log(checkVtep(1500, 50, 1450), checkVtep(1500, 50, 1480));`,
          hint: 'Compare `packetSize + overhead <= underlayMtu`.',
          testCases: [
            { input: '', expectedOutput: 'FORWARD DROP_DF' }
          ],
          solutionCode: `function checkVtep(underlayMtu, overhead, packetSize) {
  return packetSize + overhead <= underlayMtu ? 'FORWARD' : 'DROP_DF';
}
console.log(checkVtep(1500, 50, 1450), checkVtep(1500, 50, 1480));`,
          solutionExplanation: 'Checks total wire packet size against underlay MTU before outer UDP emission.'
        },
        mcqs: [
          { q: 'Why do Kubernetes VXLAN CNIs reduce pod interface MTU from 1500 to 1450?', opts: ['Linux limits pods to 1450', 'Outer IP + UDP + VXLAN + Inner Ethernet consumes 50 bytes per encapsulated frame', 'JSON compresses better at 1450', 'DNS requires 1450'], ans: 1, exp: '50B VXLAN encapsulation overhead leaves 1450B payload out of a 1500B Ethernet frame.' },
          { q: 'Which transport protocol carries VXLAN encapsulated frames?', opts: ['ICMP', 'UDP port 4789', 'SSH port 22', 'SCTP'], ans: 1, exp: 'VXLAN encapsulates L2 frames inside UDP datagrams.' },
          { q: 'A connection completes TCP handshake and small requests succeed, yet large TLS certificate responses hang. What is the classic culprit?', opts: ['BGP route flap', 'MTU / PMTUD blackhole dropping oversized DF packets', 'Wrong DNS TTL', 'Expired cookie'], ans: 1, exp: 'Small SYN/ACKs fit under MTU, while full-MTU responses drop silently when ICMP Frag-Needed is blocked.' },
          { q: 'How many virtual segments does VXLAN support via its 24-bit VNI compared to 12-bit 802.1Q VLANs?', opts: ['Equal (4,096)', '~16.7 million', '256', '65,535'], ans: 1, exp: '2^24 yields 16,777,216 virtual network IDs.' },
          { q: 'TCP MSS clamping prevents fragmentation by limiting:', opts: ['DNS TTL', 'Maximum application payload bytes inside each TCP segment', 'MAC address length', 'TLS key size'], ans: 1, exp: 'Clamping MSS during SYN/SYN-ACK negotiates smaller segments that fit inside the overlay MTU.' }
        ]
      },
      {
        id: 'net-qos-congestion-metrics',
        title: 'TCP Congestion Control, BBR, Tail Latency & Backpressure',
        chapterTitle: 'Congestion Control, CUBIC vs BBR & Tail Latency',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Bandwidth-Delay Product', 'Loss-Based CUBIC vs BBR', 'Bufferbloat Queueing', 'TCP Window Scaling'],
        shortSummary: 'Understand why network throughput collapses under packet loss or bloated buffers, and how CUBIC, BBR, and backpressure keep tail latency flat.',
        whyImportant: 'High-throughput microservices across cloud availability zones bottleneck on TCP window size (`BDP`) or bufferbloat long before NIC capacity maxes out.',
        realWorldUse: 'Enabling Linux `tcp_congestion_control=bbr` on CDN edge servers serving mobile users on lossy 4G/5G links.',
        explanation: [
          'Throughput across a WAN link is capped by `cwnd / RTT` regardless of NIC speed. The Bandwidth-Delay Product (`Bandwidth * RTT`) defines how many unacknowledged bytes must remain in flight to keep the pipe full.',
          'Loss-based algorithms like CUBIC keep filling intermediate router buffers until a packet drops (`bufferbloat`), spiking latency. Bottleneck Bandwidth and RTT (BBR) paces sends around estimated bottleneck rate and min-RTT without purposefully overflowing queues.'
        ],
        howItWorks: 'Receivers advertise `rwnd` while senders maintain congestion window `cwnd`, gating unacked bytes to `min(cwnd, rwnd)`. When buffers grow empty vs full, BBR modulates pacing rate directly.',
        syntax: 'BDP (bytes) = (Bandwidth_bps / 8) * RTT_seconds\n# Example: 1 Gbps * 50ms = 125 MB/s * 0.05s = 6.25 MB in flight',
        keyRules: [
          'Throughput cannot exceed `effectiveWindowBytes / RTT`, even on a 10 Gbps link.',
          'Deep router queues without AQM (`FQ-CoDel`) create bufferbloat: latency surges while packet loss hasn’t triggered CUBIC backoff yet.',
          'Application-level backpressure (HTTP/2 flow control, bounded queues) prevents slow consumers from OOMing senders.'
        ],
        commonMistakes: [
          'Assuming small default 64 KB TCP receive windows saturate cross-continental 100ms fiber links (64KB / 0.1s caps at ~5 Mbps!).',
          'Retrying timed-out requests aggressively without jitter during congestion, multiplying load (retry storm).'
        ],
        terminology: [
          { term: 'Bandwidth-Delay Product (BDP)', definition: 'Optimal bytes in flight needed to saturate a link: link capacity multiplied by round-trip time.' },
          { term: 'Bufferbloat', definition: 'Excessive latency caused by oversized queues in routers buffering packets instead of dropping/marking early.' },
          { term: 'BBR', definition: 'Congestion control pacing traffic from measured bottleneck bandwidth and min-RTT instead of waiting for packet drops.' }
        ],
        code: `function computeBdpKb(mbps, rttMs) {
  const bytesPerSec = (mbps * 1_000_000) / 8;
  const bdpBytes = bytesPerSec * (rttMs / 1000);
  return Math.round(bdpBytes / 1024);
}
console.log('BDP KB:', computeBdpKb(100, 80));`,
        expectedOutput: `BDP KB: 977`,
        lineByLine: [
          { line: 'const bytesPerSec = (mbps * 1_000_000) / 8;', explanation: 'Converts megabits per second into bytes per second.' },
          { line: 'const bdpBytes = bytesPerSec * (rttMs / 1000);', explanation: 'Multiplies byte rate by round-trip latency in seconds.' }
        ],
        exercise: {
          title: 'Effective Window Throughput Cap',
          question: 'Calculate max Mbps achievable when a socket window is `windowKb` kilobytes (1024 B) and `rttMs` milliseconds (`round(windowBits / rttSec / 1e6)` to 1 decimal).',
          requirements: ['Convert KB -> bits', 'Divide by RTT in seconds'],
          starterCode: `function maxThroughputMbps(windowKb, rttMs) {
  // Return string like "6.6 Mbps"
}
console.log(maxThroughputMbps(64, 80));`,
          hint: '`const bits = windowKb * 1024 * 8; const mbps = bits / (rttMs / 1000) / 1e6;`',
          testCases: [
            { input: '', expectedOutput: '6.6 Mbps' }
          ],
          solutionCode: `function maxThroughputMbps(windowKb, rttMs) {
  const bits = windowKb * 1024 * 8;
  const mbps = bits / (rttMs / 1000) / 1e6;
  return \`\${mbps.toFixed(1)} Mbps\`;
}
console.log(maxThroughputMbps(64, 80));`,
          solutionExplanation: 'Demonstrates how a small unscaled 64 KB TCP window caps high-RTT fiber throughput to 6.6 Mbps.'
        },
        mcqs: [
          { q: 'Even on a 10 Gbps link, why might a single unscaled 64 KB TCP connection with 80ms RTT stall near 6.6 Mbps?', opts: ['DNS throttling', 'Bandwidth-Delay Product bounds bytes-in-flight to `Window / RTT`', 'IPv6 checksum limits', 'MTU is too large'], ans: 1, exp: 'Sender stops and waits for ACKs once 64 KB sits unacknowledged in flight.' },
          { q: 'How does BBR differ fundamentally from TCP CUBIC?', opts: ['BBR removes TCP ACKs', 'BBR models bottleneck bandwidth and min-RTT instead of stuffing router buffers until packet loss', 'BBR only runs on Wi-Fi', 'BBR disables TLS'], ans: 1, exp: 'BBR probes delivery rate and min-RTT to minimize queuing latency.' },
          { q: 'What causes bufferbloat?', opts: ['Too small L1 cache', 'Oversized un-managed router/modem queues introducing hundreds of milliseconds of queuing delay', 'Zero TTL DNS records', 'Empty ARP caches'], ans: 1, exp: 'Routers holding huge queues delay every subsequent packet in line.' },
          { q: 'Why does blind immediate client retrying worsen network outages?', opts: ['Shrinks TCP headers', 'Amplifies request load onto already saturated queues (`retry storm`)', 'Fixes TLS handshakes', 'Drops DNS cache'], ans: 1, exp: 'Use exponential backoff + jitter and circuit breakers to prevent cascading overload.' },
          { q: 'Which TCP option allows windows larger than 64 KB?', opts: ['TCP Window Scaling (RFC 7323)', 'UDP Checksum', 'HTTP ETag', 'ICMP Redirect'], ans: 0, exp: 'Window scaling left-shifts the 16-bit window header during SYN negotiation.' }
        ]
      }
    ]
  },
  {
    id: 'net-m5-projects-interview',
    title: 'Module 5: Computer Networks Interviews & Protocol Simulators',
    description: 'Synthesize "What Happens When You Type URL" interviews alongside CIDR/Firewall tools and full Network Stack simulators.',
    topics: [
      {
        id: 'net-interview-prep',
        title: 'Top Computer Networks Interview Questions ("What Happens When You Type URL?")',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['End-to-end DNS -> ARP -> TCP -> TLS -> HTTP -> CDN trace', 'TCP vs UDP/QUIC tradeoffs', 'L4 vs L7 Load Balancing & CORS', 'Incident network triage'],
        shortSummary: 'Synthesize the complete end-to-end journey of a web request from keystroke through DNS, L2/L3 routing, TCP/QUIC, TLS 1.3, and CDN proxies.',
        whyImportant: '"What happens when you type `codepulse.dev` in your browser?" is the single most classic full-stack & infra systems interview question.',
        realWorldUse: 'SRE, Backend, and Cloud Architecture technical interviews.',
        explanation: [
          'Trace cleanly layer-by-layer: (1) Browser checks **HSTS** (`auto-upgrade HTTPS!`) + **DNS Cache** -> Recursive Resolver (`Root -> TLD -> Auth NS`); (2) OS checks subnet mask -> **ARP** for Gateway MAC -> **NAT/BGP** out; (3) **TCP 3-way** (or **QUIC 1-RTT**!) + **TLS 1.3 ECDHE** + **SNI** + Cert verification;',
          '(4) Edge **CDN / L7 Load Balancer** checks `Cache-Control` / `ETag`, handles TLS, routes via `XFF` -> Origin DB -> streams HTTP/2/3 compressed (`Brotli/gzip`) HTML -> Browser parses DOM!'
        ],
        howItWorks: 'Combines L2–L7 mechanics seamlessly with latency math (`DNS + TCP + TLS + TTFB`).',
        syntax: '// Keystroke -> HSTS/DNS -> ARP/GW -> TCP/QUIC -> TLS 1.3 -> L7/CDN -> App TTFB',
        keyRules: ['Mention **HSTS** auto-HTTPS upgrade & **ARP for Gateway MAC** (`not target server MAC!`)', 'Contrast **TLS 1.3 1-RTT + ECDHE PFS** cleanly', 'Tie back to **HTTP/2 Transport HoL vs HTTP/3 QUIC**'],
        commonMistakes: ['Claiming browser connects via ARP directly to Google’s server MAC address (`ARP stays on local LAN only!`)', 'Forgetting HTTP Keep-Alive & TLS session resumption'],
        terminology: [
          { term: 'HSTS Preload', definition: 'Strict Transport Security list telling browsers NEVER to send initial unencrypted HTTP even on port 80.' },
          { term: 'Brotli / Gzip Compression', definition: 'HTTP `Content-Encoding` compression shrinking text/JS/CSS responses ~70% over the wire.' }
        ],
        code: `const trace = ['1_HSTS_DNS', '2_ARP_GATEWAY', '3_TCP_OR_QUIC', '4_TLS13_SNI', '5_L7_CACHE_ORIGIN'];
console.log(trace.join(' -> '));`,
        expectedOutput: `1_HSTS_DNS -> 2_ARP_GATEWAY -> 3_TCP_OR_QUIC -> 4_TLS13_SNI -> 5_L7_CACHE_ORIGIN`,
        lineByLine: [{ line: 'console.log(trace.join(\' -> \'));', explanation: 'Summarizes exact 5-stage browser-to-origin packet lifecycle cleanly.' }],
        exercise: {
          title: 'Verify Pre-Flight & Total Request Latency Budget',
          question: 'Sum cold HTTP/2 request total RTT time (`15 ms` per RTT across `DNS(1) + TCP(1) + TLS1.3(1) + HTTP_REQ(1) = 4 RTTs * 15 = 60ms`) -> `"ColdMS:60"`.',
          requirements: ['Compute clean end-to-end RTT sum for cold HTTPS load'],
          starterCode: `const rtt = 15, steps = 4;\n// log "ColdMS:60"`,
          hint: 'Multiply `steps * rtt`.',
          testCases: [{ input: '', expectedOutput: 'ColdMS:60' }],
          solutionCode: `console.log('ColdMS:' + (4 * 15));`,
          solutionExplanation: 'Notice HTTP/3 QUIC + cached DNS cuts cold `4 RTTs` cleanly down to `2 RTTs` (`30ms`)!'
        },
        mcqs: [
          { q: 'Why does **HSTS (`Strict-Transport-Security`)** preload eliminate even the FIRST unencrypted `http:// -> 301 https://` redirect risk?', opts: ['Encrypts DNS', 'Browser switches straight to `https://` internally **BEFORE transmitting a single packet** over port 80!', 'Compresses HTML', 'Disables cookies'], ans: 1, exp: 'Defeats SSL-stripping Wi-Fi coffee-shop MITM attacks.' },
          { q: 'Which cache saves the `DNS (1 RTT)` step completely inside your OS/browser for repeating domain visits?', opts: ['ARP cache', 'OS/Browser **DNS Cache honoring `TTL`** (`plus DoH/Prefetch`)!', 'TCP RWND', 'Swap space'], ans: 1, exp: 'Warm visits skip straight to TCP/QUIC or reuse warm Keep-Alive connections!' },
          { q: 'Best compression algorithm for static text assets (`JS/CSS/HTML`) negotiated via `Accept-Encoding` on modern HTTPS CDNs?', opts: ['JPEG', '**Brotli (`br`)** (~15–25% smaller than `gzip` at same speed when pre-compressed!)', 'Base64', 'CSV'], ans: 1, exp: 'Remember NOT to compress already-compressed `.png`/`.webp`/`.woff2` binaries (`wastes CPU`).' },
          { q: 'True statement about **Keep-Alive (`Connection: keep-alive` / HTTP2)** on subsequent API calls?', opts: ['Re-runs 3-way handshake', 'Reuses the **already-open TCP + TLS connection (`0` handshake RTTs!)** skipping both SYN and TLS setup!', 'Drops `cwnd`', 'Uses UDP'], ans: 1, exp: 'And `cwnd` is already warmed past Slow Start!' },
          { q: 'Security layer missing if you ONLY configure **L7 HTTPS (`TLS`)** between Client and Load Balancer while talking plain HTTP internally across multi-tenant cloud nodes?', opts: ['No issue ever', 'Sniffable east-west plaintext inside shared cloud VPCs -> add **internal mTLS** cleanly!', 'Breaks DNS', 'Stops `ETag`'], ans: 1, exp: 'End-to-end / Zero-Trust mTLS secures internal traffic too.' }
        ]
      },
      {
        id: 'net-project-beginner-cidr-cors',
        title: 'Project 1 (Beginner): CIDR Subnet Planner & Zero-Trust CORS Gate',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['CIDR usable host calculator', 'Longest Prefix Match router', 'Strict Origin CORS allowlist', 'Clean unit assertions'],
        shortSummary: 'Build a combined **CIDR Capacity Calculator**, **Longest Prefix Match Router**, and **Strict CORS Allowlist Validator**.',
        whyImportant: 'Practicing exact subnet sizing and strict CORS origin allowlisting directly eliminates two common cloud bugs.',
        realWorldUse: 'VPC network planners and Express/Fastify CORS middleware guards.',
        explanation: ['Calculates CIDR capacity, selects longest matching subnet gateway, and checks CORS origins against strict allowlists.'],
        howItWorks: 'Combines bitwise power-of-2 math with descending mask length sorting and `URL.origin` normalization.',
        syntax: 'const usable = prefix >= 31 ? 2 ** (32 - prefix) : 2 ** (32 - prefix) - 2;',
        keyRules: ['Verify usable hosts subtract 2 (`network + broadcast`) cleanly', 'Sort matching routing prefixes strictly descending by `maskLen`', 'Never echo unvalidated `Origin` alongside credentials'],
        commonMistakes: ['Returning `2^N` without subtracting network/broadcast', 'Matching first routing rule instead of longest mask'],
        terminology: [
          { term: 'Subnet Planning', definition: 'Allocating CIDR masks sizing host ranges accurately without running out of IPs.' },
          { term: 'CORS Allowlist', definition: 'Server-side verified origin list permitted to make credentialed cross-origin calls.' }
        ],
        code: `function runNetToolkit() {
  const usable25 = (2 ** (32 - 25)) - 2;
  const routes = [{ p: '10.0.', m: 16, gw: 'R1' }, { p: '10.0.4.', m: 24, gw: 'R2' }];
  const hop = routes.filter((r) => '10.0.4.8'.startsWith(r.p)).sort((a, b) => b.m - a.m)[0].gw;
  const corsOk = ['https://codepulse.dev'].includes(new URL('https://codepulse.dev:443').origin);
  console.log('Hosts25:' + usable25 + ' Hop:' + hop + ' CORS:' + corsOk);
}
runNetToolkit();`,
        expectedOutput: `Hosts25:126 Hop:R2 CORS:true`,
        lineByLine: [{ line: 'console.log(\'Hosts25:\' + usable25 + \' Hop:\' + hop + \' CORS:\' + corsOk);', explanation: 'Computes `126` hosts on `/25`, picks specific `/24` (`R2`), and normalizes `:443` default origin match (`true`)!' }],
        exercise: {
          title: 'Subnet Partition & Stateless Reply Verifier',
          question: 'Split a `/24` (`256`) equally into `4` subnets logging host capacity per subnet (`256 / 4 - 2 = 62`) -> `"Subnets:4 UsableEach:62"`.',
          requirements: ['Apply clean `/26` host math per quarter-subnet'],
          starterCode: `const total24 = 256, parts = 4;\n// compute usable per subnet`,
          hint: 'Each quarter of `256` has `64` addresses -> `/26` yields `64 - 2 = 62` usable.',
          testCases: [{ input: '', expectedOutput: 'Subnets:4 UsableEach:62' }],
          solutionCode: `const total24 = 256, parts = 4;\nconsole.log('Subnets:' + parts + ' UsableEach:' + (total24 / parts - 2));`,
          solutionExplanation: 'Splitting a `/24` into `4` subnets yields four `/26` subnets of `62` usable hosts each.'
        },
        mcqs: [
          { q: 'New CIDR prefix obtained by splitting ONE **`/24`** subnet into **4 equal smaller subnets**?', opts: ['`/25`', '**`/26`** (steals `2` bits from host space: `24 + 2 = 26`!)', '`/28`', '`/22`'], ans: 1, exp: 'Every `+1` bit doubles subnet count and halves hosts.' },
          { q: 'Why did `new URL("https://codepulse.dev:443").origin` match `"https://codepulse.dev"`?', opts: ['Removed TLS', 'Standard URL origin parser strips explicit default port `443` (`80` for HTTP) cleanly!', 'Substring check', 'DNS lookup'], ans: 1, exp: 'Canonical origin equality handles default ports safely.' },
          { q: 'Why MUST `/26` subtract `2` for usable IPs in classic IPv4?', opts: ['Reserved for DNS', 'First address = **Network ID** (`.0`), last address = **Subnet Broadcast** (`.63`)!', 'Router takes 2', 'Switch takes 2'], ans: 1, exp: 'Note `/31` point-to-point router links reclaim both.' },
          { q: 'Security risk if `corsOk` checked `origin.endsWith("codepulse.dev")` instead of exact `includes()`?', opts: ['Slower regex', 'Attacker registers **`https://evil-codepulse.dev`** and passes `endsWith("codepulse.dev")`!', 'Breaks `:443`', 'Blocks localhost'], ans: 1, exp: 'ALWAYS check exact origin string or strict `===` hostname dot boundary!' },
          { q: 'Which route wins in `Longest Prefix Match` if `0.0.0.0/0` (`ISP`) and `10.0.0.0/8` (`VPN`) and `10.0.4.0/24` (`Subnet`) all match `10.0.4.8`?', opts: ['`0.0.0.0/0`', '`10.0.0.0/8`', '**`10.0.4.0/24`** (`/24` max prefix bits!)', 'Random choice'], ans: 2, exp: '24 > 8 > 0 deterministically.' }
        ]
      },
      {
        id: 'net-project-capstone-stack',
        title: 'Project 2 (Capstone): End-to-End Packet Flow, L4/L7 Balancer & Triage Engine',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 25,
        subtopics: ['DNS + ETag Cache + L7 XFF parsing', 'TCP cwnd/rwnd BDP pacing', 'Firewall stateful/stateless verifier', 'Full diagnostic summary'],
        shortSummary: 'Integrate **L7 X-Forwarded-For extraction**, **ETag `304` validation**, **TCP `min(cwnd, rwnd)` pacing**, and **Curl latency triage** into one network pipeline.',
        whyImportant: 'Unites application caching, security proxy header parsing, transport flow math, and diagnostics cleanly.',
        realWorldUse: 'Edge API gateway simulators and SRE network diagnostics pipelines.',
        explanation: ['Executes end-to-end request checks from trusted edge IP extraction through `ETag` conditional caching and TCP window bounds.'],
        howItWorks: 'Verifies edge security headers, determines cache hit (`304` vs `200`), checks TCP in-flight headroom, and isolates latency blame.',
        syntax: '// Trusted XFF + Cache Revalidate + TCP min(cwnd, rwnd) + Latency Triage',
        keyRules: ['Strip untrusted client XFF entries keeping verified rightmost hop', 'Return `304` cleanly on matching `ETag`', 'Respect `Math.min(cwnd, rwnd)` on TCP transmit windows'],
        commonMistakes: ['Trusting client-supplied leftmost XFF headers', 'Ignoring `rwnd` receiver backpressure when `cwnd` is huge'],
        terminology: [
          { term: 'Edge-to-Origin Pipeline', definition: 'Complete path tracing DNS, TLS termination, L7 XFF/ETag headers, and backend processing.' },
          { term: 'Congestion-Flow Gate', definition: 'Transport cap `min(cwnd, rwnd)` preventing both router overload and receiver buffer drops.' }
        ],
        code: `function runEdgePipeline() {
  const xff = ['fake.9.9.9', '198.51.100.7', '10.2.0.4'];
  const clientIp = xff[xff.length - 2]; // 1 trusted proxy
  const status = '"h1"' === '"h1"' ? 304 : 200;
  const maxInFlight = Math.min(64000, 32000);
  console.log('IP:' + clientIp + ' HTTP:' + status + ' Win:' + maxInFlight);
}
runEdgePipeline();`,
        expectedOutput: `IP:198.51.100.7 HTTP:304 Win:32000`,
        lineByLine: [{ line: 'console.log(\'IP:\' + clientIp + \' HTTP:\' + status + \' Win:\' + maxInFlight);', explanation: 'Extracts trusted IP past 1 edge LB, returns `304` ETag cache hit, and enforces `min(64k, 32k) = 32000` TCP cap!' }],
        exercise: {
          title: 'Multi-Stage Network Outage Classifier',
          question: 'Classify two incidents: `{ dnsOk: false } -> "DNS_ERR"` and `{ dnsOk: true, tcpErr: "ETIMEDOUT" } -> "FW_DROP"` logging `"DNS_ERR|FW_DROP"`.',
          requirements: ['Follow layered bottom-up DNS -> TCP -> TLS diagnostics cleanly'],
          starterCode: `function classifyOutage(p) {\n  // return DNS_ERR | PORT_CLOSED | FW_DROP | OK\n}\nconsole.log(classifyOutage({ dnsOk: false }) + '|' + classifyOutage({ dnsOk: true, tcpErr: 'ETIMEDOUT' }));`,
          hint: 'Check `!p.dnsOk` first, then `ECONNREFUSED` vs `ETIMEDOUT`.',
          testCases: [{ input: '', expectedOutput: 'DNS_ERR|FW_DROP' }],
          solutionCode: `function classifyOutage(p) { if (!p.dnsOk) return 'DNS_ERR'; if (p.tcpErr === 'ECONNREFUSED') return 'PORT_CLOSED'; if (p.tcpErr === 'ETIMEDOUT') return 'FW_DROP'; return 'OK'; }\nconsole.log(classifyOutage({ dnsOk: false }) + '|' + classifyOutage({ dnsOk: true, tcpErr: 'ETIMEDOUT' }));`,
          solutionExplanation: 'Enforces layered root-cause triage across DNS, L4 resets, and firewall drops.'
        },
        mcqs: [
          { q: 'Why did `runEdgePipeline()` return `32000` (`min(cwnd=64000, rwnd=32000)`) instead of `64000`?', opts: ['Dropped half packets', 'Receiver’s smaller **`rwnd = 32000`** limits send rate so the client app’s socket buffer won’t overflow!', 'NAT cap', 'DNS rule'], ans: 1, exp: 'Flow control protects the receiver even when the network pipe has spare room.' },
          { q: 'If `runEdgePipeline` saw `status = 304`, how many bytes did the origin server send in the HTTP response body?', opts: ['Full HTML (~50 KB)', '**`0` bytes** (`headers only confirming cached copy remains valid!`)', 'Half payload', '1,500 bytes'], ans: 1, exp: 'Huge bandwidth win on unchanged pages/APIs!' },
          { q: 'What happens if an attacker behind a proxy injects `X-Forwarded-For: 127.0.0.1`?', opts: ['Gets root shell', 'Because `extractTrustedClientIP` strips **`trustedProxyCount`** entries from the **RIGHT**, `127.0.0.1` on the left is safely ignored!', 'Crashes proxy', 'Bypasses TLS'], ans: 1, exp: 'Count proxies strictly from the **right**!' },
          { q: 'Faster alternative to opening `2` round-trips (`TCP + TLS 1.3`) when serving modern Chrome/Safari clients over unreliable mobile LTE?', opts: ['HTTP/1.0', '**HTTP/3 (QUIC over UDP)** combining handshake in **1 RTT** and isolating per-stream loss!', 'Telnet', 'Stateless NACL'], ans: 1, exp: 'Eliminates cross-stream TCP HoL stalling.' },
          { q: 'First tool to run on a Linux server showing `"Could not connect to localhost:5432"` (`ECONNREFUSED`)?', opts: ['Reinstall DNS', 'Run **`ss -tulpn`** (verify whether Postgres is actually running and listening on `:5432` vs crashed/different interface)!', 'Change BGP', 'Clear browser cookies'], ans: 1, exp: 'Checks active local listening sockets cleanly in 1 command.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'computer-networks-proj-1',
    title: 'HTTP/TCP Socket Demux, CORS & Cache-Control Inspector',
    difficulty: 'Intermediate',
    overview: 'Simulate TCP 4-tuple connection routing, strict CORS allowlists, and ETag `304` revalidation.',
    objectives: ['Route 4-tuple sessions independently on port 443', 'Reject spoofed CORS origins and serve `304` ETag hits'],
    requiredConcepts: ['4-Tuple TCP Sockets', 'Origin Allowlisting', 'ETag 304 Caching'],
    steps: ['Match `(srcIP, srcPort, dstIP, dstPort)`', 'Validate strict Origin equality', 'Return `304` on ETag hit'],
    sourceCode: `function inspect(origin, etag) {\n  const cors = ['https://codepulse.dev'].includes(origin);\n  const status = etag === '"v2"' ? 304 : 200;\n  return 'CORS:' + cors + ' Status:' + status;\n}\nconsole.log(inspect('https://codepulse.dev', '"v2"'));`,
    expectedResult: 'CORS:true Status:304',
    explanation: 'Models core browser security & caching behaviors across modern web stacks.',
    extensions: ['Strip right-hand trusted proxy hops in `X-Forwarded-For`', 'Add `SameSite=Lax; HttpOnly` checks'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'net-proj-cidr-router',
    title: 'CIDR Subnet Calculator & Longest-Prefix Router',
    difficulty: 'Beginner',
    overview: 'Compute `/N` usable host capacities and select longest-matching forwarding gateways.',
    objectives: ['Calculate `2^(32-N) - 2` usable hosts accurately', 'Match descending `/N` prefix masks'],
    requiredConcepts: ['CIDR Masks', 'Longest Prefix Match', 'RFC1918 Private Ranges'],
    steps: ['Compute usable subnet size', 'Filter matching prefixes', 'Select largest `maskLen` next-hop'],
    sourceCode: `const usable = (p) => (p >= 31 ? 2 ** (32 - p) : 2 ** (32 - p) - 2);\nconst routes = [{ p: '10.0.', m: 16, gw: 'R1' }, { p: '10.0.4.', m: 24, gw: 'R2' }];\nconst hop = routes.filter((r) => '10.0.4.8'.startsWith(r.p)).sort((a, b) => b.m - a.m)[0].gw;\nconsole.log(usable(25), hop);`,
    expectedResult: '126 R2',
    explanation: 'Prevents subnet IP exhaustion and visualizes L3 routing specificity.',
    extensions: ['Validate `172.16.0.0/12` bounds strictly', 'Account for 5 AWS VPC reserved IPs'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'net-proj-edge-gateway',
    title: 'L7 Edge Gateway & Latency Outage Triage Engine',
    difficulty: 'Advanced',
    overview: 'Combine trusted `XFF` IP parsing, TCP `min(cwnd, rwnd)` window pacing, and DNS/RST/Drop fault classification.',
    objectives: ['Prevent `XFF` header spoofing cleanly', 'Separate `ECONNREFUSED` RSTs from `ETIMEDOUT` drops'],
    requiredConcepts: ['L7 Reverse Proxy', 'Flow vs Congestion Control', 'curl Triage'],
    steps: ['Extract verified IP from rightmost proxies', 'Compute `min(cwnd, rwnd)` window cap', 'Classify DNS vs TCP RST vs Firewall Drop'],
    sourceCode: `const xff = ['spoof_1.1', '203.0.113.5', '10.0.0.2'];\nconst realIp = xff[xff.length - 2];\nconst win = Math.min(64000, 32000);\nconsole.log(realIp, win);`,
    expectedResult: '203.0.113.5 32000',
    explanation: 'Protects IP rate limiters and models transport flow pacing accurately.',
    extensions: ['Add `PMTUD` MSS clamping checks', 'Compute `ServerWaitMs = TTFB - TLS`'],
    languageLabel: 'JavaScript'
  }
];

export const batch6NetworksCourse = {
  modules,
  projects
};
