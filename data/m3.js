(function (T) {
  T.modules.push({
    id: 'm3',
    code: 'M3',
    title: 'System Architecture',
    desc: 'How systems are built and run, from computer systems and operating systems to networks, architecture styles, cloud, storage and high availability.',
    topics: [
      'Computer Architecture',
      'OS: Processes, Threads & Scheduling',
      'OS: Synchronization & Deadlock',
      'OS: Memory Management & Virtual Memory',
      'Networking Fundamentals: OSI & TCP/IP',
      'IP Addressing, Subnetting & Routing',
      'Network Protocols & Devices',
      'Architecture Styles',
      'Cloud Computing & Virtualization',
      'Storage, Availability & Performance'
    ],
    notes: [
      { topic: 'Computer Architecture',
        summary: 'The CPU executes instructions using the ALU, the control unit and registers, repeating the fetch-decode-execute cycle. Performance depends on the instruction set design, pipelining and a memory hierarchy that keeps frequently used data close to the CPU.',
        points: [
          '**CPU parts**: the **ALU** does arithmetic and logic; the **Control Unit (CU)** decodes instructions and sends control signals; **registers** are the fastest storage (PC = address of the next instruction, IR = current instruction, MAR/MDR = memory address/data, ACC = accumulator).',
          '**Instruction cycle**: fetch (read the instruction at the address in the PC, then increment the PC) -> decode (the CU interprets the opcode) -> execute (the ALU or another unit acts) -> write back (store the result). Interrupts are checked at the end of each cycle.',
          '**CISC vs RISC**: CISC (x86) has many complex, variable-length instructions that can work on memory directly, often with microprogrammed control. RISC (ARM, RISC-V) has simple fixed-length instructions, a load/store architecture, many registers and hardwired control, which makes pipelining easy.',
          '**Pipelining** overlaps the stages of several instructions (e.g. IF, ID, EX, MEM, WB) to raise throughput. Hazards: **structural** (two instructions need the same hardware), **data** (an instruction needs a result not yet written; fixed by forwarding or stalls), **control** (branches; fixed by prediction or flushing).',
          '**Memory hierarchy** (fastest, smallest and costliest first): registers -> cache (L1, L2, L3) -> main memory (RAM) -> SSD/HDD -> tape/archive.',
          '**Locality**: temporal (recently used data is likely reused soon, e.g. a loop counter) and spatial (nearby addresses are likely used soon, e.g. array elements). Caches work because of locality.',
          '**Cache mapping**: direct-mapped (each block has exactly one possible line; simple but more conflict misses), fully associative (any line; all tags compared in parallel), set-associative (k-way: any line within one set; the usual compromise).',
          '**Hit ratio** h = hits / total accesses. **Effective access time** (simple model): EAT = h x Tcache + (1 - h) x Tmemory. Example: h = 0.9, 10 ns cache, 100 ns memory -> 9 + 10 = 19 ns.',
          '**I/O methods**: programmed I/O / polling (the CPU busy-waits checking device status), interrupt-driven (the device signals the CPU when ready), **DMA** (a DMA controller moves a whole block between device and memory; the CPU only starts it and gets one interrupt at the end). A **bus** is a shared set of data, address and control lines.',
          '**Flynn\'s taxonomy**: SISD (classic single core), SIMD (one instruction on many data items: GPUs, vector units), MISD (rare, fault-tolerant systems), MIMD (multicore CPUs, clusters).'
        ],
        terms: [
          ['Program Counter (PC)', 'Register that holds the address of the next instruction to fetch.'],
          ['Pipeline hazard', 'A condition that stops the next instruction from running in its planned clock cycle.'],
          ['Hit ratio', 'Fraction of memory accesses that are found in the cache.'],
          ['DMA', 'Direct Memory Access: a controller transfers blocks between I/O and memory without the CPU copying each word.'],
          ['Spatial locality', 'Tendency to access addresses near ones that were just accessed.'],
          ['SIMD', 'Single Instruction, Multiple Data: one instruction applied to many data items at once.']
        ],
        tip: 'For EAT questions, read which model the question uses. If a miss costs cache time plus memory time, use h x Tc + (1 - h) x (Tc + Tm) instead. Always write the formula before plugging in numbers.' },

      { topic: 'OS: Processes, Threads & Scheduling',
        summary: 'A process is a program in execution with its own address space; threads are lighter units of execution inside a process. The CPU scheduler picks which ready process runs next, and exam questions usually ask you to compute average waiting time from a Gantt chart.',
        points: [
          '**Process vs thread**: threads of one process share code, global data, heap and open files, but each thread has its own program counter, registers and stack. Creating and switching threads is cheaper than for processes.',
          '**PCB (Process Control Block)** stores the process state, PID, program counter, CPU registers, scheduling info (priority), memory-management info and open files. A **context switch** saves the running process\'s state into its PCB and loads the next process\'s state from its PCB; it is pure overhead.',
          '**Five states**: New -> Ready (admitted); Ready -> Running (dispatch); Running -> Ready (interrupt, e.g. time slice expired); Running -> Waiting (I/O or event wait); Waiting -> Ready (I/O or event completion); Running -> Terminated (exit).',
          '**Formulas**: turnaround time = completion - arrival; waiting time = turnaround - burst; response time = first run - arrival.',
          '**FCFS**: non-preemptive and simple, but suffers the convoy effect (short jobs wait behind a long one).',
          '**SJF** (non-preemptive) gives the minimum average waiting time among non-preemptive schedules when all jobs are ready at time 0; **SRTF** is its preemptive version (a newly arrived job with a shorter remaining time preempts the running one). SRTF is optimal when arrival times differ. Both can starve long jobs.',
          '**Priority** scheduling (preemptive or not) can starve low-priority processes; **aging** gradually raises the priority of processes that have waited a long time.',
          '**Round Robin**: preemptive FCFS with a time quantum; good response time for time-sharing. A very large quantum behaves like FCFS; a very small one causes too many context switches.',
          '**Preemptive** schedulers can take the CPU away from a running process (RR, SRTF, preemptive priority); **non-preemptive** ones wait until it finishes or blocks (FCFS, SJF).',
          'Linux: `ps aux` lists processes, `top` shows them live, `kill -9 PID` sends SIGKILL (plain `kill PID` sends SIGTERM, a polite request, which is signal 15), `df -h` shows free space per file system, `chmod 755 file` sets rwxr-xr-x.'
        ],
        terms: [
          ['PCB', 'Kernel data structure holding everything the OS needs to stop and resume a process.'],
          ['Context switch', 'Saving one process\'s CPU state and loading another\'s.'],
          ['Time quantum', 'The maximum CPU time a process gets per turn in Round Robin.'],
          ['Starvation', 'A ready process waits indefinitely because others are always chosen first.'],
          ['Aging', 'Raising a waiting process\'s priority over time to prevent starvation.'],
          ['Convoy effect', 'In FCFS, many short processes wait behind one long process.']
        ],
        tip: 'Draw the Gantt chart first, then compute each waiting time as completion - arrival - burst. Check that the chart ends at the sum of all bursts (if the CPU is never idle).' },

      { topic: 'OS: Synchronization & Deadlock',
        summary: 'When threads or processes share data, the result can depend on timing (a race condition), so access to shared data must be synchronized. Careless synchronization can cause deadlock, where processes wait for each other forever.',
        points: [
          '**Race condition**: the outcome depends on the order in which threads run, e.g. two threads doing `counter += 1` (read-modify-write) and losing an update.',
          '**Critical-section requirements**: **mutual exclusion** (only one process inside at a time), **progress** (if none is inside, the choice of who enters next cannot be postponed forever), **bounded waiting** (a limit on how many times others can enter ahead of a process that has asked).',
          '**Mutex** (lock): acquire before the critical section, release after; in most systems only the owner unlocks it (Python\'s `threading.Lock` does not check ownership; `RLock` does). Python: `lock = threading.Lock()`, then `lock.acquire()` and `lock.release()` (or `with lock:`).',
          '**Semaphore**: an integer changed only by atomic `wait()` (P: take a unit, block if none is available) and `signal()` (V: return a unit, wake a waiter). A binary semaphore (0/1) acts like a lock; a counting semaphore counts identical resources.',
          '**Producer-consumer** with a buffer of N slots: `empty = N`, `full = 0`, `mutex = 1`. Producer: wait(empty), wait(mutex), add, signal(mutex), signal(full). Consumer: wait(full), wait(mutex), remove, signal(mutex), signal(empty). Calling wait(mutex) before wait(empty) can deadlock.',
          '**Monitor**: a high-level construct (e.g. Java `synchronized`) that lets only one thread be active inside it at a time; condition variables inside it provide `wait()` and `signal()`.',
          '**Coffman conditions** (all four must hold for deadlock): mutual exclusion, hold and wait, no preemption, circular wait.',
          '**Handling deadlock**: **prevention** (make one condition impossible, e.g. request all resources at once to break hold and wait, or request resources in a fixed numeric order to break circular wait); **avoidance** (grant a request only if the system stays in a safe state: Banker\'s algorithm); **detection and recovery** (find a cycle in the wait-for graph, then kill or roll back a process); or ignore it (ostrich approach).',
          '**Banker\'s algorithm**: Need = Max - Allocation. Repeatedly pick a process whose Need <= Available, let it finish and add its Allocation back to Available. If every process can finish, the state is **safe** and that order is a safe sequence. An unsafe state may (not must) lead to deadlock.'
        ],
        terms: [
          ['Race condition', 'Result depends on the unpredictable timing of concurrent threads.'],
          ['Critical section', 'Code that accesses shared data and must not run in two threads at once.'],
          ['Semaphore', 'Integer synchronization variable used only through atomic wait() and signal().'],
          ['Mutex', 'A lock that gives one thread at a time exclusive access.'],
          ['Monitor', 'Language construct that bundles shared data with procedures and allows one active thread inside.'],
          ['Safe state', 'A state in which some order exists that lets every process finish.']
        ],
        tip: 'In Banker\'s questions, write a small table of Max, Allocation and Need, then simulate Available step by step. A sequence is wrong as soon as one process in it needs more than is currently available.' },

      { topic: 'OS: Memory Management & Virtual Memory',
        summary: 'The OS allocates physical memory to processes and translates logical addresses to physical ones. Virtual memory lets a process run with only part of it in RAM, loading pages on demand and replacing others when memory is full.',
        points: [
          '**Contiguous allocation** into free holes: **first fit** (first hole big enough; fast), **best fit** (smallest hole big enough; leaves tiny leftovers), **worst fit** (largest hole). Example: holes 100, 500, 200, 300, 600 KB and a 212 KB request -> first fit 500, best fit 300, worst fit 600.',
          '**Internal fragmentation**: wasted space inside an allocated block (fixed partitions, the last page of a process). **External fragmentation**: enough total free memory, but split into non-contiguous holes (variable partitions, segmentation); fixed by compaction or by paging.',
          '**Paging**: logical memory is split into fixed-size pages and physical memory into frames of the same size; a page table maps page number -> frame number. Logical address = page number + offset. No external fragmentation, only a little internal fragmentation.',
          '**Segmentation**: memory is split into variable-size logical segments (code, data, stack), each with a base and a limit; it matches the programmer\'s view but causes external fragmentation.',
          '**TLB** (Translation Lookaside Buffer): a small, fast associative cache of recent page -> frame translations, so most translations skip the page-table lookup in memory.',
          '**Virtual memory / demand paging**: a page is loaded only when it is referenced. A **page fault** occurs when the referenced page is not in RAM: the OS traps, finds a free or victim frame, reads the page from disk, updates the page table and restarts the instruction.',
          '**Page replacement**: **FIFO** evicts the page loaded earliest; **LRU** evicts the page unused for the longest time; **Optimal (OPT)** evicts the page that will not be used for the longest time in the future (fewest faults; a benchmark, not implementable).',
          '**Belady\'s anomaly**: with FIFO, more frames can cause more faults (string 1,2,3,4,1,2,5,1,2,3,4,5: 9 faults with 3 frames, 10 with 4). LRU and OPT are stack algorithms and never show it.',
          '**Thrashing**: processes have fewer frames than their working sets, so they page-fault constantly; the CPU waits on the disk and CPU utilization drops, and an OS that then admits more processes makes it worse. Fixes: more RAM, fewer processes (lower degree of multiprogramming), working-set or page-fault-frequency control.'
        ],
        terms: [
          ['Frame', 'A fixed-size block of physical memory that holds one page.'],
          ['Page fault', 'Trap raised when a referenced page is not in physical memory.'],
          ['TLB', 'Cache of recent page-to-frame translations.'],
          ['Working set', 'The set of pages a process is actively using in a recent time window.'],
          ['Belady\'s anomaly', 'More frames giving more page faults, possible with FIFO.'],
          ['External fragmentation', 'Free memory broken into holes too small to use, though the total is enough.']
        ],
        tip: 'For page-fault counts, write one column per reference and mark F for each fault. The first references to distinct pages always fault until the frames fill, so count those before any replacement starts.' },

      { topic: 'Networking Fundamentals: OSI & TCP/IP',
        summary: 'Network models split communication into layers, each with its own job and data unit. TOPCIT often asks which layer does what, what its PDU is called, and how TCP differs from UDP.',
        points: [
          '**OSI 7 layers** (top-down): 7 Application (network services to users: HTTP, DNS), 6 Presentation (format, encryption, compression), 5 Session (dialog control, checkpoints), 4 Transport (end-to-end delivery, ports, segmentation), 3 Network (logical IP addressing, routing), 2 Data Link (MAC addressing, framing, error detection), 1 Physical (bits on the medium). Bottom-up mnemonic: "Please Do Not Throw Sausage Pizza Away".',
          '**PDUs**: data (layers 5-7), segment (TCP) or datagram (UDP) at layer 4, packet at layer 3, frame at layer 2, bits at layer 1.',
          '**TCP/IP 4-layer model**: Application (OSI 5-7), Transport (OSI 4), Internet (OSI 3), Network Access / Link (OSI 1-2).',
          '**Encapsulation**: going down at the sender, each layer adds its own header (the data link layer also adds a trailer, the FCS); the receiver removes them going up (decapsulation).',
          '**TCP**: connection-oriented, reliable (sequence numbers, ACKs, retransmission), in-order delivery, flow and congestion control, 20-60 byte header. Used by HTTP, HTTPS, FTP, SMTP, SSH.',
          '**UDP**: connectionless, no delivery guarantee, 8-byte header, low delay; used for DNS queries, DHCP, VoIP, live streaming and online games; supports broadcast and multicast.',
          '**Three-way handshake**: client SYN -> server SYN-ACK -> client ACK, then data flows. Closing uses FIN and ACK from each side.',
          '**Flow control** protects the **receiver** (sliding window: the receiver advertises how much it can accept). **Congestion control** protects the **network** (congestion window, slow start, AIMD).'
        ],
        terms: [
          ['PDU', 'Protocol Data Unit: the name of the data unit at a given layer.'],
          ['Encapsulation', 'Wrapping data with each lower layer\'s header (and trailer) on the way down.'],
          ['Port number', '16-bit transport-layer number that identifies an application process.'],
          ['Sliding window', 'TCP mechanism that limits unacknowledged data to what the receiver can hold.'],
          ['Three-way handshake', 'SYN, SYN-ACK, ACK exchange that opens a TCP connection.']
        ],
        tip: 'Flow control = receiver buffer; congestion control = the network. If a question mentions the advertised window or the receiver\'s buffer, the answer is flow control.' },

      { topic: 'IP Addressing, Subnetting & Routing',
        summary: 'An IPv4 address is a 32-bit number split into a network part and a host part by the subnet mask. Subnetting questions need quick block-size arithmetic, and routing questions compare how protocols learn paths.',
        points: [
          '**Classes** (first octet): A 1-126 (default /8), B 128-191 (/16), C 192-223 (/24), D 224-239 (multicast), E 240-255 (experimental). 127.x.x.x is loopback.',
          '**Private ranges** (RFC 1918, not routed on the Internet): 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0 to 172.31.255.255), 192.168.0.0/16. 169.254.x.x is APIPA (link-local).',
          '**CIDR** /n = number of network bits. Usable hosts per subnet = 2^(32 - n) - 2 (the network and broadcast addresses cannot be assigned). /24 -> 254, /25 -> 126, /26 -> 62, /27 -> 30, /28 -> 14, /30 -> 2.',
          '**Block size** = 256 - mask value in the interesting octet (/26 = .192 -> 64, /27 = .224 -> 32). The network address is the multiple of the block size at or below the host value; the broadcast address is the next network address minus 1.',
          'Example: 192.168.10.77/27 -> block 32 -> network 192.168.10.64, broadcast 192.168.10.95, usable .65 to .94.',
          '**IPv6**: 128-bit addresses written as eight groups of four hex digits; leading zeros may be dropped and one run of all-zero groups replaced by `::`. No broadcast (multicast and Neighbor Discovery replace ARP) and no header checksum.',
          '**Static routing**: routes entered by an administrator (simple, no protocol overhead, does not adapt to failures). **Dynamic routing**: routers learn and update routes with a routing protocol.',
          '**Distance vector** (RIP): sends its whole table to neighbors periodically, metric = hop count, maximum 15 hops, slow convergence. **Link state** (OSPF): floods link-state advertisements, every router builds the full map and runs Dijkstra\'s SPF algorithm, cost based on bandwidth, fast convergence, supports areas.',
          '**BGP**: path-vector exterior gateway protocol that routes between autonomous systems (the Internet backbone). RIP and OSPF are interior gateway protocols.',
          '**NAT** translates private addresses to public ones: static NAT (one-to-one), dynamic NAT (from a pool), **PAT / NAT overload** (many private hosts share one public IP, told apart by port numbers; what home routers do).'
        ],
        terms: [
          ['Subnet mask', '32-bit value whose 1 bits mark the network part of an address.'],
          ['CIDR', 'Classless notation /n giving the number of network bits.'],
          ['Broadcast address', 'Last address of a subnet (all host bits 1); reaches every host in it.'],
          ['Autonomous system', 'A network under one administration with its own routing policy, identified by an AS number.'],
          ['Link state', 'Routing method where each router knows the full topology and computes shortest paths.'],
          ['PAT', 'Port Address Translation: many hosts share one public IP using different ports.']
        ],
        tip: 'Find the block size first. For 10.1.1.130/26 the block is 64, so the subnet is 10.1.1.128 and the broadcast is 10.1.1.191. Remember to subtract 2 when asked for usable hosts.' },

      { topic: 'Network Protocols & Devices',
        summary: 'Application protocols each have a job and a well-known port, while network devices are classified by the OSI layer at which they make forwarding decisions. Expect matching questions on ports and on devices.',
        points: [
          '**Web**: HTTP (TCP 80) and HTTPS (HTTP over TLS, TCP 443). **DNS** (port 53, mostly UDP) resolves names such as www.example.com to IP addresses.',
          '**DHCP** (UDP 67 server / 68 client) gives a host its IP address, mask, gateway and DNS server automatically using **DORA**: Discover (client broadcast), Offer, Request, Acknowledge.',
          '**File transfer and remote access**: FTP (20 data, 21 control; plain text), SSH (22; encrypted remote shell; SFTP and SCP also run over SSH), Telnet (23; plain text, avoid).',
          '**Email**: SMTP (25) sends and relays mail; POP3 (110) downloads mail and usually deletes it from the server; IMAP (143) keeps mail on the server and syncs folders across devices.',
          '**ARP** finds the MAC address for a known IPv4 address on the local network. **ICMP** carries error and diagnostic messages (used by `ping` and `traceroute`) and has no port numbers.',
          '**Devices by layer**: hub and repeater (L1: repeat bits out of every port; one collision domain); switch and bridge (L2: forward frames using a MAC address table; each port is its own collision domain); router (L3: forwards packets between networks by IP address; separates broadcast domains); wireless access point (L2: bridges Wi-Fi clients to the wired LAN); gateway (can work up to L7, translating between different protocols).',
          '**Topologies**: bus (one shared cable), star (every node to a central switch; most common LAN), ring, mesh (many redundant links; high fault tolerance), tree / hybrid.',
          '**LAN** covers a building or campus, **MAN** a city, **WAN** links distant sites (the Internet is the largest WAN).',
          '**VLAN** logically splits one physical switch into separate broadcast domains (e.g. Students vs Faculty); traffic between VLANs needs a router or Layer 3 switch. Trunk links carry several VLANs using 802.1Q tags.'
        ],
        terms: [
          ['Well-known port', 'Port 0-1023 reserved for a standard service, e.g. 443 for HTTPS.'],
          ['DORA', 'Discover, Offer, Request, Acknowledge: the DHCP lease exchange.'],
          ['ARP', 'Address Resolution Protocol: IPv4 address -> MAC address on the LAN.'],
          ['Broadcast domain', 'Set of hosts that receive each other\'s broadcasts; routers and VLANs divide them.'],
          ['VLAN', 'Virtual LAN: a logical broadcast domain configured on switches.'],
          ['Gateway', 'Node that connects different networks or protocols; a host\'s default gateway is usually its router.']
        ],
        tip: 'Memorize ports as pairs: 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS.' },

      { topic: 'Architecture Styles',
        summary: 'An architecture style is a reusable way to organize components and their connections. TOPCIT asks you to recognize each style from its traits and to choose one for a scenario based on team size, scalability and complexity.',
        points: [
          '**Monolithic**: one codebase deployed as a single unit, usually with one database. Simple to build, test and deploy at first; hard to scale parts independently, and any change means redeploying everything.',
          '**Client-server**: clients send requests and a central server responds. **2-tier**: the client talks directly to the database server. **3-tier**: presentation tier (UI / web server) -> application tier (business logic) -> data tier (database). **n-tier** adds more layers (cache, API gateway).',
          '**Layered** style: each layer uses only the layer below it (e.g. presentation -> business -> persistence -> database); easy to understand and replace layers, but adds some overhead.',
          '**MVC**: **Model** (data and business rules), **View** (displays the data), **Controller** (handles user input, updates the model and selects the view). Separates the UI from the logic.',
          '**SOA**: coarse-grained, reusable enterprise services, often integrated through an **ESB** (Enterprise Service Bus) that routes, transforms and orchestrates messages.',
          '**Microservices**: small, independently deployable services, each owning its own data and talking through lightweight APIs (REST, messaging). Each service scales and deploys on its own, at the cost of distributed-system complexity (network failures, monitoring, data consistency).',
          '**Event-driven**: producers publish events to a broker or event bus (e.g. Kafka, RabbitMQ) and consumers react asynchronously; producers do not know who consumes, so coupling is very loose.',
          '**Peer-to-peer**: every node acts as both client and server (BitTorrent, blockchain); no central server and no single point of failure.',
          '**REST**: resources identified by URIs and handled with HTTP methods: GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE (remove); every request is stateless. GET, PUT and DELETE are idempotent; POST is not.',
          '**Middleware**: software between the OS and applications that handles communication and integration (message queues, RPC, object request brokers, transaction monitors).'
        ],
        terms: [
          ['Tier', 'A physically separable layer of an application, such as presentation, logic or data.'],
          ['MVC', 'Model-View-Controller pattern that separates data, display and input handling.'],
          ['ESB', 'Enterprise Service Bus: SOA middleware that routes and transforms messages between services.'],
          ['Microservice', 'A small service with one business capability, deployed and scaled independently.'],
          ['Idempotent', 'Repeating the same request has the same effect as sending it once.'],
          ['Middleware', 'Software layer that connects distributed applications and hides communication details.']
        ],
        tip: 'For "which architecture should this team use" questions, a small team with an uncertain product usually starts with a well-structured (modular) monolith; microservices pay off once teams, release frequency and scaling needs grow.' },

      { topic: 'Cloud Computing & Virtualization',
        summary: 'Cloud computing delivers computing resources on demand over a network and bills them by use. Virtualization and containers are the technologies underneath, so expect questions on service models, deployment models, hypervisors and containers.',
        points: [
          '**NIST 5 essential characteristics**: on-demand self-service, broad network access, resource pooling (multi-tenant), rapid elasticity, measured service (pay per use).',
          '**Service models and who manages what**: **IaaS** (provider: hardware, network, virtualization; customer: OS, runtime, apps, data; e.g. Amazon EC2), **PaaS** (provider also manages the OS and runtime; customer manages apps and data; e.g. Google App Engine, Heroku), **SaaS** (provider manages everything; customer only uses the app; e.g. Gmail, Microsoft 365).',
          '**Deployment models**: public (shared, provider-owned), private (one organization), community (several organizations with shared concerns, e.g. government agencies), hybrid (private and public connected, e.g. cloud bursting at peak load).',
          '**Hypervisor Type 1** (bare-metal, runs directly on the hardware: VMware ESXi, Microsoft Hyper-V, KVM, Xen) vs **Type 2** (hosted, runs on top of a host OS: Oracle VirtualBox, VMware Workstation).',
          '**VM vs container**: each VM has its own full guest OS (strong isolation, heavier, slower to boot); containers share the host OS kernel and package only the app and its libraries (lightweight, start in seconds, portable).',
          '**Docker**: a Dockerfile builds an image with `FROM` (base image), `WORKDIR`, `COPY`, `RUN` (command run at build time), `EXPOSE` (documents the listening port) and `CMD` (default command when the container starts). `docker run -d -p 8080:80 nginx` runs detached and maps host port 8080 to container port 80.',
          '**Kubernetes** orchestrates containers: a **pod** is the smallest deployable unit; a **deployment** keeps the desired number of replicas running; a **service** gives pods a stable network endpoint. Commands: `kubectl get pods`, `kubectl scale deployment web --replicas=3`, `kubectl apply -f app.yaml`.',
          '**Serverless / FaaS** (AWS Lambda, Azure Functions): you deploy functions, the provider runs them when events arrive and scales them (even to zero); you pay per execution.',
          '**Edge computing** processes data close to where it is produced (IoT devices, local gateways) to cut latency and the bandwidth sent to the central cloud.'
        ],
        terms: [
          ['Rapid elasticity', 'Resources scale out and in quickly, often automatically, to match demand.'],
          ['Multi-tenancy', 'Many customers share the same pooled infrastructure, isolated from each other.'],
          ['Hypervisor', 'Software that creates and runs virtual machines.'],
          ['Container', 'Isolated process with its own filesystem that shares the host OS kernel.'],
          ['Pod', 'Smallest deployable Kubernetes unit: one or more containers sharing network and storage.'],
          ['Serverless', 'Model where the provider runs your code on demand and you manage no servers.']
        ],
        tip: 'For responsibility questions, the line moves up the stack: IaaS = you patch the OS, PaaS = you manage only your code and data, SaaS = you manage only your data and user settings.' },

      { topic: 'Storage, Availability & Performance',
        summary: 'Systems stay available through redundancy at every level: disks (RAID), servers (clusters and load balancers) and whole sites (disaster recovery). Expect calculations of RAID capacity, availability and downtime.',
        points: [
          '**RAID 0**: striping, no redundancy, capacity N x disk, fastest; one failed disk loses everything. **RAID 1**: mirroring, 50% capacity, survives one disk failure. **RAID 5**: striping with distributed parity, minimum 3 disks, capacity (N - 1) x disk, survives 1 failure. **RAID 6**: double distributed parity, minimum 4 disks, capacity (N - 2) x disk, survives 2 failures. **RAID 10** (1+0): stripe of mirrors, minimum 4 disks, 50% capacity, survives one failure in each mirror pair.',
          'Example: 5 x 4 TB disks in RAID 5 -> (5 - 1) x 4 = 16 TB usable; in RAID 6 -> 12 TB; in RAID 0 -> 20 TB.',
          '**DAS** (storage attached directly to one server), **NAS** (file-level storage shared over the LAN using NFS or SMB), **SAN** (block-level storage over a dedicated network such as Fibre Channel or iSCSI; servers see it as local disks).',
          '**Availability** = MTBF / (MTBF + MTTR). MTBF = mean time between failures (reliability); MTTR = mean time to repair. A higher MTBF or a lower MTTR raises availability.',
          '**Downtime per year** (8,760 hours): 99% -> 87.6 h; 99.9% -> 8.76 h; 99.99% -> about 52.6 min; 99.999% ("five nines") -> about 5.26 min.',
          '**Load balancing algorithms**: round robin, weighted round robin, least connections, IP hash (same client to the same server), least response time. Load balancers also run health checks and stop sending traffic to failed servers.',
          '**Failover clusters**: **active-active** (all nodes serve traffic and share the load) vs **active-standby** (a passive node takes over only when the active one fails). The goal is to remove every single point of failure (SPOF).',
          '**Scale up** (vertical: a bigger CPU or more RAM in one machine; limited by hardware) vs **scale out** (horizontal: more machines behind a load balancer; suits cloud and stateless apps).',
          '**RTO** (Recovery Time Objective): the maximum acceptable time to restore service. **RPO** (Recovery Point Objective): the maximum acceptable data loss, measured as time since the last good backup or replica.',
          '**DR sites**: **hot** (fully equipped, data replicated in near real time; recovery in minutes), **warm** (hardware and network ready, data restored from recent backups; hours to a day or more), **cold** (space, power and cabling only; days to weeks). Cost rises with readiness.'
        ],
        terms: [
          ['MTBF', 'Mean Time Between Failures: average operating time between failures.'],
          ['MTTR', 'Mean Time To Repair: average time to restore a failed component.'],
          ['RTO', 'Maximum tolerable time to bring a service back after a disaster.'],
          ['RPO', 'Maximum tolerable amount of data loss, expressed in time.'],
          ['SAN', 'Storage Area Network: dedicated network giving servers block-level storage.'],
          ['SPOF', 'Single point of failure: one component whose failure stops the whole system.']
        ],
        tip: 'RTO is about how fast you get back up; RPO is about how much data you can lose. Nightly backups mean an RPO of up to 24 hours, no matter how fast you can restore.' }
    ]
  });

  var M = 'm3';
  var T1 = 'Computer Architecture',
      T2 = 'OS: Processes, Threads & Scheduling',
      T3 = 'OS: Synchronization & Deadlock',
      T4 = 'OS: Memory Management & Virtual Memory',
      T5 = 'Networking Fundamentals: OSI & TCP/IP',
      T6 = 'IP Addressing, Subnetting & Routing',
      T7 = 'Network Protocols & Devices',
      T8 = 'Architecture Styles',
      T9 = 'Cloud Computing & Virtualization',
      T10 = 'Storage, Availability & Performance';

  T.questions.push(
    // ---------- 1. Computer Architecture ----------
    { id: 'm3-001', module: M, topic: T1, difficulty: 'easy', type: 'mcq',
      prompt: 'Which CPU component performs arithmetic operations (such as addition) and logical operations (such as AND and comparison)?',
      choices: ['Control Unit (CU)', 'Arithmetic Logic Unit (ALU)', 'Program Counter (PC)', 'Memory Address Register (MAR)'],
      answer: 1,
      explanation: 'The **ALU** carries out arithmetic and logic. The control unit decodes instructions and directs the other parts; the PC and MAR are registers that hold addresses, not processing units.' },

    { id: 'm3-002', module: M, topic: T1, difficulty: 'easy', type: 'order',
      prompt: 'Put the steps of the basic instruction cycle in order.',
      items: [
        'Fetch: read the instruction at the address in the PC into the IR',
        'Decode: the control unit interprets the opcode and operands',
        'Execute: the ALU or another unit performs the operation',
        'Write back: store the result in a register or memory'
      ],
      explanation: 'The CPU repeats **fetch -> decode -> execute -> write back** for every instruction; the PC is incremented during fetch so it points to the next instruction.' },

    { id: 'm3-003', module: M, topic: T1, difficulty: 'medium', type: 'mcq',
      prompt: 'Which feature is typical of a **RISC** processor rather than a CISC processor?',
      choices: [
        'Variable-length instructions with many complex addressing modes',
        'Microprogrammed control so one instruction can take many cycles',
        'Fixed-length instructions with a load/store architecture and many registers',
        'Arithmetic instructions that operate directly on memory operands'
      ],
      answer: 2,
      explanation: 'RISC uses simple fixed-length instructions, accesses memory only through load and store, and has many registers, which makes pipelining easy. The other three choices describe CISC designs such as x86.' },

    { id: 'm3-004', module: M, topic: T1, difficulty: 'medium', type: 'mcq',
      prompt: 'In a 5-stage pipeline, `ADD R1, R2, R3` is immediately followed by `SUB R4, R1, R5`. SUB needs R1 before ADD has written it back. What kind of hazard is this?',
      choices: ['Data hazard', 'Structural hazard', 'Control hazard', 'Cache coherence problem'],
      answer: 0,
      explanation: 'An instruction depending on a result that is not yet written is a **data hazard** (read-after-write), handled by forwarding or stalling. A structural hazard is a conflict over the same hardware; a control hazard comes from branches.' },

    { id: 'm3-005', module: M, topic: T1, difficulty: 'hard', type: 'short',
      prompt: 'A system has a cache with a 10 ns access time and main memory with a 100 ns access time. The cache hit ratio is 90%. Using EAT = h x Tc + (1 - h) x Tm, what is the effective access time in ns?',
      answer: ['19', '19 ns', '19ns', '19.0', '19.0 ns'],
      explanation: 'EAT = 0.9 x 10 + 0.1 x 100 = 9 + 10 = **19 ns**. (If a question says a miss costs the cache lookup plus memory, use 0.1 x 110 instead, giving 20 ns.)' },

    { id: 'm3-006', module: M, topic: T1, difficulty: 'medium', type: 'multi',
      prompt: 'Which statements about caches and I/O are correct? Select all that apply.',
      choices: [
        'With DMA, a controller moves a whole block to memory and the CPU is interrupted only when the transfer ends',
        'Polling uses the CPU more efficiently than interrupts when a device is rarely ready',
        'In a direct-mapped cache, each memory block can be placed in exactly one cache line',
        'A fully associative cache needs no tag comparison',
        'Reading a[0], a[1], a[2] ... in order mainly benefits from spatial locality'
      ],
      answer: [0, 2, 4],
      explanation: 'DMA frees the CPU during block transfers; direct mapping gives each block one fixed line; sequential array access uses spatial locality. Polling wastes CPU cycles checking a device that is rarely ready, and a fully associative cache must compare the tags of all lines.' },

    { id: 'm3-007', module: M, topic: T1, difficulty: 'easy', type: 'mcq',
      prompt: 'A GPU applies the same instruction to thousands of data elements at the same time. In Flynn\'s taxonomy, this is:',
      choices: ['SISD', 'MIMD', 'MISD', 'SIMD'],
      answer: 3,
      explanation: '**SIMD** = single instruction, multiple data, as in GPUs and vector units. MIMD describes multicore CPUs where each core runs its own instruction stream.' },

    // ---------- 2. Processes, Threads & Scheduling ----------
    { id: 'm3-008', module: M, topic: T2, difficulty: 'easy', type: 'mcq',
      prompt: 'Which of the following is **shared** by all threads of the same process?',
      choices: ['Program counter', 'Stack', 'Heap and global variables', 'CPU register values'],
      answer: 2,
      explanation: 'Threads share the process\'s code, global data, heap and open files. Each thread keeps its own program counter, registers and stack so it can run independently.' },

    { id: 'm3-009', module: M, topic: T2, difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the five-state process model. Fill the three missing states and the two missing transition labels.',
      diagram: {
        cols: 5, rows: 3,
        nodes: [
          { id: 'new', col: 0, row: 0, shape: 'round', text: 'New' },
          { id: 'rdy', col: 1, row: 1, shape: 'round', slot: 1 },
          { id: 'run', col: 3, row: 1, shape: 'round', slot: 2 },
          { id: 'wt', col: 2, row: 2, shape: 'round', slot: 3 },
          { id: 'term', col: 4, row: 0, shape: 'round', text: 'Terminated' }
        ],
        edges: [
          { from: 'new', to: 'rdy', label: 'admitted' },
          { from: 'rdy', to: 'run', label: 'dispatch / interrupt', arrow: 'both' },
          { from: 'run', to: 'wt', slot: 4 },
          { from: 'wt', to: 'rdy', slot: 5 },
          { from: 'run', to: 'term', label: 'exit' }
        ]
      },
      bank: ['Ready', 'Running', 'Waiting', 'I/O or event wait', 'I/O or event completion', 'Zombie', 'Time slice expired', 'Deadlocked'],
      answer: { 1: 'Ready', 2: 'Running', 3: 'Waiting', 4: 'I/O or event wait', 5: 'I/O or event completion' },
      explanation: 'An admitted process enters **Ready**, is dispatched to **Running**, and goes back to Ready on an interrupt (e.g. time slice expired). If it must wait for I/O it moves to **Waiting**, and returns to Ready (not straight to Running) when the I/O completes.' },

    { id: 'm3-010', module: M, topic: T2, difficulty: 'medium', type: 'short',
      prompt: 'Three processes arrive at time 0 in the order P1, P2, P3 with CPU bursts of 8, 4 and 6 ms. Using **Round Robin with a quantum of 4 ms**, what is the average waiting time in ms?',
      answer: ['8', '8 ms', '8ms', '8.0', '8.0 ms'],
      explanation: 'Gantt chart: P1 0-4, P2 4-8 (done), P3 8-12, P1 12-16 (done), P3 16-18 (done). Waiting = completion - burst: P1 16 - 8 = 8, P2 8 - 4 = 4, P3 18 - 6 = 12. Average = (8 + 4 + 12) / 3 = **8 ms**.' },

    { id: 'm3-011', module: M, topic: T2, difficulty: 'hard', type: 'mcq',
      prompt: 'Using **SRTF** (preemptive SJF), what is the average waiting time for these processes?',
      code: { lang: 'text', text: 'Process  Arrival  Burst\nP1       0        8\nP2       1        4\nP3       2        9\nP4       3        5' },
      choices: ['7.75 ms', '6.5 ms', '8.75 ms', '7.0 ms'],
      answer: 1,
      explanation: 'Gantt: P1 0-1, P2 1-5, P4 5-10, P1 10-17, P3 17-26. Waiting = completion - arrival - burst: P1 17-0-8 = 9, P2 5-1-4 = 0, P3 26-2-9 = 15, P4 10-3-5 = 2, so 26 / 4 = **6.5 ms**. 7.75 is non-preemptive SJF and 8.75 is FCFS.' },

    { id: 'm3-012', module: M, topic: T2, difficulty: 'medium', type: 'order',
      prompt: 'Put the steps of a context switch from process A to process B in order.',
      items: [
        'A timer interrupt or system call transfers control to the kernel',
        'The kernel saves A\'s CPU state (PC, registers) into A\'s PCB',
        'With A\'s state saved, the scheduler selects process B from the ready queue',
        'The kernel loads B\'s saved state from B\'s PCB',
        'Execution resumes in process B where it last stopped'
      ],
      explanation: 'The OS must first gain control (interrupt or trap), save the old state into the PCB, choose the next process, restore that process\'s state, and then return to user mode in B. No useful work is done during the switch, so it is overhead.' },

    { id: 'm3-013', module: M, topic: T2, difficulty: 'easy', type: 'mcq',
      prompt: 'Under priority scheduling, a low-priority process never gets the CPU because higher-priority processes keep arriving. Which technique solves this?',
      choices: ['Aging', 'Thrashing', 'Spooling', 'Swapping'],
      answer: 0,
      explanation: '**Aging** gradually raises the priority of a process the longer it waits, so it eventually runs and starvation is prevented. Thrashing is excessive paging, not a scheduling fix.' },

    { id: 'm3-014', module: M, topic: T2, difficulty: 'medium', type: 'code', lang: 'bash',
      prompt: 'Complete the Linux commands described in the comments.',
      template: '# list every running process with its PID, CPU and memory use\n{{1}} aux\n\n# force-kill the process whose PID is 4321 (SIGKILL)\nkill {{2}} 4321\n\n# show used and free space of each mounted file system in human-readable units\n{{3}} -h\n\n# give the owner rwx and the group and others r-x on deploy.sh\nchmod {{4}} deploy.sh',
      blanks: { 1: ['ps'], 2: ['-9'], 3: ['df'], 4: ['755'] },
      bank: ['ps', 'top', '-9', '-15', 'df', 'du', '755', '644'],
      explanation: '`ps aux` lists processes; `kill -9` sends SIGKILL (`-15` is SIGTERM, a polite request that can be ignored); `df -h` reports file-system space (`du` reports how much space files and folders use); 755 = rwx (7), r-x (5), r-x (5).' },

    // ---------- 3. Synchronization & Deadlock ----------
    { id: 'm3-015', module: M, topic: T3, difficulty: 'easy', type: 'mcq',
      prompt: 'Two threads each run `counter = counter + 1` 1,000 times on a shared variable with no locking. The final value is sometimes less than 2,000. What is this problem called?',
      choices: ['Deadlock', 'Race condition', 'Starvation', 'Livelock'],
      answer: 1,
      explanation: 'The read-modify-write steps interleave, so one update overwrites another: the result depends on timing, which is a **race condition**. Nothing is blocked forever, so it is not deadlock or starvation.' },

    { id: 'm3-016', module: M, topic: T3, difficulty: 'medium', type: 'multi',
      prompt: 'Which are the four necessary (Coffman) conditions for deadlock? Select all that apply.',
      choices: ['Mutual exclusion', 'Hold and wait', 'Starvation', 'No preemption', 'Circular wait', 'Belady\'s anomaly'],
      answer: [0, 1, 3, 4],
      explanation: 'Deadlock needs **mutual exclusion, hold and wait, no preemption and circular wait** all at once; breaking any one prevents it. Starvation is a different problem (waiting indefinitely while others progress), and Belady\'s anomaly concerns page replacement.' },

    { id: 'm3-017', module: M, topic: T3, difficulty: 'hard', type: 'code', lang: 'c',
      prompt: 'Complete this bounded-buffer (producer-consumer) solution for a buffer of **N** slots using semaphores.',
      template: 'semaphore empty = {{1}};   // free slots\nsemaphore full  = 0;     // filled slots\nsemaphore mutex = 1;     // protects the buffer\n\nvoid producer() {\n  while (true) {\n    item = produce();\n    {{2}}(empty);\n    wait(mutex);\n    buffer.add(item);\n    signal(mutex);\n    {{3}}(full);\n  }\n}\n\nvoid consumer() {\n  while (true) {\n    {{4}}(full);\n    wait(mutex);\n    item = buffer.remove();\n    signal(mutex);\n    signal({{5}});\n    consume(item);\n  }\n}',
      blanks: { 1: ['N'], 2: ['wait'], 3: ['signal'], 4: ['wait'], 5: ['empty'] },
      bank: ['N', '0', '1', 'wait', 'signal', 'empty', 'full', 'mutex'],
      explanation: 'All N slots start free, so `empty = N`. The producer waits for a free slot and then signals `full`; the consumer waits for a full slot and then signals `empty`. `mutex` only guards the buffer itself.' },

    { id: 'm3-018', module: M, topic: T3, difficulty: 'medium', type: 'code', lang: 'python', caseSensitive: true,
      prompt: 'Fill in the blanks so the four threads never lose an update and the program always prints 400000. (Python is case-sensitive.)',
      template: 'import threading\n\ncounter = 0\nlock = threading.{{1}}()\n\ndef worker():\n    global counter\n    for _ in range(100000):\n        lock.{{2}}()\n        counter += 1\n        lock.{{3}}()\n\nthreads = [threading.Thread(target=worker) for _ in range(4)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(counter)',
      blanks: { 1: ['Lock', 'RLock', 'Semaphore', 'BoundedSemaphore'], 2: ['acquire'], 3: ['release'] },
      explanation: '`threading.Lock()` creates a mutex; `acquire()` before and `release()` after `counter += 1` make the increment a critical section. The shorter form `with lock:` does the same thing and releases the lock even if an exception occurs.' },

    { id: 'm3-019', module: M, topic: T3, difficulty: 'hard', type: 'mcq',
      prompt: 'A system has 12 tape drives. Using the Banker\'s algorithm, which sequence is a **safe sequence**?',
      code: { lang: 'text', text: 'Process  Max  Allocation\nP0       10   5\nP1       4    2\nP2       9    2' },
      choices: ['<P0, P1, P2>', '<P1, P2, P0>', '<P2, P1, P0>', '<P1, P0, P2>'],
      answer: 3,
      explanation: 'Available = 12 - (5 + 2 + 2) = 3; Need = P0 5, P1 2, P2 7. P1 (2 <= 3) finishes -> Available 5; P0 (5 <= 5) finishes -> 10; P2 (7 <= 10) finishes -> 12. Starting with P0 or P2 fails (need > 3), and P2 cannot go second (7 > 5).' },

    { id: 'm3-020', module: M, topic: T3, difficulty: 'hard', type: 'mcq',
      prompt: 'A system requires every process to request **all** the resources it will need before it starts running. Which deadlock strategy is this, and which condition does it remove?',
      choices: [
        'Deadlock avoidance, because it checks for a safe state',
        'Deadlock prevention, because it breaks the hold-and-wait condition',
        'Deadlock detection, because it breaks the circular-wait condition',
        'Deadlock prevention, because it breaks the mutual-exclusion condition'
      ],
      answer: 1,
      explanation: 'A process that gets everything up front never holds some resources while waiting for others, so **hold and wait** cannot occur: this is **prevention**. Avoidance (Banker\'s) decides each request at run time by checking for a safe state.' },

    // ---------- 4. Memory Management & Virtual Memory ----------
    { id: 'm3-021', module: M, topic: T4, difficulty: 'medium', type: 'mcq',
      prompt: 'Free memory holes, in address order, are 100 KB, 500 KB, 200 KB, 300 KB and 600 KB. A process requests 212 KB. Which hole does **best fit** choose?',
      choices: ['300 KB', '500 KB', '600 KB', '200 KB'],
      answer: 0,
      explanation: 'Best fit takes the **smallest hole that is big enough**: 300 KB (leaving 88 KB). First fit would take 500 KB, worst fit 600 KB, and 200 KB is too small.' },

    { id: 'm3-022', module: M, topic: T4, difficulty: 'easy', type: 'match',
      prompt: 'Classify each description as internal or external fragmentation.',
      categories: ['Internal fragmentation', 'External fragmentation'],
      items: [
        { text: 'A 4 KB page holds only 1 KB of a process\'s last data', cat: 0 },
        { text: 'Unused space inside a fixed-size partition', cat: 0 },
        { text: 'Total free memory is enough, but no single hole is large enough', cat: 1 },
        { text: 'Free memory is scattered in many small non-contiguous holes', cat: 1 },
        { text: 'Solved by compaction', cat: 1 },
        { text: 'The usual waste with paging', cat: 0 }
      ],
      explanation: '**Internal** fragmentation is waste inside an allocated block (fixed partitions, the last page). **External** fragmentation is free space split into unusable holes between allocations (variable partitions, segmentation), fixed by compaction or paging.' },

    { id: 'm3-023', module: M, topic: T4, difficulty: 'medium', type: 'mcq',
      prompt: 'What does the **TLB** store?',
      choices: [
        'Recently used data blocks from main memory',
        'The list of free holes in physical memory',
        'Pages that were swapped out to disk',
        'Recently used page-number-to-frame-number translations'
      ],
      answer: 3,
      explanation: 'The Translation Lookaside Buffer is a small, fast cache of page table entries, so most address translations avoid an extra memory access. The data cache, not the TLB, holds data blocks.' },

    { id: 'm3-024', module: M, topic: T4, difficulty: 'hard', type: 'short',
      prompt: 'Using **FIFO** page replacement with **4 frames** (initially empty), how many page faults occur for the reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5?',
      answer: ['10', '10 faults', '10 page faults'],
      explanation: '1, 2, 3, 4 fault (4). 1 and 2 hit. 5 faults, replacing 1; 1 faults, replacing 2; 2 faults, replacing 3; 3 faults, replacing 4; 4 faults, replacing 5; 5 faults, replacing 1. Total = 4 + 6 = **10**.' },

    { id: 'm3-025', module: M, topic: T4, difficulty: 'medium', type: 'mcq',
      prompt: 'With FIFO replacement, the reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 causes 9 page faults with 3 frames but 10 page faults with 4 frames. What is this phenomenon called?',
      choices: ['Thrashing', 'Locality of reference', 'Belady\'s anomaly', 'External fragmentation'],
      answer: 2,
      explanation: '**Belady\'s anomaly** is when adding frames increases page faults. It can happen with FIFO, but never with LRU or Optimal, which are stack algorithms.' },

    { id: 'm3-026', module: M, topic: T4, difficulty: 'hard', type: 'short',
      prompt: 'Using **LRU** page replacement with **3 frames** (initially empty), how many page faults occur for the reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2?',
      answer: ['9', '9 faults', '9 page faults'],
      explanation: '7, 0, 1 fault (3). 2 faults, evicting 7. 0 hits. 3 faults, evicting 1. 0 hits. 4 faults, evicting 2. 2 faults, evicting 3. 3 faults, evicting 0. 0 faults, evicting 4. 3 and 2 hit. Total = **9**.' },

    { id: 'm3-027', module: M, topic: T4, difficulty: 'hard', type: 'essay',
      scenario: 'A school lab server runs many student processes. CPU utilization has dropped to 15% while the disk is busy 100% of the time. The OS keeps admitting more processes to raise CPU use, which makes things worse. After the admin added more RAM, the problem disappeared.',
      prompt: 'Explain what was happening and why adding RAM fixed it. Give one other remedy that does not need new hardware.',
      keywords: [
        ['thrash'],
        ['page fault', 'paging', 'swap'],
        ['working set', 'locality'],
        ['frame', ' fit', 'resident', 'hold its', 'hold their', 'held in memory', 'stay in memory'],
        ['multiprogramming', 'fewer processes', 'suspend', 'reduce the number', 'limit the number', 'page fault frequency', 'pff', 'swap out', 'swapping out', 'terminate', 'kill']
      ],
      model: 'The system was **thrashing**. Each process had fewer frames than its working set (the pages it actively uses), so it page-faulted almost constantly. Processes spent their time waiting for the disk instead of running, so CPU utilization fell, and admitting more processes gave each one even fewer frames. Adding RAM gave every process enough frames to hold its working set, so the page-fault rate dropped and the CPU could do useful work again. Without new hardware, the OS can lower the degree of multiprogramming by suspending or swapping out some processes, or use working-set / page-fault-frequency control to give each process the frames it needs.',
      explanation: 'Thrashing = too little memory for the active working sets, so paging dominates. Remedies give each process enough frames: more RAM or fewer running processes.' },

    // ---------- 5. OSI & TCP/IP ----------
    { id: 'm3-028', module: M, topic: T5, difficulty: 'easy', type: 'order',
      prompt: 'Arrange the OSI layers from top (layer 7) to bottom (layer 1).',
      items: ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data Link', 'Physical'],
      explanation: 'Layer 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical. Bottom-up mnemonic: "Please Do Not Throw Sausage Pizza Away".' },

    { id: 'm3-029', module: M, topic: T5, difficulty: 'medium', type: 'match',
      prompt: 'Match each description to the PDU (protocol data unit) it belongs to.',
      categories: ['Segment', 'Packet', 'Frame', 'Bits'],
      items: [
        { text: 'PDU of the transport layer (TCP)', cat: 0 },
        { text: 'Header carries source and destination port numbers', cat: 0 },
        { text: 'PDU of the network layer', cat: 1 },
        { text: 'Header carries source and destination IP addresses', cat: 1 },
        { text: 'Has MAC addresses and an FCS trailer for error detection', cat: 2 },
        { text: 'Signals on the cable or radio at layer 1', cat: 3 }
      ],
      explanation: 'Transport = segment (ports), network = packet (IP addresses), data link = frame (MAC addresses plus FCS trailer), physical = bits.' },

    { id: 'm3-030', module: M, topic: T5, difficulty: 'easy', type: 'mcq',
      prompt: 'Which transport protocol best suits a live video call, and why?',
      choices: [
        'TCP, because every lost packet must be retransmitted',
        'UDP, because low delay matters more than resending lost packets',
        'ICMP, because it reports delivery errors to the sender',
        'ARP, because it resolves addresses faster than TCP'
      ],
      answer: 1,
      explanation: 'In real-time media, a late packet is useless, so **UDP**\'s low overhead and lack of retransmission delays win. TCP\'s retransmissions and in-order delivery add lag; ICMP and ARP are not transport protocols.' },

    { id: 'm3-031', module: M, topic: T5, difficulty: 'medium', type: 'order',
      prompt: 'Put the steps of opening a TCP connection and sending data in order.',
      items: [
        'Client sends SYN with its initial sequence number',
        'Server replies with SYN-ACK',
        'Client sends ACK',
        'Client and server exchange data segments'
      ],
      explanation: 'The **three-way handshake** is SYN -> SYN-ACK -> ACK; both sides agree on sequence numbers before any data is sent.' },

    { id: 'm3-032', module: M, topic: T5, difficulty: 'medium', type: 'mcq',
      prompt: 'A TCP receiver advertises a window size so that a fast sender does not overflow the receiver\'s buffer. Which TCP mechanism is this?',
      choices: ['Congestion control', 'Error detection with checksums', 'Port multiplexing', 'Flow control'],
      answer: 3,
      explanation: '**Flow control** (sliding window) protects the receiver. Congestion control is similar but protects the network, using the sender\'s congestion window, slow start and AIMD.' },

    { id: 'm3-033', module: M, topic: T5, difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the 4-layer TCP/IP model by matching it to the OSI layers on the left.',
      diagram: {
        cols: 3, rows: 7,
        nodes: [
          { id: 'o7', col: 0, row: 0, shape: 'rect', text: 'Application' },
          { id: 'o6', col: 0, row: 1, shape: 'rect', text: 'Presentation' },
          { id: 'o5', col: 0, row: 2, shape: 'rect', text: 'Session' },
          { id: 'o4', col: 0, row: 3, shape: 'rect', text: 'Transport' },
          { id: 'o3', col: 0, row: 4, shape: 'rect', text: 'Network' },
          { id: 'o2', col: 0, row: 5, shape: 'rect', text: 'Data Link' },
          { id: 'o1', col: 0, row: 6, shape: 'rect', text: 'Physical' },
          { id: 'ta', col: 2, row: 1, shape: 'round', slot: 1 },
          { id: 'tt', col: 2, row: 3, shape: 'round', slot: 2 },
          { id: 'ti', col: 2, row: 4, shape: 'round', slot: 3 },
          { id: 'tn', col: 2, row: 5, shape: 'round', slot: 4 }
        ],
        edges: [
          { from: 'o7', to: 'ta', arrow: 'none', dashed: true },
          { from: 'o6', to: 'ta', arrow: 'none', dashed: true },
          { from: 'o5', to: 'ta', arrow: 'none', dashed: true },
          { from: 'o4', to: 'tt', arrow: 'none', dashed: true },
          { from: 'o3', to: 'ti', arrow: 'none', dashed: true },
          { from: 'o2', to: 'tn', arrow: 'none', dashed: true },
          { from: 'o1', to: 'tn', arrow: 'none', dashed: true }
        ]
      },
      bank: ['Application', 'Transport', 'Internet', 'Network Access', 'Session', 'Presentation', 'Physical'],
      answer: { 1: 'Application', 2: 'Transport', 3: 'Internet', 4: 'Network Access' },
      explanation: 'TCP/IP Application covers OSI 5-7, Transport = OSI 4, Internet = OSI 3 (IP), and Network Access (Link) covers OSI 1-2. TCP/IP has no separate Session, Presentation or Physical layer.' },

    { id: 'm3-034', module: M, topic: T5, difficulty: 'medium', type: 'multi',
      prompt: 'Which statements about **TCP** are correct? Select all that apply.',
      choices: [
        'It is connection-oriented and opens connections with a three-way handshake',
        'It provides reliability with acknowledgements and retransmission',
        'It has a fixed 8-byte header',
        'It delivers bytes to the application in order',
        'It is the usual choice for multicast and broadcast traffic'
      ],
      answer: [0, 1, 3],
      explanation: 'TCP is connection-oriented, reliable and ordered. The 8-byte header belongs to **UDP** (TCP\'s is 20-60 bytes), and multicast/broadcast use UDP because TCP connections are one-to-one.' },

    // ---------- 6. IP Addressing, Subnetting & Routing ----------
    { id: 'm3-035', module: M, topic: T6, difficulty: 'easy', type: 'mcq',
      prompt: 'Which of these is a **private** IPv4 address (RFC 1918)?',
      choices: ['172.20.5.1', '172.32.10.5', '192.169.1.10', '11.0.0.1'],
      answer: 0,
      explanation: 'The private ranges are 10.0.0.0/8, **172.16.0.0 to 172.31.255.255** and 192.168.0.0/16, so 172.20.5.1 is private. 172.32.x is just outside the 172.16/12 block, and 192.169.x and 11.x are public.' },

    { id: 'm3-036', module: M, topic: T6, difficulty: 'easy', type: 'short',
      prompt: 'How many **usable host** addresses does a /26 subnet have?',
      answer: ['62', '62 hosts', '62 usable hosts'],
      explanation: '/26 leaves 32 - 26 = 6 host bits: 2^6 = 64 addresses, minus the network and broadcast addresses = **62**.' },

    { id: 'm3-037', module: M, topic: T6, difficulty: 'hard', type: 'short',
      prompt: 'What is the **network address** of the host 192.168.10.77/27?',
      answer: ['192.168.10.64', '192.168.10.64/27'],
      explanation: '/27 = 255.255.255.224, so the block size is 256 - 224 = 32 and the subnets are .0, .32, .64, .96 ... 77 falls in the .64 block, so the network is **192.168.10.64** (broadcast .95, usable .65 to .94). In binary, 77 AND 224 = 64.' },

    { id: 'm3-038', module: M, topic: T6, difficulty: 'medium', type: 'mcq',
      prompt: 'Which routing protocol is a **link-state** protocol that builds a full topology map and runs Dijkstra\'s shortest path first algorithm?',
      choices: ['RIP', 'BGP', 'OSPF', 'Static routing'],
      answer: 2,
      explanation: '**OSPF** is link state (Dijkstra SPF, bandwidth-based cost, fast convergence). RIP is distance vector with a 15-hop limit, BGP is the path-vector protocol between autonomous systems, and static routes are configured by hand.' },

    { id: 'm3-039', module: M, topic: T6, difficulty: 'medium', type: 'mcq',
      prompt: 'A home router lets ten devices with 192.168.1.x addresses share one public IP address, keeping each connection apart by using different source port numbers. What is this technique?',
      choices: ['Static NAT', 'PAT (NAT overload)', 'DHCP relay', 'Proxy ARP'],
      answer: 1,
      explanation: '**PAT / NAT overload** maps many private addresses to one public address and tells sessions apart by port. Static NAT is a fixed one-to-one mapping, so it cannot let ten hosts share one address.' },

    { id: 'm3-040', module: M, topic: T6, difficulty: 'medium', type: 'multi',
      prompt: 'Which statements about **IPv6** are correct? Select all that apply.',
      choices: [
        'An IPv6 address is 128 bits long',
        'IPv6 uses broadcast ARP requests to find MAC addresses',
        'It is written as eight groups of four hexadecimal digits separated by colons',
        'One run of consecutive all-zero groups can be shortened to `::`',
        'The IPv6 header keeps the IPv4 header checksum field'
      ],
      answer: [0, 2, 3],
      explanation: 'IPv6 addresses are 128-bit, written in eight hex groups, and `::` may replace one run of zero groups. IPv6 has no broadcast (Neighbor Discovery uses multicast instead of ARP) and dropped the header checksum to speed up routing.' },

    // ---------- 7. Network Protocols & Devices ----------
    { id: 'm3-041', module: M, topic: T7, difficulty: 'easy', type: 'match',
      prompt: 'Match each protocol to its well-known port.',
      categories: ['21', '22', '25', '53', '80', '443'],
      items: [
        { text: 'FTP (control)', cat: 0 },
        { text: 'SSH', cat: 1 },
        { text: 'SFTP', cat: 1 },
        { text: 'SMTP', cat: 2 },
        { text: 'DNS', cat: 3 },
        { text: 'HTTP', cat: 4 },
        { text: 'HTTPS', cat: 5 }
      ],
      explanation: 'FTP control 21 (data 20), SSH 22 (SFTP runs over SSH, so also 22), SMTP 25, DNS 53, HTTP 80, HTTPS 443.' },

    { id: 'm3-042', module: M, topic: T7, difficulty: 'easy', type: 'mcq',
      prompt: 'A PC knows the IPv4 address of another host on its LAN but needs that host\'s MAC address to build a frame. Which protocol does it use?',
      choices: ['DNS', 'ICMP', 'DHCP', 'ARP'],
      answer: 3,
      explanation: '**ARP** broadcasts "who has this IP?" and the owner replies with its MAC address. DNS maps names to IPs, DHCP assigns IPs, and ICMP carries error and diagnostic messages such as ping.' },

    { id: 'm3-043', module: M, topic: T7, difficulty: 'easy', type: 'order',
      prompt: 'Put the DHCP lease process (DORA) in order.',
      items: [
        'Discover: the client broadcasts to find a DHCP server',
        'Offer: a server offers an IP address lease',
        'Request: the client asks for the offered address',
        'Acknowledge: the server confirms the lease and settings'
      ],
      explanation: 'DHCP uses **Discover, Offer, Request, Acknowledge**. The client has no IP yet, so Discover is sent as a broadcast.' },

    { id: 'm3-044', module: M, topic: T7, difficulty: 'easy', type: 'match',
      prompt: 'Match each device to the OSI layer at which it makes its forwarding decision.',
      categories: ['Layer 1 (Physical)', 'Layer 2 (Data Link)', 'Layer 3 (Network)'],
      items: [
        { text: 'Hub', cat: 0 },
        { text: 'Repeater', cat: 0 },
        { text: 'Switch', cat: 1 },
        { text: 'Bridge', cat: 1 },
        { text: 'Wireless access point', cat: 1 },
        { text: 'Router', cat: 2 }
      ],
      explanation: 'Hubs and repeaters just regenerate bits (L1). Switches, bridges and access points forward frames by MAC address (L2). Routers forward packets between networks by IP address (L3).' },

    { id: 'm3-045', module: M, topic: T7, difficulty: 'easy', type: 'mcq',
      prompt: 'A student reads email on a phone, a laptop and a lab PC and wants the same folders and read/unread status on all of them, with mail kept on the server. Which protocol should the mail client use to retrieve mail?',
      choices: ['SMTP', 'IMAP', 'POP3', 'SNMP'],
      answer: 1,
      explanation: '**IMAP** (port 143) keeps mail on the server and syncs folders and flags across devices. POP3 usually downloads mail to one device and removes it from the server; SMTP sends mail; SNMP manages network devices.' },

    { id: 'm3-046', module: M, topic: T7, difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the small office network. [1] connects the LAN to the ISP, forwards packets by IP address and performs NAT. [2] learns MAC addresses and sends each frame only to the destination port. [3] lets the Wi-Fi laptop join the wired LAN.',
      diagram: {
        cols: 5, rows: 3,
        nodes: [
          { id: 'inet', col: 0, row: 1, shape: 'cloud', text: 'Internet' },
          { id: 'r', col: 1, row: 1, shape: 'rect', slot: 1 },
          { id: 's', col: 2, row: 1, shape: 'rect', slot: 2 },
          { id: 'pc1', col: 3, row: 0, shape: 'rect', text: 'PC 1' },
          { id: 'pc2', col: 3, row: 1, shape: 'rect', text: 'PC 2' },
          { id: 'ap', col: 3, row: 2, shape: 'rect', slot: 3 },
          { id: 'lap', col: 4, row: 2, shape: 'rect', text: 'Laptop' }
        ],
        edges: [
          { from: 'inet', to: 'r', arrow: 'none' },
          { from: 'r', to: 's', arrow: 'none' },
          { from: 's', to: 'pc1', arrow: 'none' },
          { from: 's', to: 'pc2', arrow: 'none' },
          { from: 's', to: 'ap', arrow: 'none' },
          { from: 'ap', to: 'lap', arrow: 'none', dashed: true, label: 'Wi-Fi' }
        ]
      },
      bank: ['Router', 'Switch', 'Wireless access point', 'Hub', 'Repeater', 'Load balancer'],
      answer: { 1: 'Router', 2: 'Switch', 3: 'Wireless access point' },
      explanation: 'The **router** (L3) joins the LAN to the Internet and does NAT; the **switch** (L2) forwards frames by MAC address; the **access point** bridges wireless clients to the wired LAN. A hub would repeat every frame to all ports, which does not match clue [2].' },

    { id: 'm3-047', module: M, topic: T7, difficulty: 'easy', type: 'mcq',
      prompt: 'A school configures a VLAN for students and another for faculty on the same physical switch. What does this achieve?',
      choices: [
        'It logically splits the switch into separate broadcast domains',
        'It encrypts traffic between two sites over the Internet',
        'It translates private IP addresses into one public address',
        'It assigns IP addresses to hosts automatically'
      ],
      answer: 0,
      explanation: 'A **VLAN** creates separate logical LANs (broadcast domains) on shared switch hardware; traffic between VLANs must pass through a router or Layer 3 switch. The other choices describe a VPN, NAT and DHCP.' },

    // ---------- 8. Architecture Styles ----------
    { id: 'm3-048', module: M, topic: T8, difficulty: 'easy', type: 'mcq',
      prompt: 'In the **MVC** pattern, which component receives user input, updates the model and chooses which view to display?',
      choices: ['Model', 'View', 'Controller', 'Router'],
      answer: 2,
      explanation: 'The **Controller** handles input and coordinates the model and view. The Model holds data and business rules; the View only displays data.' },

    { id: 'm3-049', module: M, topic: T8, difficulty: 'easy', type: 'diagram',
      prompt: 'Complete the 3-tier architecture of a web application.',
      diagram: {
        cols: 4, rows: 1,
        nodes: [
          { id: 'u', col: 0, row: 0, shape: 'actor', text: 'User (browser)' },
          { id: 'p', col: 1, row: 0, shape: 'rect', slot: 1 },
          { id: 'a', col: 2, row: 0, shape: 'rect', slot: 2 },
          { id: 'd', col: 3, row: 0, shape: 'db', slot: 3 }
        ],
        edges: [
          { from: 'u', to: 'p', label: 'HTTPS' },
          { from: 'p', to: 'a', label: 'API call' },
          { from: 'a', to: 'd', label: 'SQL query' }
        ]
      },
      bank: ['Presentation tier', 'Application (logic) tier', 'Data tier', 'Hypervisor', 'Message broker'],
      answer: { 1: 'Presentation tier', 2: 'Application (logic) tier', 3: 'Data tier' },
      explanation: 'In 3-tier, the **presentation** tier (UI / web server) talks only to the **application** tier (business logic), which alone talks to the **data** tier (database). Each tier can be scaled and changed separately.' },

    { id: 'm3-050', module: M, topic: T8, difficulty: 'medium', type: 'mcq',
      prompt: 'Which statement best describes a **microservices** architecture?',
      choices: [
        'All modules are built and deployed together as one unit sharing one database',
        'Each service is deployed independently and usually owns its own data store',
        'Every node acts as both client and server with no central server',
        'Services may communicate only through a central enterprise service bus'
      ],
      answer: 1,
      explanation: 'Microservices are small, **independently deployable** services that own their data and use lightweight APIs. The other choices describe a monolith, peer-to-peer, and classic SOA with an ESB.' },

    { id: 'm3-051', module: M, topic: T8, difficulty: 'easy', type: 'code', lang: 'http',
      prompt: 'Choose the HTTP method for each REST call on the `students` resource.',
      template: '{{1}} /api/students        # list all students\n{{2}} /api/students        # create a new student (data in the body)\n{{3}} /api/students/42     # replace student 42 with a complete new record\n{{4}} /api/students/42     # remove student 42',
      blanks: { 1: ['GET'], 2: ['POST'], 3: ['PUT'], 4: ['DELETE'] },
      bank: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD'],
      explanation: 'GET reads, POST creates a new resource in a collection, PUT replaces a whole resource, DELETE removes it. PATCH is for a partial update, so it is not the best choice for a full replacement.' },

    { id: 'm3-052', module: M, topic: T8, difficulty: 'medium', type: 'mcq',
      prompt: 'In a classic **SOA** deployment, which component routes, transforms and mediates messages between enterprise services?',
      choices: ['API gateway', 'Load balancer', 'Enterprise Service Bus (ESB)', 'Reverse proxy'],
      answer: 2,
      explanation: 'The **ESB** is SOA\'s integration backbone: it handles routing, protocol and format transformation, and orchestration. An API gateway is the typical front door in microservices, and load balancers and reverse proxies only spread or forward traffic.' },

    { id: 'm3-053', module: M, topic: T8, difficulty: 'medium', type: 'multi',
      prompt: 'Which statements describe an **event-driven** architecture? Select all that apply.',
      choices: [
        'Every consumer must reply synchronously before the producer can continue',
        'Producers publish events without knowing which consumers will react',
        'A broker or event bus delivers events to the subscribers',
        'All components must read and write one shared database table',
        'Components are loosely coupled and often process events asynchronously'
      ],
      answer: [1, 2, 4],
      explanation: 'Event-driven systems decouple producers from consumers through a broker (e.g. Kafka) and process events asynchronously. Waiting synchronously for every consumer or forcing a shared table would create the tight coupling this style avoids.' },

    { id: 'm3-054', module: M, topic: T8, difficulty: 'hard', type: 'essay',
      scenario: 'A 4-person student startup is building an MVP of a campus food-ordering app. Requirements change weekly, the budget is tight, and traffic is uncertain. One member proposes splitting the system into 12 microservices from day one.',
      prompt: 'Recommend an architecture for the MVP and justify it. State when the team should consider moving to microservices.',
      keywords: [
        ['monolith'],
        ['modular', 'module', 'boundar', 'extract', 'split later', 'split it later'],
        ['small team', 'four', '4 developer', 'few developer', 'limited budget', 'cost', 'cheap'],
        ['complex', 'overhead', 'operational', 'distributed', 'devops'],
        ['scal', 'independent', 'deploy']
      ],
      model: 'Start with a well-structured (modular) **monolith**. With only four developers and weekly requirement changes, one codebase and one deployment are faster to build, test and debug, and cheaper to host. Twelve **microservices** would add distributed-system complexity: network calls, separate databases and data consistency, service discovery, monitoring and CI/CD for each service, which is overhead a small team cannot afford. Keep clear module boundaries (e.g. orders, menu, payments) so parts can be extracted later. Move to microservices when the team grows into several teams, when specific parts need to scale or deploy independently (e.g. ordering at lunch peak), or when release coordination in the monolith becomes a bottleneck.',
      explanation: 'A good answer weighs team size and change speed against the operational overhead of microservices, and names a trigger (scaling or independent deployment needs) for splitting later.' },

    // ---------- 9. Cloud Computing & Virtualization ----------
    { id: 'm3-055', module: M, topic: T9, difficulty: 'easy', type: 'multi',
      prompt: 'Which are among the **five essential characteristics** of cloud computing defined by NIST? Select all that apply.',
      choices: ['On-demand self-service', 'Broad network access', 'Dedicated single-tenant hardware', 'Resource pooling', 'Rapid elasticity', 'Measured service', 'Long-term fixed-capacity contracts'],
      answer: [0, 1, 3, 4, 5],
      explanation: 'NIST lists **on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service**. Pooling means shared multi-tenant resources, and measured service means pay per use, the opposite of dedicated hardware and fixed contracts.' },

    { id: 'm3-056', module: M, topic: T9, difficulty: 'medium', type: 'match',
      prompt: 'Classify each cloud offering by its service model.',
      categories: ['IaaS', 'PaaS', 'SaaS', 'FaaS (serverless)'],
      items: [
        { text: 'Amazon EC2', cat: 0 },
        { text: 'Google Compute Engine', cat: 0 },
        { text: 'Google App Engine', cat: 1 },
        { text: 'Heroku', cat: 1 },
        { text: 'Gmail', cat: 2 },
        { text: 'Microsoft 365', cat: 2 },
        { text: 'AWS Lambda', cat: 3 },
        { text: 'Azure Functions', cat: 3 }
      ],
      explanation: 'EC2 and Compute Engine rent virtual machines (IaaS). App Engine and Heroku run your code on a managed platform (PaaS). Gmail and Microsoft 365 are finished applications (SaaS). Lambda and Azure Functions run individual functions on events (FaaS).' },

    { id: 'm3-057', module: M, topic: T9, difficulty: 'medium', type: 'mcq',
      prompt: 'A company runs its web app on IaaS virtual machines. Who is responsible for installing security patches on the **guest operating system**?',
      choices: ['The customer', 'The cloud provider', 'The hypervisor vendor', 'Nobody, because IaaS VMs patch themselves'],
      answer: 0,
      explanation: 'In **IaaS** the provider manages the hardware, network and virtualization layer, while the **customer** manages the OS, runtime, applications and data. In PaaS the provider would patch the OS.' },

    { id: 'm3-058', module: M, topic: T9, difficulty: 'easy', type: 'mcq',
      prompt: 'Which of these is a **Type 1 (bare-metal)** hypervisor?',
      choices: ['Oracle VirtualBox', 'VMware Workstation', 'Docker Engine', 'VMware ESXi'],
      answer: 3,
      explanation: '**ESXi** runs directly on the server hardware. VirtualBox and VMware Workstation are Type 2 (they run on a host OS), and Docker Engine runs containers, not virtual machines.' },

    { id: 'm3-059', module: M, topic: T9, difficulty: 'easy', type: 'mcq',
      prompt: 'A bank keeps customer records in its own on-premises private cloud but sends its public web front end to a public cloud during peak seasons, with the two environments connected. Which deployment model is this?',
      choices: ['Community cloud', 'Public cloud', 'Hybrid cloud', 'Private cloud'],
      answer: 2,
      explanation: 'Combining a private cloud with a public cloud, connected so workloads can move between them (cloud bursting), is a **hybrid** cloud. A community cloud is shared by several organizations with common concerns.' },

    { id: 'm3-060', module: M, topic: T9, difficulty: 'medium', type: 'mcq',
      prompt: 'Why do containers usually start faster and use fewer resources than virtual machines?',
      choices: [
        'Containers share the host OS kernel instead of booting a full guest OS',
        'Containers each include a full guest OS that is pre-loaded in memory',
        'Containers run directly on a Type 1 hypervisor without an OS',
        'Containers skip file system isolation entirely'
      ],
      answer: 0,
      explanation: 'A container packages only the app and its libraries and **shares the host kernel**, so there is no OS to boot. Each VM carries its own guest OS, which gives stronger isolation but more overhead.' },

    { id: 'm3-061', module: M, topic: T9, difficulty: 'medium', type: 'code', lang: 'dockerfile',
      prompt: 'Complete the Dockerfile: [1] sets the base image, [2] runs a command while the image is built, [3] documents the port the app listens on, [4] sets the default command when a container starts (can be overridden in `docker run`).',
      template: '{{1}} python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\n{{2}} pip install -r requirements.txt\nCOPY . .\n{{3}} 8000\n{{4}} ["python", "app.py"]',
      blanks: { 1: ['FROM'], 2: ['RUN'], 3: ['EXPOSE'], 4: ['CMD'] },
      bank: ['FROM', 'RUN', 'EXPOSE', 'CMD', 'IMPORT', 'START', 'PORT'],
      explanation: '`FROM` picks the base image, `RUN` executes at build time, `EXPOSE` documents the container port, and `CMD` gives the default start command. IMPORT, START and PORT are not Dockerfile instructions.' },

    { id: 'm3-062', module: M, topic: T9, difficulty: 'hard', type: 'code', lang: 'bash',
      prompt: 'Type the missing parts of these Kubernetes and Docker commands.',
      template: '# scale the deployment named web to 3 pods\nkubectl {{1}} deployment web --replicas=3\n\n# list the pods in the current namespace\nkubectl {{2}} pods\n\n# run nginx in the background (detached), mapping host port 8080 to container port 80\ndocker run {{3}} -p 8080:80 nginx',
      blanks: { 1: ['scale'], 2: ['get'], 3: ['-d', '--detach'] },
      explanation: '`kubectl scale` changes the replica count, `kubectl get pods` lists pods, and `docker run -d` (or `--detach`) runs the container in the background. `-p host:container` publishes the port.' },

    // ---------- 10. Storage, Availability & Performance ----------
    { id: 'm3-063', module: M, topic: T10, difficulty: 'medium', type: 'short',
      prompt: 'A server has five 4 TB disks configured as **RAID 5**. What is the usable capacity in TB?',
      answer: ['16', '16 TB', '16TB', '16 tb'],
      explanation: 'RAID 5 uses one disk\'s worth of space for distributed parity: (5 - 1) x 4 TB = **16 TB**. RAID 6 would give (5 - 2) x 4 = 12 TB, and RAID 0 would give 20 TB with no fault tolerance.' },

    { id: 'm3-064', module: M, topic: T10, difficulty: 'hard', type: 'match',
      prompt: 'Match each description to the RAID level.',
      categories: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'RAID 10'],
      items: [
        { text: 'Striping only; one failed disk loses all data', cat: 0 },
        { text: 'Mirroring of two disks; 50% usable capacity', cat: 1 },
        { text: 'Distributed single parity; minimum 3 disks; survives 1 failure', cat: 2 },
        { text: 'Usable capacity (N - 1) x disk size', cat: 2 },
        { text: 'Double distributed parity; survives 2 simultaneous failures', cat: 3 },
        { text: 'Usable capacity (N - 2) x disk size', cat: 3 },
        { text: 'Stripe of mirrored pairs; minimum 4 disks', cat: 4 }
      ],
      explanation: 'RAID 0 = speed, no redundancy; RAID 1 = mirror; RAID 5 = one parity block per stripe (N - 1); RAID 6 = two parity blocks (N - 2); RAID 10 = striping across mirrored pairs.' },

    { id: 'm3-065', module: M, topic: T10, difficulty: 'medium', type: 'short',
      prompt: 'A server has an MTBF of 990 hours and an MTTR of 10 hours. What is its availability as a percentage?',
      answer: ['99', '99%', '99 %', '99.0', '99.0%', '0.99'],
      explanation: 'Availability = MTBF / (MTBF + MTTR) = 990 / (990 + 10) = 990 / 1000 = **99%**.' },

    { id: 'm3-066', module: M, topic: T10, difficulty: 'easy', type: 'mcq',
      prompt: 'Management says the business can lose **at most 15 minutes of data** after a disaster. Which metric does this define?',
      choices: ['RTO', 'MTTR', 'MTBF', 'RPO'],
      answer: 3,
      explanation: 'The **Recovery Point Objective** is the maximum acceptable data loss measured in time, so backups or replication must run at least every 15 minutes. RTO is the maximum time to restore service.' },

    { id: 'm3-067', module: M, topic: T10, difficulty: 'hard', type: 'short',
      prompt: 'A service promises **99.9%** availability. What is the maximum downtime per year in hours (365-day year)?',
      answer: ['8.76', '8.76 hours', '8.76 h', '8.76 hrs', '8.76hours', '8.76 hour'],
      explanation: 'A year has 365 x 24 = 8,760 hours. Allowed downtime = (1 - 0.999) x 8,760 = 0.001 x 8,760 = **8.76 hours**.' },

    { id: 'm3-068', module: M, topic: T10, difficulty: 'medium', type: 'mcq',
      prompt: 'A disaster-recovery site already has servers and network connections installed, but data must be restored from recent backups, so recovery takes several hours to a day. What kind of site is it?',
      choices: ['Hot site', 'Warm site', 'Cold site', 'Mirror site'],
      answer: 1,
      explanation: 'A **warm** site has hardware ready but not live data. A hot (or mirror) site replicates data in near real time and recovers in minutes; a cold site has only space and power and takes days to weeks.' },

    { id: 'm3-069', module: M, topic: T10, difficulty: 'medium', type: 'mcq',
      prompt: 'Several database servers need **block-level** access to shared storage over a dedicated Fibre Channel or iSCSI network, seeing it as local disks. Which storage architecture is this?',
      choices: ['SAN', 'NAS', 'DAS', 'CDN'],
      answer: 0,
      explanation: 'A **SAN** provides block-level storage over a dedicated storage network. NAS shares files (NFS/SMB) over the normal LAN, and DAS is attached directly to one server.' },

    { id: 'm3-070', module: M, topic: T10, difficulty: 'hard', type: 'essay',
      scenario: 'An online store makes most of its yearly sales during the 11.11 and 12.12 sales. It currently runs on one web server and one database server. Management wants the store to stay up if any single server fails, with an RTO under 15 minutes and an RPO under 5 minutes.',
      prompt: 'Propose a high-availability design. Explain how each part helps meet the stated goals.',
      keywords: [
        ['load balanc', 'scale out', 'auto scal', 'autoscal', 'horizontal'],
        ['redundan', 'multiple server', 'cluster', 'more than one server', 'several server', 'two server', 'spof', 'single point'],
        ['failover', 'fail over', 'active-active', 'active-standby', 'active-passive', 'standby'],
        ['replica', 'backup', 'snapshot'],
        ['synchronous', 'near real time', 'continuous', 'within seconds', 'automatic', 'health check']
      ],
      model: 'Remove every single point of failure. Put two or more web servers behind a **load balancer** that health-checks them and sends traffic only to healthy servers; use auto scaling (scale out) to add servers during the 11.11 and 12.12 peaks. Run the database as a **cluster** with a primary and a standby replica (active-standby) using synchronous or near-real-time **replication**, with automatic **failover** so a replica takes over within minutes, meeting the **RTO** under 15 minutes. Continuous replication plus frequent log backups keep data loss under 5 minutes, meeting the **RPO**. Store disks in RAID, keep off-site backups or a hot DR site in another zone or region, and test failover regularly.',
      explanation: 'A complete answer covers redundant servers behind a load balancer, database replication with failover, backups, and links the design to the RTO and RPO targets.' },

    // ---------- Applied set (m3-071 to m3-085) ----------
    { id: 'm3-071', module: M, topic: T1, difficulty: 'medium', type: 'mcq',
      scenario: 'An apartment complex in Daejeon records 16 CCTV cameras on one PC in its security office. The video capture card raises an interrupt for every word of video it receives, and the CPU copies each word into RAM itself. CPU usage stays near 95%, and the recording software starts dropping frames.',
      prompt: 'Which change best frees the CPU?',
      choices: [
        'Switch the card to programmed I/O so the CPU polls it in a loop instead of being interrupted',
        'Raise the capture card\'s interrupt priority so its interrupts are served first',
        'Use DMA so the card\'s controller writes whole frames into RAM and interrupts the CPU once per block',
        'Add a larger L1 cache so each copied word is written faster'
      ],
      answer: 2,
      explanation: 'The CPU is overloaded because it handles an interrupt and a copy for every word. With **DMA**, the DMA controller moves a whole block (such as a frame) between the card and memory by itself; the CPU only starts the transfer and takes one interrupt when it ends. Polling is worse, because the CPU would spend cycles checking the card all the time. A higher interrupt priority or a bigger cache still leaves the CPU copying every word.' },

    { id: 'm3-072', module: M, topic: T2, difficulty: 'medium', type: 'mcq',
      scenario: 'A university registrar\'s print server prints jobs in arrival order (FCFS). At 8 AM a 300-page thesis job arrives just before twenty 1-page certificate requests, and students at the counter wait about 10 minutes for a single page. The page count of each job is known when it arrives.',
      prompt: 'Which scheduling change gives the lowest average waiting time, and what must be added to keep it fair?',
      choices: [
        'Round Robin with a very large time quantum, which removes the convoy effect',
        'Shortest Job First; nothing else is needed because SJF never starves a job',
        'Shortest Job First (or its preemptive form, SRTF), plus aging so a long job still gets printed while short jobs keep arriving',
        'Keep FCFS but give each job a priority equal to its arrival time'
      ],
      answer: 2,
      explanation: 'The certificates wait behind the thesis: the **convoy effect** of FCFS. Running the shortest jobs first (**SJF / SRTF**) gives the minimum average waiting time, but a steady stream of short jobs could postpone the thesis forever, so **aging** raises a job\'s priority the longer it waits. SJF can starve long jobs, so "nothing else is needed" is wrong. A very large RR quantum behaves like FCFS, and a priority equal to arrival time is just FCFS again.' },

    { id: 'm3-073', module: M, topic: T3, difficulty: 'hard', type: 'code', lang: 'java', caseSensitive: true,
      scenario: 'A mall parking garage has 50 slots. Each entrance and exit gate is run by its own thread, and all gates share one `ParkingLot` object. A car that arrives when the garage is full must wait at the gate until another car leaves.',
      prompt: 'Complete the Java **monitor** so the count of free slots is never corrupted and a waiting gate wakes up when a slot is freed. (Java is case-sensitive.)',
      template: 'class ParkingLot {\n    private int free = 50;\n\n    public {{1}} void enter() throws InterruptedException {\n        {{2}} (free == 0) {\n            {{3}}();      // give up the monitor lock and wait to be notified\n        }\n        free--;\n    }\n\n    public synchronized void leave() {\n        free++;\n        {{4}}();          // wake a gate thread that is waiting\n    }\n}',
      blanks: { 1: ['synchronized'], 2: ['while'], 3: ['wait', 'this.wait'], 4: ['notifyAll', 'notify', 'this.notifyAll', 'this.notify'] },
      bank: ['synchronized', 'volatile', 'static', 'while', 'if', 'wait', 'sleep', 'notifyAll', 'notify', 'yield'],
      explanation: '`synchronized` puts `enter()` inside the monitor, so only one gate thread at a time can change `free`. The check must be **while**, not `if`: when a waiting thread wakes, another gate may already have taken the freed slot (and Java allows spurious wake-ups), so the condition has to be tested again. `wait()` releases the monitor lock while waiting; `sleep()` would keep the lock, so no car could ever call `leave()`. `notifyAll()` wakes the waiting gates after a slot is freed; `notify()` is also correct here because only entering cars ever wait and one slot was freed.' },

    { id: 'm3-074', module: M, topic: T4, difficulty: 'medium', type: 'short',
      prompt: 'A system uses 4 KB (4,096-byte) pages. A process has the page table below. To which **physical address** (in decimal) does logical address **13,000** translate?',
      code: { lang: 'text', text: 'Page  Frame\n0     5\n1     9\n2     2\n3     7' },
      answer: ['29384', '29,384'],
      explanation: 'Page number = 13,000 / 4,096 = 3 remainder 712, so the offset is 13,000 - 12,288 = 712. Page 3 is in frame 7, so the physical address = 7 x 4,096 + 712 = 28,672 + 712 = **29,384**. Only the page number is replaced by the frame number; the offset is copied unchanged. Forgetting the offset gives 28,672, and using page 2\'s frame gives 2 x 4,096 + 712 = 8,904.' },

    { id: 'm3-075', module: M, topic: T5, difficulty: 'medium', type: 'order',
      scenario: 'In a customer-support center in Tokyo, one agent\'s PC cannot open the cloud CRM web page, while the other agents on the same floor work normally. The team lead troubleshoots using the OSI model **bottom-up**.',
      prompt: 'Put the checks in the order a bottom-up troubleshooter performs them.',
      items: [
        'Check that the cable is plugged in and the network card\'s link light is on',
        'Check that the switch port is up, in the agents\' VLAN, and has learned the PC\'s MAC address',
        'Check that the PC has a valid IP address and can ping its default gateway',
        'Check that a TCP connection to the CRM server on port 443 can be opened',
        'Check that the browser loads the CRM page and the login works (TLS certificate, HTTP status, app errors)'
      ],
      explanation: 'Bottom-up starts at layer 1 because every layer depends on the ones below it: cable and link light (**Physical**), switch port, VLAN and MAC learning (**Data Link**), IP address and gateway reachability (**Network**), a TCP connection to port 443 (**Transport**), then the application itself (layers 5-7). Because only one agent is affected, the fault is probably local to that PC or its switch port, which bottom-up finds early. Starting with the browser would be the top-down method, not the one asked for.' },

    { id: 'm3-076', module: M, topic: T6, difficulty: 'hard', type: 'short',
      scenario: 'A public high school receives 192.168.50.0/24 for its computer labs. The IT coordinator splits it into equal-size subnets, using the smallest size that fits one lab: 50 PCs, a printer and the gateway, so 52 host addresses. Subnets are handed out from the lowest address upward: Lab 1 gets the subnet that starts at 192.168.50.0, Lab 2 the next one, and so on.',
      prompt: 'What is the **broadcast address** of Lab 3\'s subnet?',
      answer: ['192.168.50.191', '192.168.50.191/26'],
      explanation: '52 hosts need 6 host bits (2^6 - 2 = 62; 5 bits give only 30), so each lab gets a **/26** with a block size of 64. Lab 1 = .0 to .63, Lab 2 = .64 to .127, Lab 3 = .128 to .191, so the broadcast is **192.168.50.191**. Choosing /27 is the usual mistake: it would give Lab 3 the range .64 to .95, but a /27 holds only 30 hosts, too few for the lab.' },

    { id: 'm3-077', module: M, topic: T6, difficulty: 'medium', type: 'match',
      scenario: 'A German bank runs a private WAN linking its Frankfurt head office with 40 regional branch routers. It also connects to two different ISPs so its online-banking site stays reachable if one ISP fails, and it owns a public IP prefix and its own AS number.',
      prompt: 'For each need or trait, choose the routing protocol that fits: OSPF or BGP.',
      categories: ['OSPF', 'BGP'],
      items: [
        { text: 'Routes traffic between the head office and the 40 branch routers inside the bank\'s own WAN', cat: 0 },
        { text: 'Advertises the bank\'s public prefix to both ISPs so traffic can arrive through either one', cat: 1 },
        { text: 'Converges quickly after a branch link fails by running Dijkstra\'s SPF on a full topology map', cat: 0 },
        { text: 'Chooses routes by policy and by the list of autonomous systems a route passes through (AS path)', cat: 1 },
        { text: 'Splits a large internal network into areas around a backbone area 0', cat: 0 },
        { text: 'The exterior gateway protocol that connects separately managed networks across the Internet', cat: 1 }
      ],
      explanation: '**OSPF** is an interior gateway protocol (link state, Dijkstra SPF, bandwidth-based cost, areas), so it fits routing inside the bank\'s own WAN. **BGP** is the path-vector exterior gateway protocol that exchanges routes between autonomous systems by policy and AS path, which is what multihoming to two ISPs with the bank\'s own prefix needs. OSPF does not exchange routes between separately managed autonomous systems, so it cannot handle the ISP side.' },

    { id: 'm3-078', module: M, topic: T6, difficulty: 'medium', type: 'multi',
      prompt: 'Using **classful** IPv4 addressing, which statements are correct? Select all that apply.',
      choices: [
        '10.20.30.40 is a class A address whose default mask is 255.0.0.0',
        '191.168.1.1 is a class C address',
        '224.0.0.5 is a class D (multicast) address',
        '127.0.0.1 is an ordinary class A host address that can be assigned to a server\'s network card',
        '200.1.1.1 is a class C address whose classful network has 254 usable hosts',
        '240.0.0.1 is a class D multicast address'
      ],
      answer: [0, 2, 4],
      explanation: 'First octet: A 1-126 (/8), B 128-191 (/16), C 192-223 (/24), D 224-239 (multicast), E 240-255 (experimental). So 10.x is class A, 224.0.0.5 is class D (OSPF routers use it), and 200.x is class C with 2^8 - 2 = 254 hosts. 191.168.1.1 is class B even though it looks like 192.168; 127.x is reserved for loopback and is never assigned to a network card; 240.x is class E, not D.' },

    { id: 'm3-079', module: M, topic: T7, difficulty: 'medium', type: 'code', lang: 'powershell',
      scenario: 'During a typhoon, staff at a ward office in Busan report that their PCs cannot open the city\'s disaster-update website. The IT officer opens Windows PowerShell on one PC and troubleshoots step by step.',
      prompt: 'Type the Windows command for each step described in the comments.',
      template: '# 1. Show this PC\'s IP address, subnet mask, default gateway and DNS servers\n{{1}} /all\n\n# 2. Send ICMP echo requests to the default gateway to test the local link\n{{2}} 192.168.1.1\n\n# 3. List each router hop toward the website to see where packets stop\n{{3}} www.example.com\n\n# 4. Ask the DNS server which IP address the website\'s name resolves to\n{{4}} www.example.com',
      blanks: {
        1: ['ipconfig'],
        2: ['ping', 'ping -n 4', 'Test-Connection'],
        3: ['tracert', 'pathping', 'Test-NetConnection -TraceRoute', 'tnc -TraceRoute'],
        4: ['nslookup', 'Resolve-DnsName']
      },
      explanation: '`ipconfig /all` shows the IP settings (a 169.254.x.x address would mean DHCP failed). `ping` sends ICMP echo requests to test reachability. `tracert` lists every router hop by sending packets with increasing TTL values, showing where the path breaks. `nslookup` queries DNS directly: if it fails while pinging the server\'s IP address works, the fault is name resolution. `ifconfig` and `traceroute` are the Linux/macOS names and do not exist on Windows.' },

    { id: 'm3-080', module: M, topic: T8, difficulty: 'hard', type: 'diagram',
      scenario: 'A food-delivery startup in Seoul gets a surge of orders every payday, so it splits its system into microservices. When a customer places an order, the order service saves it and must then inform the kitchen, rider-dispatch and notification services without waiting for them and without knowing how many services are listening.',
      prompt: 'Complete the diagram. [1] is the single entry point for the mobile app: it routes each call to the right service and checks the login token. [2] stores events and delivers each one to every subscribed service. [3] holds the orders and is used only by the order service. [4] is what the order service does right after saving an order.',
      diagram: {
        cols: 5, rows: 3,
        nodes: [
          { id: 'app', col: 0, row: 1, shape: 'actor', text: 'Customer app' },
          { id: 'gw', col: 1, row: 1, shape: 'rect', slot: 1 },
          { id: 'menu', col: 2, row: 0, shape: 'rect', text: 'Menu service' },
          { id: 'ord', col: 2, row: 1, shape: 'rect', text: 'Order service' },
          { id: 'odb', col: 2, row: 2, shape: 'db', slot: 3 },
          { id: 'mq', col: 3, row: 1, shape: 'rect', slot: 2 },
          { id: 'kit', col: 4, row: 0, shape: 'rect', text: 'Kitchen service' },
          { id: 'rider', col: 4, row: 1, shape: 'rect', text: 'Rider dispatch service' },
          { id: 'ntf', col: 4, row: 2, shape: 'rect', text: 'Notification service' }
        ],
        edges: [
          { from: 'app', to: 'gw', label: 'HTTPS' },
          { from: 'gw', to: 'menu' },
          { from: 'gw', to: 'ord' },
          { from: 'ord', to: 'odb', arrow: 'both' },
          { from: 'ord', to: 'mq', slot: 4 },
          { from: 'mq', to: 'kit' },
          { from: 'mq', to: 'rider' },
          { from: 'mq', to: 'ntf' }
        ]
      },
      bank: ['API gateway', 'Message broker', 'Order database', 'Publish OrderPlaced event', 'Shared database for all services', 'Wait for each service to reply', 'Hypervisor'],
      answer: { 1: 'API gateway', 2: 'Message broker', 3: 'Order database', 4: 'Publish OrderPlaced event' },
      explanation: 'The **API gateway** is the microservices front door (routing, token checks, rate limits). The order service **publishes an OrderPlaced event** to a **message broker** (e.g. Kafka or RabbitMQ), which delivers it to every subscriber, so the producer neither waits nor knows who listens: event-driven, loose coupling. Each microservice owns its data, so the order service has its own **order database**; a shared database for all services would couple them again, and waiting for each service to reply is the synchronous style the scenario rules out.' },

    { id: 'm3-081', module: M, topic: T9, difficulty: 'medium', type: 'multi',
      scenario: 'A state university\'s IT team built its own online enrollment web app in Python with a PostgreSQL database. The team has no staff to patch or maintain servers, so it deploys the app on a **PaaS** such as Google App Engine.',
      prompt: 'Under PaaS, which tasks remain the **university\'s** responsibility? Select all that apply.',
      choices: [
        'Fixing bugs in the enrollment app\'s own code',
        'Applying security patches to the servers\' operating system',
        'Designing the database tables and keeping student records accurate',
        'Replacing failed disks and servers in the data center',
        'Deciding which staff and students may view or change which records in the app',
        'Installing and maintaining the hypervisor that runs the platform'
      ],
      answer: [0, 2, 4],
      explanation: 'In **PaaS** the provider runs the hardware, virtualization, operating system and runtime platform, including patching and replacing failed equipment. The customer still owns its **application code, its data and the access rules** inside the app. Patching the guest OS would be the university\'s job only under IaaS, and under SaaS the university could not run its own custom app at all.' },

    { id: 'm3-082', module: M, topic: T9, difficulty: 'hard', type: 'essay',
      scenario: 'A Metro Manila city installs 300 AI traffic cameras. Each camera streams full video to a cloud data center in Singapore, where software detects crashes and reckless driving. The monthly internet bill is huge, alerts arrive 3 to 5 seconds after an incident, and whenever the fiber link goes down, no alerts are produced at all.',
      prompt: 'Recommend an architecture change and explain how it solves each problem. What should still go to the central cloud?',
      keywords: [
        ['edge', 'fog'],
        ['latency', 'real time', 'round trip', 'millisecond', 'faster response'],
        ['bandwidth', 'less data', 'only events', 'only metadata', 'only the clips', 'only clips', 'upload only', 'send only', 'filter', 'compress', 'cost'],
        ['offline', 'outage', 'disconnect', 'autonom', 'store and forward', 'without internet', 'without the internet', 'without connectivity', 'keep working', 'keeps working', 'continue working', 'still work'],
        [' train', 'retrain', 'analytics', 'historical', 'long term', 'archiv', 'dashboard', 'aggregat']
      ],
      model: 'Move the detection to **edge** computing: install small GPU edge boxes (or smart cameras) at intersections or district hubs that run the detection model right next to the cameras. Because the video is analysed a few metres away instead of after a round trip to Singapore, **latency** drops from seconds to milliseconds and incidents are flagged in near real time. Only events, short clips and counts are uploaded instead of 300 full streams, which cuts **bandwidth** and the monthly cost. Each edge box keeps working **offline** when the connection drops: it still warns the local traffic office and stores events to send later (store and forward). The central platform should still handle what needs the big picture: **long-term** storage and archiving, city-wide analytics and dashboards, and training improved detection models that are then pushed out to the edge boxes.',
      explanation: 'Edge computing processes data close to where it is produced. A good answer links it to each symptom (lower latency, less bandwidth, autonomy during outages) and keeps heavy, non-urgent work such as model training, archiving and city-wide analytics in the central cloud.' },

    { id: 'm3-083', module: M, topic: T10, difficulty: 'medium', type: 'match',
      prompt: 'Classify each storage setup as DAS, NAS or SAN.',
      scenario: 'An IT consultant is reviewing the storage used by several clients: a rural health center, a BPO office, a bank and a hospital.',
      categories: ['DAS', 'NAS', 'SAN'],
      items: [
        { text: 'The rural health center backs up patient records to an external USB hard drive plugged into its only PC', cat: 0 },
        { text: 'Disks inside one server that are used only by that server and not shared over any network', cat: 0 },
        { text: 'The BPO\'s HR team opens shared Word and Excel files from a mapped network drive (SMB) on the office LAN', cat: 1 },
        { text: 'An appliance that serves folders to many PCs over the normal LAN using NFS or SMB', cat: 1 },
        { text: 'The bank\'s core-banking database cluster gets fast block-level storage over Fibre Channel', cat: 2 },
        { text: 'Two clustered hospital database servers see the same remote volume as a local disk over iSCSI on a dedicated storage network', cat: 2 }
      ],
      explanation: '**DAS** is attached directly to one machine (internal disks, USB or eSATA drives) and is not shared over a network. **NAS** shares **files** over the ordinary LAN with NFS or SMB, so users see folders. **SAN** gives servers **block-level** volumes over a dedicated storage network (Fibre Channel or iSCSI), so they appear as local disks, which databases and clusters need. The key test is file-level sharing (NAS) versus block-level access (SAN).' },

    { id: 'm3-084', module: M, topic: T10, difficulty: 'medium', type: 'mcq',
      scenario: 'During an 11.11 sale, an online store runs checkout on three identical web servers behind a load balancer that uses round robin. Each server keeps a shopper\'s cart and login session in its own memory, and sessions are not shared between servers. Shoppers complain that their carts suddenly become empty and they are asked to log in again.',
      prompt: 'Without changing the application during the sale, which load-balancing algorithm stops this problem?',
      choices: [
        'Least connections',
        'Weighted round robin',
        'IP hash (each client IP always goes to the same server)',
        'Least response time'
      ],
      answer: 2,
      explanation: 'The cart lives on one server, but round robin sends the next request to a different server that has no session. **IP hash** maps each client IP address to the same server, so a shopper keeps reaching the server that holds the cart (session affinity). Least connections and least response time pick whichever server is least busy at that moment, and weighted round robin only changes the share each server gets, so all three still move shoppers between servers. Caveat: shoppers behind one carrier NAT share an IP and pile onto one server, so the lasting fix is a shared session store (e.g. Redis) that makes the servers stateless.' },

    { id: 'm3-085', module: M, topic: T10, difficulty: 'hard', type: 'essay',
      scenario: 'A coastal county office in South Korea runs its website on one virtual machine with 4 vCPUs and 8 GB of RAM. When a typhoon warning is issued, traffic jumps about 20 times as residents check evacuation shelters and school closures, and the site goes down. The IT head proposes buying the largest single server the budget allows (64 vCPUs, 256 GB RAM). Most pages are identical for every visitor.',
      prompt: 'Evaluate the proposal and recommend a better approach. Explain how your design handles the spikes and what the application must change to support it.',
      keywords: [
        ['scale up', 'scaling up', 'vertical'],
        ['scale out', 'scaling out', 'horizontal', 'more instances', 'multiple instances', 'several instances'],
        ['single point of failure', 'spof', 'ceiling', 'hardware limit', 'upper limit', 'downtime', 'idle', 'wasted', 'redundan'],
        ['load balanc', 'auto scal', 'autoscal', 'elastic'],
        ['stateless', 'cdn', 'content delivery', 'cach', 'shared session', 'session store']
      ],
      model: 'Buying one huge machine is **scaling up** (vertical scaling). It has a hardware ceiling, usually needs downtime to upgrade, is still a **single point of failure**, and sits idle most of the year while being paid for. A better approach is to **scale out** (horizontal scaling): run several smaller instances behind a **load balancer**, with **auto scaling** that adds instances when a warning is issued and removes them after the storm, so the county pays for extra capacity only during spikes, and health checks route around a failed instance. Because most content is identical for every visitor, serve it through a **CDN** and caching so most requests never reach the origin. To scale out, the application must be **stateless**: keep sessions and uploaded files in a shared store or database instead of one machine\'s memory or disk, so any instance can answer any request.',
      explanation: 'Scale up adds power to one machine and keeps its limits and single point of failure; scale out adds machines behind a load balancer and suits elastic, spiky demand. A strong answer names auto scaling, offloading identical content to a CDN or cache, and the stateless design that makes scale out work.' },

    // ---------- Real-incident set (m3-086 to m3-091) ----------
    { id: 'm3-086', module: M, topic: T10, difficulty: 'medium', type: 'mcq',
      scenario: 'On 15 October 2022, a fire broke out in the battery area of the electrical room at the SK C&C data center in Pangyo, South Korea. Power to the servers was cut, and Kakao services such as KakaoTalk, Kakao T and Kakao Pay stopped working. Some services came back within a day, but full recovery took several days. The government review found that the tools Kakao used to operate and manage its services were not duplicated at another data center, which slowed recovery.',
      prompt: 'Which design change would have done the most to keep the services running?',
      choices: [
        'Add more servers and RAID 6 disk arrays inside the same Pangyo data center',
        'Install a larger UPS battery bank in the same building so the servers can run longer on battery power',
        'Run the services, their data and the operation tools active-active (or with a hot standby) in at least two data centers in different locations, and rehearse failover regularly',
        'Take nightly backups to a NAS in the same server room'
      ],
      answer: 2,
      explanation: 'The whole site was lost, so only a **second, geographically separate site** that already runs (active-active) or can take over at once (hot standby) keeps the RTO short. The operation and management tools must be duplicated too, or engineers cannot run the failover. More servers, RAID or nightly backups in the same building fail together with that building: they protect against a disk or server failure, not a site disaster. A bigger battery bank does not help when the fire is in the battery area and the power is cut to fight it.' },

    { id: 'm3-087', module: M, topic: T6, difficulty: 'hard', type: 'mcq',
      scenario: 'On 4 October 2021, Facebook, Instagram and WhatsApp were unreachable worldwide for about six hours. During routine maintenance, a command meant to check the capacity of the company backbone network accidentally took down all the backbone links between its data centers, and a bug in the audit tool failed to stop the command. The company DNS servers are built to stop advertising their own IP prefixes with **BGP** when they cannot reach the data centers, and they did so.',
      prompt: 'Why could users around the world not even resolve the name facebook.com, although the DNS servers were still running?',
      choices: [
        'The DNS records for facebook.com were deleted from the zone file by the maintenance command',
        'The DNS servers withdrew their BGP routes, so routers on the Internet no longer had any path to the IP addresses of those DNS servers',
        'The domain registration expired, so the top-level domain servers removed the delegation',
        'OSPF inside the data centers stopped running, so the DNS servers could not assign IP addresses to clients'
      ],
      answer: 1,
      explanation: '**BGP** tells the rest of the Internet which IP prefixes can be reached through which autonomous system. Once the DNS servers withdrew their advertisements, those prefixes vanished from Internet routing tables, so resolvers could not reach the authoritative DNS servers and every name lookup failed, even though the servers and their records still existed. The records were not deleted and the domain did not expire. OSPF is an interior protocol and does not hand out client addresses (that is DHCP). The case also shows a hidden dependency: the internal tools that engineers needed to fix the network relied on the same network.' },

    { id: 'm3-088', module: M, topic: T10, difficulty: 'medium', type: 'short',
      scenario: 'After the 2022 Pangyo data center fire, a Korean fintech company decides to run its payment service active-active in two data centers in different cities. Each data center on its own is available 99% of the time, and their failures are independent. The service is up whenever at least one data center is up.',
      prompt: 'What is the availability of the payment service, in percent?',
      answer: ['99.99', '99.99%'],
      explanation: 'For components in **parallel**, the service is down only when both sites are down at once: 0.01 x 0.01 = 0.0001. Availability = 1 - 0.0001 = 0.9999 = **99.99%**. That cuts yearly downtime from about 87.6 hours (one site at 99%) to about 52.6 minutes. Multiplying 0.99 x 0.99 = 98.01% is the formula for components in **series**, where every part must work; it is the usual mistake.' },

    { id: 'm3-089', module: M, topic: T9, difficulty: 'hard', type: 'multi',
      scenario: 'On 28 February 2017, Amazon S3 in the US-EAST-1 (Northern Virginia) region failed for several hours, and many websites and services that stored data there broke with it. An authorized engineer following an established playbook ran a command to remove a small number of servers from one S3 subsystem, but one input was typed wrongly and a much larger set of servers was removed, including servers that two core subsystems needed. Those subsystems had to be fully restarted. The AWS status dashboard itself depended on S3, so it could not show the outage at first.',
      prompt: 'Which changes reduce the chance of a repeat or limit its blast radius? Select all that apply.',
      choices: [
        'Make the tool remove capacity slowly, a little at a time, instead of all at once',
        'Make the tool refuse any removal that would take a subsystem below its minimum required capacity',
        'Split the subsystems into smaller independent cells, so one mistake or failure affects only part of the service',
        'Give operators a faster script that removes every requested server in a single step',
        'Host the status dashboard on the same storage service it reports on, so both always show the same state',
        'Move all customers to larger virtual machine instance types'
      ],
      answer: [0, 1, 2],
      explanation: 'A typo is a human error that will happen again, so the fix is in the tooling and the architecture. **Rate-limiting** removal gives time to notice a mistake, a **minimum-capacity safeguard** blocks a command that would break the service, and **cells** shrink the blast radius so a fault hits only a slice of the service. These match the changes AWS announced after the incident. A faster all-at-once script makes the same mistake bigger. A status page must not depend on the system it monitors, or it fails at the very moment it is needed. Larger instances add capacity but do nothing about a bad command.' },

    { id: 'm3-090', module: M, topic: T9, difficulty: 'medium', type: 'order',
      scenario: 'On 19 July 2024, a faulty content update for the CrowdStrike Falcon security sensor made Windows computers crash with a blue screen. Microsoft estimated that about 8.5 million Windows devices were affected, disrupting airlines, hospitals and banks, and many machines had to be fixed by hand. The update had gone to customer machines broadly instead of to a small group first.',
      prompt: 'A vendor now ships updates to a large fleet of machines with a staged (canary) rollout. Put the steps in order.',
      items: [
        'Test the update automatically in a lab that runs the same operating system versions as customers',
        'Release it to a small canary group, such as 1% of hosts',
        'Watch crash rates and health signals from the canary group, and roll back at once if they get worse',
        'Widen the release in rings, for example to 10% and then 50% of hosts, checking health after each ring',
        'Release to all remaining hosts'
      ],
      explanation: 'A **canary** or ring rollout limits the blast radius of a bad change: it is tested first, then reaches only a few machines, and is checked before each wider step, so a fault that slipped through testing stops at a small group instead of every customer. Monitoring and the rollback decision must come **before** widening the release; widening first would spread the fault. Releasing to everyone at once skips all of these checks.' },

    { id: 'm3-091', module: M, topic: T7, difficulty: 'hard', type: 'essay',
      scenario: 'On 17 November 2023, the South Korean government administrative network failed. Civil servants could not use the Saeol administrative system, and the Government24 portal, where citizens request official documents online, stopped working. Full recovery took more than two days. The government said the fault was in an **L4 switch** in the shared GPKI system that many government services rely on to verify logins and digital signatures.',
      prompt: 'Explain what an L4 switch does, why one faulty unit could stop so many services, and how you would redesign this part to keep services up.',
      keywords: [
        ['load balanc', 'distribut', 'transport layer', 'layer 4', 'tcp', 'port number'],
        ['single point of failure', 'spof', 'common dependency', 'depend on'],
        ['redundan', ' pair', 'active standby', 'active active', 'failover', 'fail over', 'standby', 'duplicat', 'second unit'],
        ['health check', 'heartbeat', 'monitor', 'alert'],
        ['blast radius', 'isolat', ' cell', 'separate', 'segment', 'fallback', 'degrad', 'cach']
      ],
      model: 'An L4 switch is a **load balancer** that works at the transport layer (layer 4): it spreads incoming TCP and UDP sessions across several servers using IP addresses and port numbers, and it stops sending traffic to servers that fail. Because every login and signature check of many services passed through this one unit, it was a **single point of failure**: when it broke, every service that depends on the shared GPKI system broke with it. To fix this, deploy the L4 switches as a **redundant** pair (active-standby or active-active) with automatic failover, ideally with a second pair in another data center. Add **health checks** and monitoring with alerts so a faulty unit is detected and taken out of the path in seconds. Finally, reduce the blast radius: **separate** the authentication path for each group of services into cells, and give critical services a fallback, such as a cached or degraded mode, so one fault cannot stop everything at once.',
      explanation: 'A good answer defines the L4 switch as a transport-layer load balancer, names the single point of failure in a shared dependency, and proposes redundancy with failover, health monitoring, and isolation that limits the blast radius.' }
  );
})(window.TOPCIT = window.TOPCIT || { modules: [], questions: [] });
