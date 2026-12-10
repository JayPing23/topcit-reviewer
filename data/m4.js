(function (T) {
  T.modules.push({
    id: 'm4',
    code: 'M4',
    title: 'Information Security',
    desc: 'Protecting information assets: security principles, attacks, cryptography, PKI, access control, network and application security, risk management, incident response, and privacy and cybercrime law (Philippine, Korean and EU).',
    topics: [
      'Security Fundamentals',
      'Threats, Attacks & Malware',
      'Cryptography',
      'PKI, Digital Signatures & Certificates',
      'Authentication & Access Control',
      'Network Security',
      'Web & Application Security',
      'Security Management & Risk',
      'Incident Response & Digital Forensics',
      'Privacy, Law & Ethics'
    ],
    notes: [
      { topic: 'Security Fundamentals',
        summary: 'Information security protects information assets by preserving confidentiality, integrity and availability (the CIA triad). Design principles such as least privilege, separation of duties and defense in depth decide how controls are chosen and combined.',
        points: [
          '**Confidentiality**: only authorized people can read the data (encryption, access control). **Integrity**: data is not changed without authorization (hashes, digital signatures). **Availability**: authorized users can use the system when needed (backups, redundancy, DDoS protection).',
          'Map attacks to CIA: reading or capturing data = confidentiality; altering data = integrity; blocking or destroying access (DDoS, cut cable) = availability.',
          '**AAA**: **Authentication** (prove who you are), **Authorization** (what you may do), **Accounting** (record what you did). Availability belongs to CIA, not AAA.',
          '**Non-repudiation**: the sender cannot later deny an action. It comes from a **digital signature** made with the sender\'s private key. A shared-key MAC/HMAC cannot give non-repudiation because both parties hold the key.',
          '**Authenticity**: the data or user is genuine. **Accountability**: every action can be traced to one person (unique user IDs + audit logs).',
          '**Least privilege**: give only the minimum access needed for the job. **Need-to-know**: even with clearance, access only the data the current task requires.',
          '**Separation of duties**: split a critical task so one person cannot complete it alone (e.g. one person creates a supplier, another approves payments). Job rotation helps detect fraud.',
          '**Defense in depth**: several independent layers (firewall + IDS + patching + encryption + training) so one failed control does not expose the asset.',
          '**Security by design**: build security in from requirements onward, with secure defaults. **Zero trust**: never trust a user or device because of its network location; always verify every request.',
          'Linux permissions: `chmod 600` = owner read/write only (`-rw-------`), right for private keys; `644` = owner rw, everyone else read (`-rw-r--r--`); `777` = everyone full access (never for secrets).'
        ],
        terms: [
          ['CIA triad', 'Confidentiality, Integrity and Availability: the three core goals of information security.'],
          ['Non-repudiation', 'Proof of origin that the sender cannot deny; provided by digital signatures.'],
          ['Least privilege', 'Grant only the minimum rights needed to do the job.'],
          ['Separation of duties', 'Divide a sensitive task among two or more people to prevent fraud and error.'],
          ['Defense in depth', 'Layering multiple different controls around an asset.'],
          ['Zero trust', 'Security model of "never trust, always verify" for every user, device and request.']
        ],
        tip: 'For "which property is violated" questions, look at the verb: read or leak = confidentiality, change = integrity, block or destroy access = availability.' },

      { topic: 'Threats, Attacks & Malware',
        summary: 'A threat exploits a vulnerability to harm an asset. TOPCIT expects you to recognise malware types, social engineering tricks, network attacks and password attacks from short descriptions, and to name the matching defense.',
        points: [
          '**Virus**: attaches to a host file and spreads when the user runs it. **Worm**: self-replicates across the network with no host file and no user action. **Trojan horse**: looks like useful software but hides a malicious function (e.g. a backdoor).',
          '**Ransomware**: encrypts files and demands payment. **Spyware**: secretly collects user data. **Rootkit**: hides itself (often at kernel level) to keep privileged access. **Botnet**: many infected "zombie" hosts controlled through a command-and-control server, used for DDoS and spam. **Logic bomb**: code that runs when a condition or date is met.',
          'Social engineering: **phishing** (mass fake email), **spear phishing** (targets a specific person or group), **whaling** (targets executives), **vishing** (voice call), **smishing** (SMS), **pretexting** (invented story or identity to get information), **tailgating** (following an authorized person through a secured door).',
          '**DoS/DDoS** exhausts resources. **SYN flood**: the attacker sends many TCP SYN packets (often with spoofed sources) and never completes the three-way handshake, so half-open connections fill the server backlog. Defenses: SYN cookies, rate limiting, DDoS scrubbing.',
          '**MITM**: attacker secretly relays and may alter traffic (ARP spoofing, rogue Wi-Fi); defense = TLS with certificate validation. **Spoofing**: faking an IP, MAC, email or DNS identity. **Sniffing**: capturing packets, dangerous for plaintext protocols (Telnet, FTP, HTTP). **Session hijacking**: stealing a valid session ID or cookie.',
          'Password attacks: **brute force** (try every combination), **dictionary** (try a word list), **rainbow table** (precomputed hash-to-password table), credential stuffing (reuse leaked pairs). A unique random **salt** per password defeats rainbow tables; slow hashing, lockout and MFA slow the rest.',
          '**Zero-day**: exploits a vulnerability the vendor does not yet know about, so no patch exists. **APT** (advanced persistent threat): skilled, well-funded, long-term targeted attack that stays hidden to steal data.'
        ],
        terms: [
          ['Worm', 'Self-replicating malware that spreads over networks without a host file.'],
          ['Rootkit', 'Malware that hides its presence and keeps privileged (root/kernel) access.'],
          ['Whaling', 'Phishing aimed at senior executives.'],
          ['Pretexting', 'Using an invented scenario or false identity to trick someone into giving information.'],
          ['SYN flood', 'DoS attack that leaves many half-open TCP connections.'],
          ['Rainbow table', 'Precomputed table that maps hashes back to passwords; defeated by salting.'],
          ['Zero-day', 'Attack on a vulnerability that has no vendor patch yet.'],
          ['APT', 'Advanced persistent threat: stealthy, long-term, targeted attack campaign.']
        ],
        tip: 'Virus vs worm: a virus needs a host file and a user action; a worm spreads by itself. Salt stops rainbow tables, not a plain brute-force attack.' },

      { topic: 'Cryptography',
        summary: 'Cryptography provides confidentiality (encryption), integrity (hashes, MACs) and authentication. Know which algorithms are symmetric or asymmetric, how many keys each needs, which hashes are broken, and why real systems combine both kinds of encryption.',
        points: [
          '**Symmetric**: the same secret key encrypts and decrypts; fast, but the key must be shared safely. **DES** (56-bit key, broken by brute force), **3DES** (legacy), **AES** (128-bit block; 128/192/256-bit keys; current standard).',
          '**Block cipher** encrypts fixed-size blocks (AES = 128-bit blocks). **Stream cipher** encrypts bit by bit or byte by byte with a keystream (RC4 is broken; ChaCha20 is modern).',
          'Modes: **ECB** encrypts each block independently, so identical plaintext blocks give identical ciphertext blocks and patterns leak (avoid). **CBC** XORs each block with the previous ciphertext block and starts with a random IV, which hides patterns.',
          '**Asymmetric** (public-key): a key pair; what one key encrypts only the other decrypts. **RSA** (based on factoring large numbers), **ECC** (same strength with much shorter keys), **Diffie-Hellman** (key agreement over an insecure channel; it does not encrypt data by itself). Much slower than symmetric.',
          'Key counts for n users: symmetric needs **n(n-1)/2** keys (20 users = 190); asymmetric needs **2n** keys (20 users = 40, one pair each).',
          '**Hash**: one-way function with fixed-length output. Properties: preimage resistance (cannot find the input from the hash), second-preimage resistance, **collision resistance** (cannot find any two inputs with the same hash), avalanche effect. **MD5** and **SHA-1** are broken (collisions found); use **SHA-256** (256 bits = 64 hex characters) or SHA-3.',
          '**Salt**: random value, unique per password, stored next to the hash; equal passwords then hash differently and rainbow tables become useless. For passwords use slow algorithms: bcrypt, scrypt, Argon2, PBKDF2.',
          '**MAC/HMAC**: hash combined with a shared secret key; gives integrity and authenticity of origin but **not** non-repudiation.',
          '**Hybrid encryption** (digital envelope): a random symmetric **session key** encrypts the bulk data (fast); the **receiver\'s public key** encrypts the session key; the receiver recovers it with the **receiver\'s private key**. TLS and PGP work this way.'
        ],
        terms: [
          ['AES', 'Advanced Encryption Standard: symmetric block cipher, 128-bit block, 128/192/256-bit key.'],
          ['ECB', 'Electronic Codebook mode: each block encrypted alone; leaks patterns.'],
          ['IV', 'Initialization vector: random starting value that makes equal plaintexts encrypt differently (e.g. in CBC).'],
          ['Collision', 'Two different inputs that produce the same hash value.'],
          ['Salt', 'Random per-password value added before hashing.'],
          ['HMAC', 'Keyed-hash message authentication code: hash + shared secret key.'],
          ['Session key', 'Temporary symmetric key used for one session, often exchanged with public-key crypto.']
        ],
        tip: 'Formula trap: symmetric keys = n(n-1)/2, asymmetric keys = 2n. DES, 3DES, AES and RC4 are symmetric; RSA, ECC and Diffie-Hellman are asymmetric.' },

      { topic: 'PKI, Digital Signatures & Certificates',
        summary: 'Public key infrastructure (PKI) binds public keys to identities through certificates signed by a trusted certificate authority. Exam questions focus on which key is used for what, the roles of CA and RA, revocation (CRL and OCSP), and how TLS uses certificates.',
        points: [
          'Key-usage rule: **confidentiality** = encrypt with the **receiver\'s public key**, receiver decrypts with the receiver\'s private key. **Signature** = sign with the **sender\'s private key**, anyone verifies with the sender\'s public key.',
          '**Digital signature**: (1) hash the message, (2) sign the hash with the sender\'s private key (in RSA this works like encrypting it) = signature, (3) send message + signature, (4) receiver re-hashes the message and verifies the signature with the sender\'s public key, (5) compare the two hashes. It gives integrity, origin authentication and non-repudiation, but not confidentiality.',
          '**Digital envelope**: the message is encrypted with a symmetric session key and the session key is encrypted with the receiver\'s public key; often combined with a signature.',
          '**CA** (certificate authority) issues and signs certificates and publishes revocation information. **RA** (registration authority) verifies the applicant\'s identity and forwards approved requests to the CA; it does not sign certificates. A **repository/directory** publishes certificates and CRLs.',
          '**CRL**: signed list of revoked certificate serial numbers, published periodically by the CA. **OCSP**: real-time query that returns the status (good / revoked / unknown) of one certificate.',
          '**X.509** fields: version, serial number, signature algorithm, issuer, validity period (not before / not after), subject, subject public key, extensions (e.g. subject alternative names, key usage), plus the CA\'s signature. The private key is never inside a certificate.',
          '**Chain of trust**: server (leaf) certificate is signed by an intermediate CA, which is signed by a **root CA** whose self-signed certificate is pre-installed in the OS or browser trust store (root of trust). The client checks each signature, dates, hostname and revocation.',
          '**TLS 1.2 handshake** (overview): ClientHello (versions, cipher suites, random) -> ServerHello (chosen suite) -> server sends certificate -> client validates it -> key exchange agrees on a shared secret -> both derive symmetric session keys and send Finished -> encrypted application data. TLS 1.3 shortens this to one round trip, removes static RSA key exchange, and full handshakes use (EC)DHE for forward secrecy.'
        ],
        terms: [
          ['CA', 'Certificate authority: trusted party that issues and signs certificates.'],
          ['RA', 'Registration authority: verifies identities for the CA; does not sign.'],
          ['CRL', 'Certificate revocation list: CA-signed list of revoked certificates.'],
          ['OCSP', 'Online Certificate Status Protocol: real-time status check of one certificate.'],
          ['X.509', 'Standard format for public key certificates.'],
          ['Root CA', 'Top of the chain; self-signed certificate trusted by the client.'],
          ['Digital envelope', 'Data encrypted with a session key plus that key encrypted with the receiver\'s public key.']
        ],
        tip: 'Always ask "whose key?". Signatures use the sender\'s pair (private to sign, public to verify); secrecy uses the receiver\'s pair (public to encrypt, private to decrypt).' },

      { topic: 'Authentication & Access Control',
        summary: 'Access control decides who may do what: first identify and authenticate the user, then authorize actions and account for them. Know the authentication factors, SSO protocols such as Kerberos and OpenID Connect, biometric error rates, and the classic access control models.',
        points: [
          '**Identification** = claim an identity (username). **Authentication** = prove it (password, token, fingerprint). **Authorization** = decide what the identity may access. **Accounting** = log the activity.',
          'Factors: **something you know** (password, PIN), **something you have** (smart card, phone with OTP app, hardware token), **something you are** (fingerprint, iris, face); also somewhere you are (location) and something you do (typing rhythm). **MFA** needs two or more **different** categories; password + PIN is still single-factor.',
          '**SSO**: one login gives access to many systems (Kerberos, SAML, OpenID Connect). Convenient, but one stolen credential opens everything, so protect it with MFA.',
          '**Kerberos**: the KDC contains the **AS** and the **TGS**. Client authenticates to the AS and receives a **TGT**; presents the TGT to the TGS and receives a **service ticket**; presents the service ticket (with an authenticator) to the service. Uses symmetric keys and timestamps (clocks must be synchronized); the password never crosses the network.',
          '**OAuth 2.0** = delegated **authorization** (an access token lets an app call an API on your behalf). **OpenID Connect** = **authentication** layer on top of OAuth 2.0 that adds an **ID token** (JWT) describing the user. SAML = XML-based enterprise SSO.',
          'Password storage: never plaintext or reversible encryption. Store a salted, slow hash: in Python `bcrypt.hashpw(pw, bcrypt.gensalt())`, verify with `bcrypt.checkpw()`. Policy: long passwords or passphrases, lockout or rate limiting, check against breached lists, MFA.',
          'Biometrics: **FAR** (false acceptance rate, Type II error, a security risk) and **FRR** (false rejection rate, Type I error, an inconvenience). **CER/EER** is the point where FAR = FRR; a lower CER means a more accurate device.',
          '**DAC**: the owner decides (ACLs, `chmod`). **MAC**: the system enforces labels and clearances (military). **RBAC**: permissions are attached to job roles. **ABAC**: policies evaluate attributes of user, resource and environment (department, time, device).',
          '**Bell-LaPadula** (confidentiality): **no read up** (simple security property), **no write down** (star property). **Biba** (integrity): no read down, no write up.'
        ],
        terms: [
          ['TGT', 'Ticket-granting ticket issued by the Kerberos AS, used to request service tickets.'],
          ['KDC', 'Kerberos key distribution center: Authentication Server + Ticket-Granting Server.'],
          ['OpenID Connect', 'Identity layer on OAuth 2.0 that issues ID tokens.'],
          ['FAR', 'False acceptance rate: impostors wrongly accepted (Type II).'],
          ['FRR', 'False rejection rate: legitimate users wrongly rejected (Type I).'],
          ['CER', 'Crossover error rate: where FAR equals FRR; lower is better.'],
          ['RBAC', 'Role-based access control: rights assigned to roles, users assigned to roles.'],
          ['Bell-LaPadula', 'Confidentiality model: no read up, no write down.']
        ],
        tip: 'Bell-LaPadula protects secrets and Biba protects integrity; their rules are mirror images. If a question says "on top of OAuth 2.0" and "who the user is", the answer is OpenID Connect.' },

      { topic: 'Network Security',
        summary: 'Network security controls traffic between zones and detects attacks on the wire. Know the firewall generations and how rule order works, the DMZ design, IDS versus IPS, IPsec modes and protocols, and supporting tools such as honeypots, NAC and SIEM.',
        points: [
          '**Packet filter**: stateless, checks IP addresses, ports and protocol of each packet (layers 3-4). **Stateful inspection**: tracks connections in a state table and allows return traffic of established sessions. **Proxy / application gateway**: works at layer 7, terminates and inspects content, hides internal hosts. **NGFW**: stateful + application awareness + IPS + user identity (deep packet inspection).',
          'Rule processing: **top-down, first match wins**. Put specific rules before general ones. A final **implicit (default) deny** blocks everything not explicitly allowed, e.g. `ufw default deny incoming` then `ufw allow 443/tcp`.',
          '**DMZ** (screened subnet): segment between an external and an internal firewall that hosts public servers (web, mail, DNS). The Internet reaches the DMZ only on needed ports; the DMZ reaches the internal LAN only narrowly; the Internet never reaches the LAN directly.',
          '**IDS**: passive, monitors a copy of traffic and alerts. **IPS**: sits **inline** and can drop or block traffic. **Signature-based** detection matches known patterns (few false positives, misses zero-days); **anomaly-based** detection flags deviation from a baseline (can catch new attacks, more false positives).',
          '**False positive**: alert on legitimate activity. **False negative**: a real attack that is missed (the more dangerous error).',
          '**IPsec**: **AH** gives integrity and origin authentication but **no encryption**; **ESP** gives encryption (confidentiality) plus optional integrity/authentication. **Transport mode** protects only the payload and keeps the original IP header (host-to-host). **Tunnel mode** encapsulates the whole original packet in a new IP header (gateway-to-gateway site-to-site VPN). IKE negotiates the keys.',
          '**SSL/TLS**: SSL is obsolete; use TLS 1.2 or 1.3 (HTTPS on port 443). **Wi-Fi**: WEP is broken; WPA2 uses AES-CCMP (Personal = pre-shared key, Enterprise = 802.1X); **WPA3** uses SAE, which resists offline dictionary attacks.',
          '**Honeypot**: decoy system that lures attackers so they can be detected and studied. **NAC**: checks a device\'s identity and posture (patches, antivirus) before letting it on the network. **SIEM**: collects and correlates logs from many sources for real-time alerts and investigation.'
        ],
        terms: [
          ['Stateful firewall', 'Firewall that tracks connection state to allow valid return traffic.'],
          ['Implicit deny', 'Final default rule that blocks anything not explicitly allowed.'],
          ['DMZ', 'Screened subnet for public-facing servers between two firewalls.'],
          ['IPS', 'Inline intrusion prevention system that can block attacks.'],
          ['ESP', 'IPsec Encapsulating Security Payload: provides encryption.'],
          ['Tunnel mode', 'IPsec mode that encapsulates the entire original IP packet.'],
          ['Honeypot', 'Decoy system used to attract and observe attackers.'],
          ['SIEM', 'Security information and event management: central log correlation and alerting.']
        ],
        tip: 'AH = Authentication Header, never encryption. If the question needs confidentiality, the answer contains ESP; if it must also hide the original IP header, it is ESP in tunnel mode.' },

      { topic: 'Web & Application Security',
        summary: 'Most breaches enter through applications, so TOPCIT tests the OWASP Top 10 and the secure-coding fix for each common flaw. Learn to match each attack to its specific defense and to place security activities across the SDLC.',
        points: [
          '**OWASP Top 10 (2021)**, the numbering used here (a 2025 edition re-orders the list and adds Software Supply Chain Failures): A01 Broken Access Control, A02 Cryptographic Failures, A03 Injection (now includes **XSS**), A04 Insecure Design, A05 Security Misconfiguration, A06 Vulnerable and Outdated Components, A07 Identification and Authentication Failures, A08 Software and Data Integrity Failures, A09 Security Logging and Monitoring Failures, A10 Server-Side Request Forgery.',
          '**SQL injection**: input such as `\' OR \'1\'=\'1` changes the query logic. Fix: **parameterized queries / prepared statements** (Java `conn.prepareStatement(sql)` with `?` and `ps.setString(1, value)`; Python `cur.execute(sql, (value,))`), plus a least-privilege database account. Hand-made escaping is fragile.',
          '**XSS**: **stored** (script saved on the server, e.g. in a comment, runs for every viewer), **reflected** (script in the request is echoed back; delivered by a crafted link), **DOM-based** (client-side JavaScript writes untrusted data into the page). Fix: context-aware **output encoding**, **Content-Security-Policy** (e.g. `default-src \'self\'; object-src \'none\'`), allow-list input validation; HttpOnly cookies limit cookie theft.',
          '**CSRF**: a malicious site makes a logged-in user\'s browser send an unwanted request, and the browser attaches the session cookie automatically. Fix: unpredictable **anti-CSRF token** checked on every state-changing request, `SameSite` cookies, re-authentication for sensitive actions.',
          '**Broken access control**: IDOR (changing an ID in the URL shows someone else\'s data), forced browsing to admin pages. Fix: check authorization on the server for every request, deny by default. **Security misconfiguration**: default accounts, directory listing, verbose error messages and stack traces, unneeded services.',
          '**Input validation**: an **allow-list** (accept only known-good formats) is stronger than a deny-list (block known-bad). Always validate on the server.',
          'Session cookies: `HttpOnly` (JavaScript cannot read it), `Secure` (sent only over HTTPS), `SameSite=Strict` (never sent on cross-site requests; `Lax` still allows top-level navigation). Regenerate the session ID after login and set timeouts.',
          '**Buffer overflow**: writing past the end of a buffer can overwrite the return address and run attacker code. Unsafe C functions include `gets()` and `strcpy()`. Defenses: bounds checking and safe functions, stack canaries, DEP/NX, ASLR.',
          '**Secure SDLC**: security in every phase (security requirements, threat modeling in design, secure coding, security testing, secure deployment, patching). **SAST** = static, white-box, analyzes source code without running it, early in the SDLC. **DAST** = dynamic, black-box, attacks the running application from outside. **Penetration testing** = authorized simulated attack with a written scope.'
        ],
        terms: [
          ['Parameterized query', 'Query whose SQL text is fixed and whose inputs are sent separately as data.'],
          ['Stored XSS', 'Script saved on the server that runs in every visitor\'s browser.'],
          ['CSRF token', 'Secret random value tied to the session that a forged cross-site request cannot know.'],
          ['CSP', 'Content-Security-Policy header that limits where scripts and other resources may load from.'],
          ['HttpOnly', 'Cookie flag that hides the cookie from JavaScript.'],
          ['IDOR', 'Insecure direct object reference: accessing other records by changing an identifier.'],
          ['SAST', 'Static application security testing of source code.'],
          ['DAST', 'Dynamic application security testing of the running application.']
        ],
        tip: 'Match fix to attack: SQL injection -> parameterized query; XSS -> output encoding + CSP; CSRF -> token + SameSite. HTTPS alone fixes none of them.' },

      { topic: 'Security Management & Risk',
        summary: 'Security management runs security as a continuous, risk-based business process. You must know the ISMS and ISO/IEC 27001 PDCA cycle, the document hierarchy, quantitative risk formulas, risk treatment options, control categories, and business continuity planning.',
        points: [
          '**ISMS**: systematic, risk-based management of information security across people, process and technology. **ISO/IEC 27001** gives certifiable ISMS requirements (ISO/IEC 27002 gives control guidance). **PDCA**: **Plan** (scope, policy, risk assessment, select controls), **Do** (implement, train), **Check** (monitor, measure, internal audit, management review), **Act** (corrective action, improvement).',
          'Documents: **Policy** (high-level, mandatory management intent), **Standard** (mandatory specific rule, e.g. "AES-256 for laptops"), **Procedure** (step-by-step instructions), **Guideline** (recommended, optional advice). A baseline is a minimum configuration.',
          '**Risk = Asset value x Threat x Vulnerability** (also expressed as likelihood x impact). No vulnerability or no threat means no risk.',
          '**Qualitative** analysis rates risk as high/medium/low with scenarios and a matrix (fast, subjective). **Quantitative** analysis uses money values (objective, needs data).',
          '**SLE = AV x EF** (asset value x exposure factor). **ALE = SLE x ARO** (annualized rate of occurrence; ARO 0.25 = once every 4 years). A control is worth buying when **ALE(before) - ALE(after) - annual cost of control > 0**.',
          'Risk treatment: **avoid** (stop the risky activity), **transfer/share** (insurance, outsourcing), **mitigate/reduce** (add controls), **accept** (documented management decision when control costs exceed the benefit). What remains is **residual risk**.',
          'Controls by function: **preventive** (stop it: locks, firewall rules, badge readers), **detective** (find it: IDS, log review, CCTV recording), **corrective** (fix it: restore from backup, re-image), **deterrent** (discourage: warning signs), plus recovery and compensating. By type: **administrative** (policies, training, background checks), **technical** (firewalls, encryption, MFA), **physical** (guards, fences, locks).',
          'Risk management process: identify and value assets -> identify threats and vulnerabilities -> analyze and evaluate risk -> select treatment -> implement controls and monitor.',
          '**BCP** keeps critical business functions running during and after a disruption (whole organization). **DRP** restores IT systems and data after a disaster (a part of BCP). The **BIA** identifies critical functions, impacts, **MTD**, **RTO** (time to restore) and **RPO** (acceptable data loss); it is the input to BCP and DRP.',
          '**Security awareness** training (phishing, passwords, clean desk) addresses the human factor, often the weakest link.'
        ],
        terms: [
          ['ISMS', 'Information security management system.'],
          ['PDCA', 'Plan-Do-Check-Act continuous improvement cycle used by ISO/IEC 27001.'],
          ['SLE', 'Single loss expectancy = asset value x exposure factor.'],
          ['ALE', 'Annualized loss expectancy = SLE x ARO.'],
          ['ARO', 'Annualized rate of occurrence: expected number of events per year.'],
          ['Residual risk', 'Risk left after controls are applied.'],
          ['BIA', 'Business impact analysis: finds critical functions and tolerable downtime.'],
          ['RTO', 'Recovery time objective: maximum time to restore a function or system.']
        ],
        tip: 'Do the math in two steps: SLE first (AV x EF), then ALE (SLE x ARO). Buying insurance is transfer, not mitigation.' },

      { topic: 'Incident Response & Digital Forensics',
        summary: 'Incident response limits damage and restores service in an orderly way; digital forensics collects evidence so that it stays reliable and admissible. Know the NIST lifecycle, what happens in each phase, and the rules for handling evidence.',
        points: [
          '**NIST SP 800-61 Rev. 2 lifecycle** (the classic exam model; Rev. 3, 2025, maps response to the CSF 2.0 functions instead): (1) **Preparation** -> (2) **Detection & Analysis** -> (3) **Containment, Eradication & Recovery** -> (4) **Post-Incident Activity**, with feedback into preparation.',
          'Preparation: IR plan, **CSIRT** (computer security incident response team) roles and contacts, tools, backups, training. Detection & analysis: alerts from IDS/SIEM/antivirus/logs, triage, scope, prioritize, document.',
          '**Containment**: isolate or disconnect infected hosts, block attacker IPs, disable compromised accounts. **Eradication**: remove malware, close the vulnerability (patch), reset credentials. **Recovery**: restore from clean backups, return to service, monitor closely.',
          '**Post-incident activity**: lessons-learned meeting, incident report, root-cause analysis, update plans and controls.',
          '**Chain of custody**: a documented record of who collected, handled, transferred and stored each piece of evidence, when and why. A gap can make evidence inadmissible.',
          '**Order of volatility** (RFC 3227): collect the most volatile first: CPU registers and cache -> RAM (processes, network connections) -> temporary files and swap -> disk -> remote logs -> archival media (backups).',
          '**Forensic imaging**: bit-by-bit copy made through a **write blocker**; hash the original and the image (e.g. SHA-256); equal hashes prove the copy is identical. Analyze the copy, never the original.',
          'Live system: capture a RAM image before shutting down, because pulling the plug destroys memory-only malware, encryption keys and open connections.',
          'Logs and monitoring: centralize logs (SIEM), synchronize clocks with NTP, protect logs from tampering, retain them according to policy.'
        ],
        terms: [
          ['CSIRT', 'Computer security incident response team.'],
          ['Chain of custody', 'Documented history of who handled evidence and when.'],
          ['Order of volatility', 'Collect evidence that disappears fastest (registers, RAM) first.'],
          ['Write blocker', 'Device that allows reading a drive but blocks any writes to it.'],
          ['Forensic image', 'Exact bit-by-bit copy of storage media, verified by hash.'],
          ['Lessons learned', 'Post-incident review to improve future response.']
        ],
        tip: 'Isolating or disconnecting = containment; removing malware and patching = eradication; restoring from backup = recovery; the review meeting = post-incident activity.' },

      { topic: 'Privacy, Law & Ethics',
        summary: 'Security professionals must follow privacy and cybercrime laws and professional ethics. For the Philippines, focus on the Data Privacy Act of 2012 (RA 10173) and the Cybercrime Prevention Act of 2012 (RA 10175); also know the basics of the EU GDPR, Korea\'s PIPA and ISMS-P, and intellectual property.',
        points: [
          '**RA 10173, Data Privacy Act of 2012**: protects personal information processed by the government and the private sector. It created the **National Privacy Commission (NPC)**, which administers and enforces the law.',
          '**Personal information**: any information from which a person\'s identity is apparent or can reasonably be ascertained (name, address, phone number, email). **Sensitive personal information** includes race, ethnic origin, **marital status, age**, color, religious, philosophical or political affiliations; **health, education**, genetic or sexual life; offenses and court proceedings; **government-issued identifiers** (SSS, TIN, licenses, tax returns); and information classified by law.',
          'Roles: **data subject** (the person the data is about), **personal information controller** (PIC, decides why and how data is processed), **personal information processor** (PIP, processes on the PIC\'s behalf), **Data Protection Officer** (DPO, accountable for compliance).',
          'Data privacy principles: **transparency** (the data subject knows what is done with the data), **legitimate purpose** (processing is lawful and declared), **proportionality** (data is adequate, relevant, suitable, necessary and not excessive).',
          'Data subject rights: to be informed, to object, to access, to rectification, to erasure or blocking, to damages, and to **data portability** (get a copy in an electronic, commonly used format).',
          'Security and breaches: PICs must apply organizational, physical and technical measures. When sensitive personal information (or information that may enable identity fraud) is reasonably believed to have been acquired by an unauthorized person and real risk of serious harm is likely, notify the NPC and affected data subjects **within 72 hours** of knowledge (NPC Circular 16-03).',
          '**RA 10175, Cybercrime Prevention Act of 2012**: offenses against the confidentiality, integrity and availability of computer data and systems (**illegal access**, illegal interception, **data interference**, system interference, misuse of devices, cyber-squatting); computer-related offenses (forgery, fraud, identity theft); content-related offenses (cybersex, child pornography, **cyber libel**).',
          '**GDPR** (EU, applied since 2018): also applies to organizations **outside the EU** that offer goods or services to, or monitor, people in the EU; breach notification to the supervisory authority within 72 hours where feasible; fines up to EUR 20 million or 4% of global annual turnover, whichever is higher; rights include erasure and portability.',
          '**Korea\'s PIPA** (Personal Information Protection Act, 2011) covers both the public and private sectors. Since the 2020 amendment the **PIPC** (Personal Information Protection Commission) is the central, independent regulator, and **pseudonymized information** (identifiers replaced, re-identification key kept apart) may be used without consent for statistics, scientific research and public-interest archiving, with safeguards and a ban on re-identification. After a breach, controllers must notify affected data subjects and, above thresholds (e.g. 1,000+ people, sensitive or unique identifying data, or an external attack), report to the PIPC or KISA, generally within 72 hours.',
          '**ISMS-P**: Korea\'s certification for information security **and** personal information management, run by **KISA** under policy set by the PIPC and MSIT. It shares the risk-based management-system approach of **ISO/IEC 27001** (the international, worldwide standard) but adds requirements for each stage of personal data processing (collection, use, provision, destruction). Both certificates are valid for 3 years with yearly surveillance audits.',
          '**Intellectual property** (RA 8293, IP Code of the Philippines): **copyright** protects original expression, including software code; **patent** protects inventions; **trademark** protects brand names and logos; **trade secret** protects confidential business information. Licenses define permitted use.',
          '**Professional ethics** (e.g. ACM Code of Ethics, (ISC)2 Code): protect the public, act honestly and within authorization, keep competence up, and report discovered vulnerabilities responsibly to the owner instead of exploiting or publicizing them.'
        ],
        terms: [
          ['NPC', 'National Privacy Commission: Philippine agency that administers and enforces RA 10173.'],
          ['Data subject', 'Individual whose personal information is processed.'],
          ['PIC', 'Personal information controller: decides the purpose and means of processing.'],
          ['DPO', 'Data Protection Officer: person accountable for an organization\'s privacy compliance.'],
          ['Sensitive personal information', 'Specially protected categories such as health, religion, age, marital status and government IDs.'],
          ['Proportionality', 'Process only data that is adequate, relevant and not excessive for the purpose.'],
          ['RA 10175', 'Cybercrime Prevention Act of 2012.'],
          ['Pseudonymized information', 'Personal data whose identifiers are replaced so it cannot identify anyone without separately kept extra information; still personal data under Korea\'s PIPA.']
        ],
        tip: 'RA 10173 = privacy and the NPC; RA 10175 = cybercrime offenses such as illegal access and cyber libel. Remember that age, marital status, education and government IDs are sensitive personal information too.' }
    ]
  });

  T.questions.push(
    /* ---------- 1. Security Fundamentals ---------- */
    { id: 'm4-001', module: 'm4', topic: 'Security Fundamentals', difficulty: 'easy', type: 'mcq',
      prompt: 'A new payroll clerk is given access only to the payroll screens she needs for her work and nothing else. Which security principle is being applied?',
      choices: ['Defense in depth', 'Zero trust', 'Least privilege', 'Security by design'],
      answer: 2,
      explanation: '**Least privilege** grants only the minimum access required for the job. Defense in depth is about layering several controls, not about limiting one user\'s rights.' },

    { id: 'm4-002', module: 'm4', topic: 'Security Fundamentals', difficulty: 'medium', type: 'match',
      prompt: 'Drag each attack or incident to the CIA property it most directly violates.',
      categories: ['Confidentiality', 'Integrity', 'Availability'],
      items: [
        { text: 'Sniffing plaintext passwords on the network', cat: 0 },
        { text: 'Shoulder surfing a user\'s ATM PIN', cat: 0 },
        { text: 'Changing student grades in the database without permission', cat: 1 },
        { text: 'Altering the amount of a bank transfer in transit', cat: 1 },
        { text: 'DDoS attack that takes the website offline', cat: 2 },
        { text: 'Cutting the network cable to the data center', cat: 2 }
      ],
      explanation: 'Reading or capturing data breaks **confidentiality**, unauthorized changes break **integrity**, and anything that stops authorized users from reaching the service breaks **availability**.' },

    { id: 'm4-003', module: 'm4', topic: 'Security Fundamentals', difficulty: 'easy', type: 'multi',
      prompt: 'Which of the following are the three components of **AAA**? (Select all that apply.)',
      choices: ['Authentication', 'Availability', 'Authorization', 'Accounting', 'Anonymity'],
      answer: [0, 2, 3],
      explanation: 'AAA = **Authentication** (prove identity), **Authorization** (grant permissions) and **Accounting** (log activity). Availability is part of the CIA triad, not AAA.' },

    { id: 'm4-004', module: 'm4', topic: 'Security Fundamentals', difficulty: 'medium', type: 'mcq',
      prompt: 'A buyer later denies having sent an online purchase order. Which mechanism best proves that the buyer really sent it (non-repudiation)?',
      choices: ['A digital signature created with the buyer\'s private key', 'Symmetric encryption with a key shared by buyer and seller', 'An HMAC computed with a key shared by buyer and seller', 'TLS encryption of the connection to the shop'],
      answer: 0,
      explanation: 'Only the buyer holds the private key, so a valid **digital signature** proves origin. With a shared key (symmetric encryption or HMAC) the seller could have produced the same result, so the buyer can still deny it; TLS protects the channel, not proof of origin.' },

    { id: 'm4-005', module: 'm4', topic: 'Security Fundamentals', difficulty: 'easy', type: 'mcq',
      scenario: 'In a small company, the same employee can create new suppliers in the purchasing system and also approve payments to those suppliers. An auditor flags this as a fraud risk.',
      prompt: 'Which principle should be applied to fix this?',
      choices: ['Need-to-know', 'Defense in depth', 'Zero trust', 'Separation of duties'],
      answer: 3,
      explanation: '**Separation of duties** splits a sensitive process so that no single person can complete it alone (one person creates suppliers, another approves payments). Need-to-know limits what data a person can see, not who completes a transaction.' },

    { id: 'm4-006', module: 'm4', topic: 'Security Fundamentals', difficulty: 'easy', type: 'code', lang: 'bash',
      prompt: 'Apply least privilege to an SSH private key: only the owner may read and write it, and nobody else has any access. Choose the command argument and the permission string that `ls -l` will then show.',
      template: `$ chmod {{1}} ~/.ssh/id_ed25519
$ ls -l ~/.ssh/id_ed25519
{{2}} 1 juan juan 411 Dec 10 09:00 /home/juan/.ssh/id_ed25519`,
      blanks: { 1: ['600'], 2: ['-rw-------'] },
      bank: ['600', '644', '777', '-rw-------', '-rw-r--r--', '-rwxrwxrwx'],
      explanation: '`600` = owner read (4) + write (2), group 0, others 0, shown as `-rw-------`. `644` would let everyone read the key, and SSH refuses to use a private key that others can read.' },

    /* ---------- 2. Threats, Attacks & Malware ---------- */
    { id: 'm4-007', module: 'm4', topic: 'Threats, Attacks & Malware', difficulty: 'easy', type: 'match',
      prompt: 'Match each description to the type of malware.',
      categories: ['Virus', 'Worm', 'Trojan horse', 'Ransomware', 'Rootkit', 'Logic bomb'],
      items: [
        { text: 'Attaches to a host file and spreads when that file is run', cat: 0 },
        { text: 'Copies itself across the network without a host file or user action', cat: 1 },
        { text: 'Looks like a free game but secretly installs a backdoor', cat: 2 },
        { text: 'Encrypts the victim\'s files and demands payment for the key', cat: 3 },
        { text: 'Hides deep in the operating system to conceal itself and keep admin access', cat: 4 },
        { text: 'Deletes payroll data on the day a certain programmer is removed from the employee list', cat: 5 }
      ],
      explanation: 'A **virus** needs a host and user action, a **worm** spreads by itself, a **trojan** disguises itself as useful software, **ransomware** extorts by encryption, a **rootkit** hides and keeps privileged access, and a **logic bomb** fires when a condition is met.' },

    { id: 'm4-008', module: 'm4', topic: 'Threats, Attacks & Malware', difficulty: 'medium', type: 'mcq',
      prompt: 'How does a **SYN flood** attack make a server unavailable?',
      choices: ['It captures TCP sequence numbers to take over an existing session', 'It sends many TCP SYN packets, often from spoofed addresses, and never completes the handshake, filling the table of half-open connections', 'It sends oversized ICMP packets that crash the target when they are reassembled', 'It floods a switch with fake MAC addresses so that it broadcasts every frame'],
      answer: 1,
      explanation: 'A SYN flood abuses the TCP three-way handshake: the server answers each SYN with SYN-ACK and waits for an ACK that never comes, so its backlog fills. The other options describe session hijacking, ping of death and MAC flooding.' },

    { id: 'm4-009', module: 'm4', topic: 'Threats, Attacks & Malware', difficulty: 'medium', type: 'multi',
      prompt: 'Which of the following are **social engineering** techniques? (Select all that apply.)',
      choices: ['Pretexting', 'Rainbow table attack', 'Tailgating', 'Vishing', 'SYN flood', 'Smishing'],
      answer: [0, 2, 3, 5],
      explanation: 'Pretexting (invented story), tailgating (following someone through a secure door), vishing (phone) and smishing (SMS) all manipulate people. Rainbow tables and SYN floods are technical attacks on passwords and networks.' },

    { id: 'm4-010', module: 'm4', topic: 'Threats, Attacks & Malware', difficulty: 'hard', type: 'mcq',
      scenario: 'Attackers stole a user database in which every password was stored as an unsalted SHA-256 hash. They cracked most of them within hours using precomputed tables.',
      prompt: 'Which change most directly defeats this precomputed-table (rainbow table) attack on future leaks?',
      choices: ['Switching the hash algorithm from SHA-256 to MD5', 'Encrypting the nightly database backups', 'Adding a unique random salt to each password before hashing', 'Forcing users to change their passwords every 30 days'],
      answer: 2,
      explanation: 'A unique **salt** per password means a precomputed table would have to be rebuilt for every salt, which makes rainbow tables useless. MD5 is weaker, backup encryption does not protect the live database, and password expiry does not stop cracking of the stolen hashes.' },

    { id: 'm4-011', module: 'm4', topic: 'Threats, Attacks & Malware', difficulty: 'easy', type: 'short',
      prompt: 'What is the term for an attack that exploits a software vulnerability that the vendor does not yet know about, so no patch exists?',
      answer: ['zero-day', 'zero day', 'zeroday', '0-day', '0day', 'zero-day attack', 'zero-day exploit', 'zero day attack', 'zero day exploit'],
      explanation: 'A **zero-day** attack uses a flaw the vendor has had "zero days" to fix. Signature-based tools usually miss it, so anomaly detection and defense in depth matter.' },

    /* ---------- 3. Cryptography ---------- */
    { id: 'm4-012', module: 'm4', topic: 'Cryptography', difficulty: 'easy', type: 'mcq',
      prompt: 'Which of these algorithms is an **asymmetric** (public-key) algorithm?',
      choices: ['AES', 'RSA', '3DES', 'RC4'],
      answer: 1,
      explanation: '**RSA** uses a public/private key pair. AES and 3DES are symmetric block ciphers, and RC4 is a symmetric stream cipher.' },

    { id: 'm4-013', module: 'm4', topic: 'Cryptography', difficulty: 'medium', type: 'short',
      prompt: 'A team of **20 users** wants every pair to communicate privately using only **symmetric** encryption, with a different secret key for each pair. How many keys are needed? (number only)',
      answer: ['190'],
      explanation: 'Symmetric keys = n(n-1)/2 = 20 x 19 / 2 = **190**. With asymmetric encryption the same 20 users would need only 2n = 40 keys (one key pair each).' },

    { id: 'm4-014', module: 'm4', topic: 'Cryptography', difficulty: 'medium', type: 'mcq',
      prompt: 'It must be computationally infeasible to find **any two different inputs** that produce the same hash value. What is this hash property called?',
      choices: ['Preimage resistance (one-wayness)', 'Second-preimage resistance', 'Avalanche effect', 'Collision resistance'],
      answer: 3,
      explanation: '**Collision resistance** means no one can find any pair of different inputs with the same hash. Second-preimage resistance is the narrower case of matching a given input; MD5 and SHA-1 are considered broken because collisions were found.' },

    { id: 'm4-015', module: 'm4', topic: 'Cryptography', difficulty: 'medium', type: 'mcq',
      prompt: 'A bitmap image encrypted with AES in **ECB** mode still shows the outline of the original picture. Why?',
      choices: ['ECB encrypts identical plaintext blocks into identical ciphertext blocks', 'AES keys shorter than 256 bits leak image data', 'ECB is a stream mode that reuses the same keystream', 'ECB adds no padding to the last block'],
      answer: 0,
      explanation: 'ECB encrypts each block independently with the same key, so repeated plaintext blocks give repeated ciphertext blocks and patterns survive. CBC fixes this by chaining blocks and starting with a random IV.' },

    { id: 'm4-016', module: 'm4', topic: 'Cryptography', difficulty: 'medium', type: 'multi',
      prompt: 'Which of these are considered **broken or too weak** to use in a new security design? (Select all that apply.)',
      choices: ['MD5', 'SHA-256', 'SHA-1', 'AES-256', 'DES (56-bit key)'],
      answer: [0, 2, 4],
      explanation: 'MD5 and SHA-1 have practical collision attacks, and DES\'s 56-bit key can be brute-forced. SHA-256 and AES-256 remain current, recommended choices.' },

    { id: 'm4-017', module: 'm4', topic: 'Cryptography', difficulty: 'easy', type: 'code', lang: 'python', caseSensitive: true,
      prompt: 'Complete the Python code so that it prints the **SHA-256** digest of a file as a 64-character hexadecimal string (for example, to check a download\'s integrity).',
      template: `import hashlib

with open('report.pdf', 'rb') as f:
    data = f.read()

digest = hashlib.{{1}}(data).{{2}}()
print(digest)   # 64 hex characters`,
      blanks: { 1: ['sha256'], 2: ['hexdigest'] },
      explanation: '`hashlib.sha256(data)` creates the hash object and `.hexdigest()` returns it as hex text (256 bits = 64 hex characters). `.digest()` would return raw bytes instead.' },

    { id: 'm4-018', module: 'm4', topic: 'Cryptography', difficulty: 'hard', type: 'diagram',
      prompt: 'This diagram shows **hybrid encryption** (a digital envelope). Drag the correct label into each numbered blank.',
      diagram: {
        cols: 4, rows: 2,
        nodes: [
          { id: 'm', col: 0, row: 0, shape: 'note', text: 'Plaintext message' },
          { id: 'k', col: 0, row: 1, shape: 'round', text: 'Random session key K' },
          { id: 'e1', col: 1, row: 0, shape: 'rect', slot: 1 },
          { id: 'e2', col: 1, row: 1, shape: 'rect', slot: 2 },
          { id: 'ct', col: 2, row: 0, shape: 'note', text: 'Encrypted message' },
          { id: 'ek', col: 2, row: 1, shape: 'note', text: 'Encrypted session key' },
          { id: 'r', col: 3, row: 0, shape: 'actor', text: 'Receiver' },
          { id: 'pk', col: 3, row: 1, shape: 'note', slot: 3 }
        ],
        edges: [
          { from: 'm', to: 'e1' },
          { from: 'k', to: 'e1', label: 'key K', dashed: true },
          { from: 'k', to: 'e2' },
          { from: 'e1', to: 'ct' },
          { from: 'e2', to: 'ek' },
          { from: 'ct', to: 'r' },
          { from: 'ek', to: 'r' },
          { from: 'pk', to: 'r', label: 'recovers K', dashed: true }
        ]
      },
      bank: ['Symmetric encryption (AES)', 'Asymmetric encryption (receiver\'s public key)', 'Receiver\'s private key', 'Sender\'s private key', 'Hash function (SHA-256)', 'Asymmetric encryption (sender\'s private key)'],
      answer: { 1: 'Symmetric encryption (AES)', 2: 'Asymmetric encryption (receiver\'s public key)', 3: 'Receiver\'s private key' },
      explanation: 'The fast symmetric cipher encrypts the bulk message with session key K; K itself is encrypted with the **receiver\'s public key**, so only the **receiver\'s private key** can recover it. Using the sender\'s private key would let anyone with the sender\'s public key decrypt K.' },

    /* ---------- 4. PKI, Digital Signatures & Certificates ---------- */
    { id: 'm4-019', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'easy', type: 'mcq',
      prompt: 'Alice wants Bob to be able to verify that a contract really came from her. Which key does Alice use to create the digital signature?',
      choices: ['Bob\'s public key', 'Alice\'s public key', 'Alice\'s private key', 'Bob\'s private key'],
      answer: 2,
      explanation: 'A signature is created with the **sender\'s private key** (Alice\'s) and verified with the sender\'s public key. Bob never shares his private key, and anyone could use a public key, so neither proves Alice\'s origin.' },

    { id: 'm4-020', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'medium', type: 'mcq',
      prompt: 'Alice wants to send Bob a file that **only Bob** can read, using public-key encryption. Which key should she encrypt it with?',
      choices: ['Bob\'s public key', 'Alice\'s private key', 'Bob\'s private key', 'Alice\'s public key'],
      answer: 0,
      explanation: 'For confidentiality, encrypt with the **receiver\'s public key**; only the matching private key (Bob\'s) can decrypt. Encrypting with Alice\'s private key would let anyone with her public key read it, which is a signature, not secrecy.' },

    { id: 'm4-021', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'medium', type: 'order',
      prompt: 'Put the steps of **creating and verifying a digital signature** in the correct order.',
      items: [
        'Sender computes a hash (message digest) of the message',
        'Sender encrypts the hash with the sender\'s private key to form the signature',
        'Sender transmits the message together with the signature',
        'Receiver re-hashes the received message and verifies the signature with the sender\'s public key',
        'Receiver compares the two hash values; a match proves integrity and origin'
      ],
      explanation: 'The sender signs the hash with its private key; the receiver recomputes the hash and recovers the signed hash with the sender\'s public key. If they match, the message is unchanged and came from the private-key holder.' },

    { id: 'm4-022', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'easy', type: 'short',
      prompt: 'A CA periodically publishes a signed list of the serial numbers of certificates it has revoked before their expiry date. What is this list called? (abbreviation or full name)',
      answer: ['CRL', 'certificate revocation list'],
      explanation: 'A **CRL** (certificate revocation list) is published periodically by the CA. **OCSP** is the alternative that answers a real-time query about one certificate.' },

    { id: 'm4-023', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'medium', type: 'multi',
      prompt: 'Which of the following are fields found in an **X.509** certificate? (Select all that apply.)',
      choices: ['Subject name', 'Subject\'s private key', 'Issuer name', 'Validity period (not before / not after)', 'Certificate holder\'s password', 'Serial number'],
      answer: [0, 2, 3, 5],
      explanation: 'An X.509 certificate contains the subject, issuer, validity period, serial number, the subject\'s **public** key and the CA\'s signature. A private key or password is never placed in a certificate, because certificates are public.' },

    { id: 'm4-024', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the **PKI** diagram: fill in the component or action for each numbered blank.',
      diagram: {
        cols: 4, rows: 3,
        nodes: [
          { id: 'u', col: 0, row: 1, shape: 'actor', text: 'Certificate applicant' },
          { id: 'ra', col: 1, row: 0, shape: 'rect', slot: 1 },
          { id: 'ca', col: 2, row: 1, shape: 'rect', slot: 2 },
          { id: 'rep', col: 3, row: 1, shape: 'db', slot: 3 },
          { id: 'rp', col: 3, row: 2, shape: 'actor', text: 'Relying party (e.g. browser)' }
        ],
        edges: [
          { from: 'u', to: 'ra', label: 'Request + proof of identity' },
          { from: 'ra', to: 'ca', label: 'Approved request' },
          { from: 'ca', to: 'u', label: 'Signed certificate' },
          { from: 'ca', to: 'rep', label: 'Publish certs and CRL' },
          { from: 'rp', to: 'rep', slot: 4 }
        ]
      },
      bank: ['Registration Authority (RA)', 'Certificate Authority (CA)', 'Repository / directory', 'Revocation status check (CRL / OCSP)', 'Key Distribution Center (KDC)', 'Ticket-Granting Server (TGS)', 'Hash function'],
      answer: { 1: 'Registration Authority (RA)', 2: 'Certificate Authority (CA)', 3: 'Repository / directory', 4: 'Revocation status check (CRL / OCSP)' },
      explanation: 'The **RA** verifies identity and forwards the request; the **CA** signs and issues the certificate and publishes it with the CRL to the **repository**, where relying parties check revocation via CRL or OCSP. KDC and TGS belong to Kerberos, not PKI.' },

    { id: 'm4-025', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'hard', type: 'order',
      prompt: 'Put the main steps of a classic **TLS 1.2 handshake** (high level) in the correct order.',
      items: [
        'Client sends ClientHello (supported versions, cipher suites, random)',
        'Server replies with ServerHello (chosen version and cipher suite)',
        'Server sends its X.509 certificate',
        'Client validates the certificate chain up to a trusted root CA',
        'Client and server complete the key exchange and agree on a shared secret',
        'Both sides send Finished messages and switch to symmetric session keys'
      ],
      explanation: 'Hellos negotiate parameters, the certificate authenticates the server, the key exchange creates a shared secret, and the derived **symmetric** keys then encrypt application data. TLS 1.3 compresses this into one round trip but keeps the same ideas.' },

    /* ---------- 5. Authentication & Access Control ---------- */
    { id: 'm4-026', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'easy', type: 'mcq',
      prompt: 'A user types a username, then enters a password, and the system then lets her open the HR folder. In order, these three steps are:',
      choices: ['Authentication, identification, authorization', 'Identification, authentication, authorization', 'Identification, authorization, authentication', 'Authorization, authentication, identification'],
      answer: 1,
      explanation: 'The username **identifies** (a claim), the password **authenticates** (proof), and permission to open the folder is **authorization**. Authorization always comes after successful authentication.' },

    { id: 'm4-027', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'easy', type: 'match',
      prompt: 'Sort each credential into its authentication factor.',
      categories: ['Something you know', 'Something you have', 'Something you are'],
      items: [
        { text: 'Password', cat: 0 },
        { text: 'ATM PIN', cat: 0 },
        { text: 'Smart card or ID badge', cat: 1 },
        { text: 'One-time code from an authenticator app on your phone', cat: 1 },
        { text: 'Fingerprint', cat: 2 },
        { text: 'Iris scan', cat: 2 }
      ],
      explanation: 'Memorized secrets are **know**, physical devices are **have**, and biometrics are **are**. True MFA combines different categories, so password + PIN is still single-factor.' },

    { id: 'm4-028', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'medium', type: 'short',
      prompt: 'On a biometric system, the point where the false acceptance rate equals the false rejection rate is used to compare devices (lower is better). What is it called? (abbreviation or full name)',
      answer: ['CER', 'crossover error rate', 'EER', 'equal error rate', 'cross-over error rate'],
      explanation: 'The **crossover error rate (CER)**, also called the equal error rate (EER), is where FAR = FRR. A lower CER means a more accurate biometric device.' },

    { id: 'm4-029', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'hard', type: 'mcq',
      prompt: 'Under the **Bell-LaPadula** model, a subject with **Secret** clearance tries the actions below (levels: Top Secret > Secret > Confidential > Unclassified). Which one is permitted?',
      choices: ['Read a Top Secret document', 'Write a report into a Confidential folder', 'Read a Confidential document', 'Write a memo into an Unclassified folder'],
      answer: 2,
      explanation: 'Bell-LaPadula protects confidentiality: **no read up** (cannot read Top Secret) and **no write down** (cannot write to Confidential or Unclassified, which could leak secrets). Reading a lower level (read down) is allowed.' },

    { id: 'm4-030', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'medium', type: 'mcq',
      prompt: 'A web app adds "Sign in with Google" and needs an **ID token** that tells it who the user is. Which protocol provides this authentication layer **on top of OAuth 2.0**?',
      choices: ['RADIUS', 'Kerberos', 'LDAP', 'OpenID Connect'],
      answer: 3,
      explanation: '**OpenID Connect** extends OAuth 2.0 with an ID token (a JWT about the user). OAuth 2.0 alone is for delegated authorization (access tokens), not for proving who the user is.' },

    { id: 'm4-031', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'medium', type: 'match',
      prompt: 'Match each situation to the access control model it illustrates.',
      categories: ['DAC', 'MAC', 'RBAC', 'ABAC'],
      items: [
        { text: 'A file owner uses `chmod` to let her group read a file', cat: 0 },
        { text: 'A user shares his own document with a colleague of his choice', cat: 0 },
        { text: 'The system compares a user\'s clearance with the document\'s classification label', cat: 1 },
        { text: 'All nurses get the permissions of the Nurse role in the hospital system', cat: 2 },
        { text: 'A new teller automatically gets access when assigned the Teller job role', cat: 2 },
        { text: 'Access allowed only if department = Finance, time is office hours and the device is company-managed', cat: 3 }
      ],
      explanation: '**DAC**: the owner decides. **MAC**: the system enforces labels and clearances. **RBAC**: rights follow job roles. **ABAC**: a policy evaluates attributes of the user, resource and environment.' },

    { id: 'm4-032', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'medium', type: 'code', lang: 'python',
      prompt: 'Complete the code that stores a password as a salted bcrypt hash and later checks a login attempt.',
      template: `import bcrypt

# registration
pw = password.encode('utf-8')
hashed = bcrypt.{{1}}(pw, bcrypt.{{2}}())
save_to_db(username, hashed)

# login
if bcrypt.{{3}}(attempt.encode('utf-8'), hashed):
    print('Login OK')`,
      blanks: { 1: ['hashpw'], 2: ['gensalt'], 3: ['checkpw'] },
      bank: ['hashpw', 'gensalt', 'checkpw', 'md5', 'encrypt', 'compare'],
      explanation: '`bcrypt.gensalt()` makes a random salt (with a cost factor), `bcrypt.hashpw()` produces a slow salted hash that embeds the salt, and `bcrypt.checkpw()` re-hashes the attempt with the stored salt and compares. MD5 is fast and broken, and passwords should be hashed, not encrypted.' },

    { id: 'm4-033', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'hard', type: 'diagram',
      prompt: 'Complete the **Kerberos** diagram. Slots 1-2 are the two parts of the Key Distribution Center (KDC); slots 3-4 are what the client receives on each arrow.',
      diagram: {
        cols: 4, rows: 3,
        nodes: [
          { id: 'c', col: 0, row: 1, shape: 'actor', text: 'Client (user)' },
          { id: 'as', col: 2, row: 0, shape: 'rect', slot: 1 },
          { id: 'tgs', col: 2, row: 2, shape: 'rect', slot: 2 },
          { id: 'svc', col: 3, row: 1, shape: 'rect', text: 'File server (service)' }
        ],
        edges: [
          { from: 'as', to: 'c', slot: 3 },
          { from: 'tgs', to: 'c', slot: 4 },
          { from: 'c', to: 'svc', label: 'Service ticket + authenticator' },
          { from: 'as', to: 'tgs', arrow: 'none', dashed: true }
        ]
      },
      bank: ['Authentication Server (AS)', 'Ticket-Granting Server (TGS)', 'Ticket-Granting Ticket (TGT)', 'Service ticket', 'Certificate Authority (CA)', 'Session cookie', 'Certificate revocation list'],
      answer: { 1: 'Authentication Server (AS)', 2: 'Ticket-Granting Server (TGS)', 3: 'Ticket-Granting Ticket (TGT)', 4: 'Service ticket' },
      explanation: 'The client first authenticates to the **AS**, which issues a **TGT**. The client presents the TGT to the **TGS** to get a **service ticket**, which it then presents to the file server. CA and CRL belong to PKI, not Kerberos.' },

    /* ---------- 6. Network Security ---------- */
    { id: 'm4-034', module: 'm4', topic: 'Network Security', difficulty: 'easy', type: 'mcq',
      prompt: 'Which device sits **inline** in the traffic path and can automatically drop malicious packets instead of only raising an alert?',
      choices: ['Network IDS', 'Honeypot', 'SIEM', 'Network IPS'],
      answer: 3,
      explanation: 'An **IPS** is inline and can block. An IDS watches a copy of traffic and only alerts; a SIEM correlates logs; a honeypot is a decoy.' },

    { id: 'm4-035', module: 'm4', topic: 'Network Security', difficulty: 'hard', type: 'mcq',
      code: { lang: 'text', text: 'Rule 1: ALLOW tcp  from any          to 10.0.0.5 port 80\nRule 2: DENY  tcp  from 203.0.113.9  to any\nRule 3: ALLOW tcp  from any          to 10.0.0.5 port 443\nRule 4: DENY  all  from any          to any        (implicit deny)' },
      prompt: 'The firewall evaluates rules top-down and the first match wins. What happens to a packet from **203.0.113.9** to **10.0.0.5 port 80**?',
      choices: ['Allowed by Rule 1, because it is the first rule that matches', 'Denied by Rule 2, because deny rules always take priority', 'Denied by Rule 4, because the implicit deny is checked first', 'Allowed only after all four rules are combined'],
      answer: 0,
      explanation: 'With first-match processing the packet matches **Rule 1** and is allowed; Rule 2 is never reached. To block that host, the specific deny rule must be placed **above** the general allow rule.' },

    { id: 'm4-036', module: 'm4', topic: 'Network Security', difficulty: 'hard', type: 'mcq',
      prompt: 'Two branch offices need an IPsec VPN between their gateways that **encrypts the entire original IP packet, including the original IP header**. Which combination fits?',
      choices: ['AH in transport mode', 'ESP in transport mode', 'ESP in tunnel mode', 'AH in tunnel mode'],
      answer: 2,
      explanation: '**ESP** provides encryption (AH never encrypts), and **tunnel mode** wraps the whole original packet in a new IP header, which suits gateway-to-gateway VPNs. Transport mode protects only the payload and leaves the original header visible.' },

    { id: 'm4-037', module: 'm4', topic: 'Network Security', difficulty: 'easy', type: 'short',
      prompt: 'What is the name of a decoy system deliberately exposed to lure attackers so that their activity can be detected and studied?',
      answer: ['honeypot', 'honey pot', 'honeynet', 'honey net'],
      explanation: 'A **honeypot** has no legitimate users, so any interaction with it is suspicious. A network of honeypots is a honeynet.' },

    { id: 'm4-038', module: 'm4', topic: 'Network Security', difficulty: 'medium', type: 'code', lang: 'bash',
      prompt: 'Configure the `ufw` host firewall on a remote web server: block all incoming traffic by default (implicit deny), keep SSH open for administration, and allow only HTTPS for visitors.',
      template: `sudo ufw default {{1}} incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow {{2}}/tcp
sudo ufw enable`,
      blanks: { 1: ['deny'], 2: ['443'] },
      explanation: '`ufw default deny incoming` sets the implicit-deny policy, and `ufw allow 443/tcp` opens only HTTPS. Allowing OpenSSH before `ufw enable` keeps the admin from locking themselves out of a remote server.' },

    { id: 'm4-039', module: 'm4', topic: 'Network Security', difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the **DMZ** (screened subnet) architecture by filling the numbered blanks.',
      diagram: {
        cols: 5, rows: 2,
        nodes: [
          { id: 'net', col: 0, row: 0, shape: 'cloud', text: 'Internet' },
          { id: 'fw1', col: 1, row: 0, shape: 'diamond', slot: 1 },
          { id: 'web', col: 2, row: 0, shape: 'rect', slot: 2 },
          { id: 'fw2', col: 3, row: 0, shape: 'diamond', slot: 3 },
          { id: 'lan', col: 4, row: 0, shape: 'rect', text: 'Employee PCs (LAN)' },
          { id: 'db', col: 4, row: 1, shape: 'db', text: 'Customer database' },
          { id: 'zone', col: 2, row: 1, shape: 'note', slot: 4 }
        ],
        edges: [
          { from: 'net', to: 'fw1' },
          { from: 'fw1', to: 'web', label: 'HTTPS 443 only' },
          { from: 'web', to: 'fw2', label: 'DB queries only' },
          { from: 'fw2', to: 'lan', label: 'outbound only' },
          { from: 'fw2', to: 'db' },
          { from: 'web', to: 'zone', arrow: 'none', dashed: true }
        ]
      },
      bank: ['External firewall', 'Public web server', 'Internal firewall', 'DMZ (screened subnet)', 'Domain controller', 'Internal LAN', 'Wireless access point'],
      answer: { 1: 'External firewall', 2: 'Public web server', 3: 'Internal firewall', 4: 'DMZ (screened subnet)' },
      explanation: 'Public servers sit in the **DMZ** between an **external** firewall (Internet side) and an **internal** firewall (LAN side). The Internet can reach only the web server on 443, and only narrow traffic passes on to internal systems.' },

    /* ---------- 7. Web & Application Security ---------- */
    { id: 'm4-040', module: 'm4', topic: 'Web & Application Security', difficulty: 'easy', type: 'code', lang: 'java',
      prompt: 'Rewrite the login lookup as a **parameterized query** so that input like `\' OR \'1\'=\'1` cannot change the SQL.',
      template: `String sql = "SELECT * FROM users WHERE username = {{1}} AND active = 1";
PreparedStatement ps = conn.{{2}}(sql);
ps.{{3}}(1, username);
ResultSet rs = ps.executeQuery();`,
      blanks: { 1: ['?'], 2: ['prepareStatement'], 3: ['setString'] },
      bank: ['?', '\'" + username + "\'', 'prepareStatement', 'createStatement', 'setString', 'setQuery'],
      explanation: 'The `?` placeholder keeps the SQL text fixed; `prepareStatement` compiles it and `setString(1, username)` binds the input as data only. Concatenating `username` into the string or using `createStatement` re-opens SQL injection.' },

    { id: 'm4-041', module: 'm4', topic: 'Web & Application Security', difficulty: 'medium', type: 'code', lang: 'python',
      prompt: 'Make this sqlite3 query safe from SQL injection by using a placeholder and passing the value separately (type the missing code).',
      template: `import sqlite3
conn = sqlite3.connect('shop.db')
cur = conn.cursor()
category = input('Category: ')
cur.execute("SELECT name, price FROM products WHERE category = {{1}}", {{2}})
rows = cur.fetchall()`,
      blanks: { 1: ['?'], 2: ['(category,)', '(category, )', '[category]'] },
      explanation: 'sqlite3 uses `?` placeholders, and the parameters must be a sequence such as the one-element tuple `(category,)`. Without the comma `(category)` is just a string, not a tuple.' },

    { id: 'm4-042', module: 'm4', topic: 'Web & Application Security', difficulty: 'hard', type: 'match',
      prompt: 'Match each finding to its **OWASP Top 10 (2021)** category.',
      categories: ['A01 Broken Access Control', 'A02 Cryptographic Failures', 'A03 Injection', 'A05 Security Misconfiguration', 'A07 Identification and Authentication Failures'],
      items: [
        { text: 'Changing `?account=1001` to `?account=1002` in the URL shows another customer\'s account', cat: 0 },
        { text: 'A regular user can open the admin pages just by typing their URL', cat: 0 },
        { text: 'Card numbers are sent over plain HTTP and passwords are stored as unsalted MD5', cat: 1 },
        { text: 'Search box input is concatenated directly into an SQL statement', cat: 2 },
        { text: 'A comment field stores a script that runs in other visitors\' browsers', cat: 2 },
        { text: 'Directory listing is enabled and full stack traces are shown to users', cat: 3 },
        { text: 'The login form allows unlimited guesses, enabling credential stuffing', cat: 4 }
      ],
      explanation: 'IDOR and forced browsing are **broken access control**; weak or missing encryption is **cryptographic failures**; SQL injection and (since 2021) XSS fall under **injection**; directory listing and verbose errors are **misconfiguration**; no brute-force protection is an **authentication failure**.' },

    { id: 'm4-043', module: 'm4', topic: 'Web & Application Security', difficulty: 'medium', type: 'multi',
      prompt: 'Which measures help prevent **cross-site scripting (XSS)**? (Select all that apply.)',
      choices: ['Context-aware output encoding of user data', 'A Content-Security-Policy header', 'Hashing form fields with MD5', 'Allow-list validation of input', 'Changing the form method from GET to POST'],
      answer: [0, 1, 3],
      explanation: 'Output encoding stops the browser from treating data as code, CSP restricts where scripts can run from, and allow-list validation rejects unexpected input. MD5 hashing is irrelevant, and POST does not stop stored or reflected scripts.' },

    { id: 'm4-044', module: 'm4', topic: 'Web & Application Security', difficulty: 'medium', type: 'code', lang: 'http',
      prompt: 'Complete the session cookie so that blank 1 stops JavaScript from reading it, blank 2 makes the browser send it only over HTTPS, and blank 3 means it is **never** sent on cross-site requests.',
      template: 'Set-Cookie: sessionId=a3f9c2e1; {{1}}; {{2}}; SameSite={{3}}; Path=/',
      blanks: { 1: ['HttpOnly'], 2: ['Secure'], 3: ['Strict'] },
      bank: ['HttpOnly', 'Secure', 'Strict', 'Lax', 'None', 'Expires=0'],
      explanation: '`HttpOnly` blocks `document.cookie` access (limits XSS cookie theft), `Secure` restricts the cookie to HTTPS, and `SameSite=Strict` never sends it cross-site (CSRF defense). `Lax` still sends it on top-level navigations, and `None` sends it everywhere.' },

    { id: 'm4-045', module: 'm4', topic: 'Web & Application Security', difficulty: 'hard', type: 'code', lang: 'http',
      prompt: 'Complete the response header so that, by default, **every type of resource** may load only from the site\'s own origin, and plugin content (object/embed) is blocked entirely.',
      template: 'Content-Security-Policy: {{1}} \'self\'; object-src {{2}}',
      blanks: { 1: ['default-src'], 2: ['\'none\''] },
      bank: ['default-src', 'script-src', 'img-src', '\'none\'', '\'unsafe-inline\'', '*'],
      explanation: '`default-src \'self\'` is the fallback for the fetch directives (scripts, styles, images, fonts, frames...) not given their own directive, and `object-src \'none\'` blocks plugins. `script-src` would only cover scripts, and `\'unsafe-inline\'` would weaken XSS protection.' },

    { id: 'm4-046', module: 'm4', topic: 'Web & Application Security', difficulty: 'medium', type: 'mcq',
      prompt: 'A logged-in user visits a malicious site that silently submits a hidden form to the user\'s bank, and the browser attaches the bank session cookie automatically. Which defense directly stops this attack?',
      choices: ['Hashing passwords with bcrypt', 'A secret anti-CSRF token checked on every state-changing request', 'Output-encoding user comments', 'Running the database account with least privilege'],
      answer: 1,
      explanation: 'This is **CSRF**. The attacker\'s page cannot read the secret per-session token, so the forged request fails the check (SameSite cookies help too). Output encoding fixes XSS, and bcrypt and DB privileges do not address forged requests.' },

    { id: 'm4-047', module: 'm4', topic: 'Web & Application Security', difficulty: 'easy', type: 'mcq',
      prompt: 'Which statement correctly compares **SAST** and **DAST**?',
      choices: ['SAST attacks the running application from outside; DAST reads the source code', 'Both can only be performed on the production system', 'DAST can run earlier in the SDLC than SAST because it needs no running build', 'SAST analyzes source code without running it; DAST tests the running application from outside'],
      answer: 3,
      explanation: '**SAST** is static, white-box analysis of code and can run as soon as code exists. **DAST** is dynamic, black-box testing of a running application, so it comes later.' },

    { id: 'm4-048', module: 'm4', topic: 'Web & Application Security', difficulty: 'hard', type: 'essay',
      scenario: 'A startup\'s login page builds its SQL query by concatenating the username and password, stores passwords as MD5 hashes, runs over plain HTTP, allows unlimited login attempts, and uses a session cookie with no flags.',
      prompt: 'Recommend security controls for this login page and explain what each one prevents.',
      keywords: [
        ['parameteriz', 'prepared statement', 'preparedstatement', 'placeholder', 'bind'],
        ['bcrypt', 'argon', 'scrypt', 'pbkdf2', 'salt'],
        ['https', 'tls'],
        ['lockout', 'lock out', 'rate limit', 'rate-limit', 'captcha', 'mfa', 'multi-factor', 'two-factor', '2fa'],
        ['httponly', 'http only', 'secure flag', 'secure attribute', 'samesite', 'same site', 'cookie flag']
      ],
      model: 'Use parameterized queries (prepared statements) so input can never change the SQL, preventing SQL injection. Replace MD5 with a slow, salted password hash such as bcrypt or Argon2 so stolen hashes resist rainbow tables and cracking. Serve the site only over HTTPS/TLS (with HSTS) so credentials and session cookies cannot be sniffed or changed in transit. Add account lockout or rate limiting, CAPTCHA and MFA to stop brute-force and credential-stuffing attacks. Set the session cookie with HttpOnly, Secure and SameSite, and regenerate the session ID after login, to limit XSS cookie theft, sniffing and CSRF. Also use generic error messages and log failed logins for monitoring.',
      explanation: 'A strong answer maps each weakness to its control: injection -> parameterized queries; weak hashing -> bcrypt/Argon2 with salt; plain HTTP -> TLS; unlimited attempts -> lockout/rate limit/MFA; unprotected cookie -> HttpOnly, Secure, SameSite.' },

    /* ---------- 8. Security Management & Risk ---------- */
    { id: 'm4-049', module: 'm4', topic: 'Security Management & Risk', difficulty: 'easy', type: 'mcq',
      prompt: 'A company buys cyber-insurance to cover losses from a possible data breach. Which risk treatment is this?',
      choices: ['Risk avoidance', 'Risk acceptance', 'Risk mitigation', 'Risk transfer'],
      answer: 3,
      explanation: 'Insurance shifts the financial impact to a third party, which is **risk transfer** (sharing). Mitigation would add controls that lower likelihood or impact; avoidance would stop the activity altogether.' },

    { id: 'm4-050', module: 'm4', topic: 'Security Management & Risk', difficulty: 'medium', type: 'short',
      prompt: 'A file server at a Seoul logistics company is worth **KRW 500,000,000**. A flood would destroy **40%** of its value (exposure factor), and such a flood is expected **once every 4 years**. What is the **ALE** in won? (number only)',
      answer: ['50000000', '50,000,000', '50000000.00', '50,000,000.00', 'KRW 50,000,000', 'KRW50,000,000', 'KRW 50000000', 'KRW50000000', '₩50,000,000', '₩50000000', '₩ 50,000,000', '50,000,000 won', '50000000 won', '50 million', '50 million won', 'KRW 50 million'],
      explanation: 'SLE = AV x EF = 500,000,000 x 0.40 = 200,000,000. ARO = 1/4 = 0.25. ALE = SLE x ARO = 200,000,000 x 0.25 = **50,000,000**. 200,000,000 is only the SLE: it forgets to multiply by the ARO.' },

    { id: 'm4-051', module: 'm4', topic: 'Security Management & Risk', difficulty: 'hard', type: 'mcq',
      scenario: 'An asset is worth PHP 2,000,000 and an attack would cause a 30% loss (EF). Today the attack is expected once every 2 years (ARO 0.5). A proposed control would cut the ARO to 0.1 and costs PHP 100,000 per year.',
      prompt: 'What is the annual value of the control, and is it justified?',
      choices: ['PHP 240,000 per year; justified', 'PHP 140,000 per year; justified', 'PHP 200,000 per year; justified', 'Minus PHP 40,000 per year; not justified'],
      answer: 1,
      explanation: 'SLE = 2,000,000 x 0.30 = 600,000. ALE before = 600,000 x 0.5 = 300,000; ALE after = 600,000 x 0.1 = 60,000. Value = 300,000 - 60,000 - 100,000 = **140,000** > 0, so the control is justified. PHP 240,000 forgets to subtract the control cost.' },

    { id: 'm4-052', module: 'm4', topic: 'Security Management & Risk', difficulty: 'medium', type: 'order',
      prompt: 'Put the steps of the **risk management process** in the correct order.',
      items: [
        'Identify and value information assets',
        'Identify threats and vulnerabilities',
        'Analyze and evaluate the risk level (likelihood and impact)',
        'Select a risk treatment (avoid, transfer, mitigate or accept)',
        'Implement the controls and monitor residual risk'
      ],
      explanation: 'You cannot assess risk until you know what assets you have and what threatens them; treatment is chosen after the risk is measured, and monitoring closes the loop because risks change.' },

    { id: 'm4-053', module: 'm4', topic: 'Security Management & Risk', difficulty: 'easy', type: 'match',
      prompt: 'Classify each control by its function.',
      categories: ['Preventive', 'Detective', 'Corrective'],
      items: [
        { text: 'Badge reader on the server room door', cat: 0 },
        { text: 'Firewall rule blocking inbound Telnet', cat: 0 },
        { text: 'IDS alert when a port scan is seen', cat: 1 },
        { text: 'Weekly review of failed-login logs', cat: 1 },
        { text: 'Restoring files from backup after ransomware', cat: 2 },
        { text: 'Re-imaging a compromised server from a clean build', cat: 2 }
      ],
      explanation: '**Preventive** controls stop an incident from happening, **detective** controls discover it while or after it happens, and **corrective** controls repair the damage afterward.' },

    { id: 'm4-054', module: 'm4', topic: 'Security Management & Risk', difficulty: 'medium', type: 'mcq',
      prompt: 'In the ISO/IEC 27001 **PDCA** cycle, internal audits and management reviews that measure whether the ISMS is working belong to which phase?',
      choices: ['Plan', 'Do', 'Check', 'Act'],
      answer: 2,
      explanation: '**Check** monitors, measures, audits and reviews the ISMS. Plan sets scope, policy and risk treatment; Do implements controls; Act takes corrective action based on what Check found.' },

    { id: 'm4-055', module: 'm4', topic: 'Security Management & Risk', difficulty: 'medium', type: 'mcq',
      prompt: 'Which activity identifies the critical business functions and how long each can be unavailable (MTD, RTO) before serious harm, and provides the input for the BCP and DRP?',
      choices: ['Business impact analysis (BIA)', 'Penetration test', 'Vulnerability scan', 'Security awareness training'],
      answer: 0,
      explanation: 'The **BIA** measures the impact of losing each function and sets recovery targets such as MTD, RTO and RPO. The BCP and DRP are then designed to meet those targets.' },

    /* ---------- 9. Incident Response & Digital Forensics ---------- */
    { id: 'm4-056', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'easy', type: 'order',
      prompt: 'Put the phases of the classic **NIST incident response lifecycle** (SP 800-61 Rev. 2) in order.',
      items: [
        'Preparation',
        'Detection and Analysis',
        'Containment, Eradication and Recovery',
        'Post-Incident Activity'
      ],
      explanation: 'Prepare before incidents happen, detect and analyze them, contain, eradicate and recover, then hold a lessons-learned review that feeds back into preparation.' },

    { id: 'm4-057', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'medium', type: 'order',
      prompt: 'Following the **order of volatility**, put these evidence sources in the order they should be collected (first to last).',
      items: [
        'CPU registers and cache',
        'RAM (running processes, network connections)',
        'Temporary files and swap space',
        'Hard disk or SSD contents',
        'Archived backup media'
      ],
      explanation: 'Collect what disappears fastest first: registers and cache change in nanoseconds, RAM is lost at power-off, temporary files are overwritten soon, disks persist, and archived backups are the most stable.' },

    { id: 'm4-058', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'easy', type: 'short',
      prompt: 'What is the documented record of who collected, handled, transferred and stored a piece of evidence, and when, that keeps it admissible in court?',
      answer: ['chain of custody', 'chain-of-custody'],
      explanation: 'The **chain of custody** shows that evidence was controlled at every moment. Any undocumented gap lets the other side argue it was tampered with.' },

    { id: 'm4-059', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'medium', type: 'multi',
      prompt: 'Which actions help preserve the **integrity of evidence** when acquiring a suspect\'s hard drive? (Select all that apply.)',
      choices: ['Attach the original drive through a hardware write blocker', 'Compute SHA-256 hashes of the original and the image and compare them', 'Analyze the forensic image instead of the original drive', 'Open files on the original drive to look for malware quickly', 'Boot the suspect PC normally to see what is on it'],
      answer: [0, 1, 2],
      explanation: 'A write blocker prevents changes, matching hashes prove the image is identical, and working on the copy protects the original. Opening files or booting the original changes timestamps and data, damaging the evidence.' },

    { id: 'm4-060', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'easy', type: 'mcq',
      prompt: 'During a malware outbreak, the team disconnects infected PCs from the network to stop the spread. Which NIST incident response phase is this?',
      choices: ['Preparation', 'Detection and Analysis', 'Containment, Eradication and Recovery', 'Post-Incident Activity'],
      answer: 2,
      explanation: 'Isolating hosts is **containment**, part of the Containment, Eradication and Recovery phase. Detection and Analysis is about confirming and scoping the incident, not stopping it.' },

    { id: 'm4-061', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'medium', type: 'mcq',
      prompt: 'A first responder finds a compromised server that is still running, and the malware may exist only in memory. Which action best preserves this volatile evidence?',
      choices: ['Pull the power plug immediately', 'Run an antivirus scan to remove the malware', 'Reboot the server into safe mode', 'Capture a RAM image with a trusted tool before shutting down'],
      answer: 3,
      explanation: 'RAM is near the top of the order of volatility; capturing it first keeps memory-only malware, keys and connections. Pulling the plug, rebooting or cleaning first would destroy or change that evidence.' },

    { id: 'm4-062', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'hard', type: 'essay',
      scenario: 'On Monday morning, 15 PCs and the file server of a school registrar\'s office show ransom notes, and student files are encrypted. Nightly backups are copied to an offline drive. The attackers demand payment in cryptocurrency.',
      prompt: 'Describe how the incident response team should handle this ransomware incident from start to finish, following the NIST lifecycle. Give concrete actions.',
      keywords: [
        ['isolat', 'disconnect', 'contain', 'unplug'],
        ['restor', 'recover data', 'recover the files', 'recover files', 'clean copies'],
        ['patch', 'vulnerab', 'eradicat', 'reimag', 're-imag', 'rebuild', 'wipe'],
        ['lesson', 'post-incident', 'post incident', 'root cause', 'report'],
        ['evidence', 'forensic', 'logs', 'log file', 'audit log', 'memory', 'image', 'chain of custody']
      ],
      model: 'Detection and analysis: confirm the ransomware, identify the variant and scope (which hosts and accounts), start an incident log and notify management and the CSIRT. Preserve evidence: capture memory and logs from affected systems, take forensic images and keep a chain of custody. Containment: immediately isolate infected PCs and the file server from the network, disable compromised accounts and block the attacker\'s IPs and domains so the encryption cannot spread. Eradication: find the entry point (e.g. phishing email or unpatched service), remove the malware, wipe or re-image infected machines, patch the vulnerability and reset passwords. Recovery: restore student files from the clean offline backups, verify their integrity, return systems to service gradually and monitor closely; do not rely on paying the ransom. Post-incident activity: hold a lessons-learned meeting, write a report with the root cause, update the IR plan, backups and awareness training, and report to the NPC if personal data was compromised.',
      explanation: 'Good answers walk through every phase: detect and analyze, preserve evidence, isolate (containment), remove and patch (eradication), restore from offline backup (recovery), and review lessons learned.' },

    /* ---------- 10. Privacy, Law & Ethics ---------- */
    { id: 'm4-063', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'easy', type: 'mcq',
      prompt: 'Which Philippine government agency administers and enforces the **Data Privacy Act of 2012 (RA 10173)**?',
      choices: ['Department of Information and Communications Technology (DICT)', 'National Privacy Commission (NPC)', 'NBI Cybercrime Division', 'Securities and Exchange Commission (SEC)'],
      answer: 1,
      explanation: 'RA 10173 created the **National Privacy Commission** to administer and implement the law, handle complaints and issue rules. The NBI and DICT deal with cybercrime and ICT policy, not privacy enforcement under RA 10173.' },

    { id: 'm4-064', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'medium', type: 'multi',
      prompt: 'Under RA 10173, which of these are **sensitive personal information**? (Select all that apply.)',
      choices: ['Health records', 'Home address', 'Religious affiliation', 'Government-issued SSS number', 'Personal mobile number', 'Marital status'],
      answer: [0, 2, 3, 5],
      explanation: 'The Act lists health, religious affiliation, government-issued identifiers such as SSS numbers, and marital status (along with age, education, race and others) as **sensitive** personal information. Home address and mobile number are ordinary personal information.' },

    { id: 'm4-065', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'easy', type: 'short',
      prompt: 'Under RA 10173, what is the individual whose personal information is being processed called? (two words)',
      answer: ['data subject', 'the data subject'],
      explanation: 'The **data subject** is the person the data is about. The organization deciding how it is processed is the personal information controller (PIC).' },

    { id: 'm4-066', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'medium', type: 'mcq',
      prompt: 'An online shop asks for a customer\'s religion and blood type just to deliver a phone case. Which data privacy principle of RA 10173 does this mainly violate?',
      choices: ['Proportionality', 'Transparency', 'Accountability of the processor', 'Data portability'],
      answer: 0,
      explanation: '**Proportionality** requires data to be adequate, relevant, suitable, necessary and not excessive for the declared purpose; religion and blood type are not needed for delivery. Transparency is about telling the data subject what is done with the data; portability is a right, not a principle.' },

    { id: 'm4-067', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'easy', type: 'mcq',
      prompt: 'Which Philippine law defines offenses such as **illegal access**, **data interference** and **cyber libel**?',
      choices: ['RA 10173 (Data Privacy Act of 2012)', 'RA 10175 (Cybercrime Prevention Act of 2012)', 'RA 8293 (Intellectual Property Code)', 'RA 9995 (Anti-Photo and Video Voyeurism Act)'],
      answer: 1,
      explanation: '**RA 10175** lists offenses against the confidentiality, integrity and availability of computer data and systems (illegal access, data interference and others) plus content-related offenses such as cyber libel. RA 10173 governs the processing of personal data.' },

    { id: 'm4-068', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'medium', type: 'mcq',
      prompt: 'A Seoul online shopping mall with no office in Europe sells products to customers living in Germany and tracks their behavior on its website. Which statement about the EU **GDPR** is correct?',
      choices: ['GDPR can apply, because it covers organizations outside the EU that offer goods or services to, or monitor, people in the EU', 'GDPR cannot apply, because it covers only companies with an EU headquarters', 'GDPR applies only to sensitive data such as health records', 'GDPR applies, but breaches only need to be reported within 30 days'],
      answer: 0,
      explanation: 'GDPR has **extraterritorial scope**: it applies to non-EU organizations that target or monitor people in the EU. It covers all personal data, and breaches must be reported to the supervisory authority within 72 hours where feasible.' },

    { id: 'm4-069', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'hard', type: 'essay',
      scenario: 'A private college discovers that a misconfigured cloud storage folder exposed scanned enrollment forms of 3,000 students (names, home addresses, birth dates and medical certificates) to anyone with the link for two weeks.',
      prompt: 'Analyze this incident under RA 10173 (Data Privacy Act of 2012). What kinds of data were exposed, what must the college do now, and what should it change to prevent a repeat?',
      keywords: [
        ['sensitive', 'health'],
        ['npc', 'national privacy commission', 'privacy commission'],
        ['72', 'seventy two', 'three days', '3 days'],
        ['notif', 'inform the', 'informing', 'tell the', 'alert the'],
        ['access control', 'restrict', 'least privilege', 'configuration review', 'encrypt', 'permission']
      ],
      model: 'The forms contain personal information (names, addresses) and sensitive personal information (medical certificates are health data, and birth dates reveal age), so this is a personal data breach involving sensitive data that may cause real risk of serious harm. The college, as personal information controller, should immediately contain the breach by making the folder private and revoking the link, check access logs to see who downloaded the files, and have its Data Protection Officer lead the response. It must notify the National Privacy Commission and the affected students within 72 hours of knowledge, describing the breach, the data involved, the measures taken and how students can protect themselves. To prevent a repeat, it should apply least-privilege access controls and default-private sharing settings, encrypt stored documents, review cloud configurations regularly, collect only data that is necessary (proportionality), train staff on data privacy, and update its breach response plan.',
      explanation: 'Strong answers identify sensitive personal information (health data), contain the exposure, notify the NPC and data subjects within 72 hours, involve the DPO, and fix the root cause with access controls, encryption and training.' },

    /* ---------- Added set: situational and applied questions (m4-070 to m4-084) ---------- */
    { id: 'm4-070', module: 'm4', topic: 'Security Fundamentals', difficulty: 'medium', type: 'mcq',
      scenario: 'Staff of a municipal government work from home through a VPN. An attacker phished one clerk\'s VPN password. Once connected, the attacker could reach the payroll server, the file shares and the CCTV recorder, because the network treats every device on the internal network as trusted.',
      prompt: 'Which security approach most directly removes the weakness that let the attacker move freely after getting in?',
      choices: ['A stronger perimeter firewall at the Internet edge', 'Zero trust: verify the user, device and context on every request and segment internal systems', 'Security through obscurity: give the servers hard-to-guess names', 'Separation of duties between the payroll and IT staff'],
      answer: 1,
      explanation: 'The weakness is **implicit trust based on network location**. **Zero trust** never trusts a request just because it comes from inside; each access to payroll, files or CCTV is checked separately and internal segments limit lateral movement. A stronger edge firewall does not help, because the attacker came in through the legitimate VPN; hidden server names and separation of duties do not stop an authenticated intruder from moving around.' },

    /* Threats */
    { id: 'm4-071', module: 'm4', topic: 'Threats, Attacks & Malware', difficulty: 'hard', type: 'mcq',
      scenario: 'Ji-woo, who lives in Daegu, receives an SMS that shows her mobile banking app\'s name as the sender: "Your account will be locked today. Verify now: mobilebank-kr-verify.com". She opens the link, enters her user ID and PIN, then types the 6-digit OTP that arrives by SMS a few seconds later. Two minutes after that, her whole balance is transferred to an unknown account.',
      prompt: 'Her account was protected by SMS one-time passwords (OTP). Why did the OTP not stop this attack?',
      choices: ['The fake site passed her PIN and OTP to the real bank in real time, while the OTP was still valid', 'The attacker performed a SIM swap, so the OTP was delivered to the attacker\'s phone instead of hers', 'The attacker brute-forced all one million possible 6-digit codes before the OTP expired', 'An OTP protects only stored data, not the login process'],
      answer: 0,
      explanation: 'This is **smishing** with a real-time phishing relay (adversary-in-the-middle): whatever the victim types on the fake site, including a fresh OTP, is replayed to the real service within its validity window, so codes that the user types can be phished. SIM swap does not fit, because Ji-woo received the OTP herself; brute force was unnecessary, and a million guesses within the OTP\'s short life would normally be stopped by attempt limits. Phishing-resistant MFA (FIDO2 security keys or passkeys bound to the real domain) and checking the domain before logging in defeat this attack.' },

    /* Cryptography */
    { id: 'm4-072', module: 'm4', topic: 'Cryptography', difficulty: 'medium', type: 'code', lang: 'python', caseSensitive: true,
      scenario: 'An online seller\'s shop app stores customer passwords as plain MD5 hashes. After reading about a leak at another shop, the developer replaces MD5 with a slow, salted key-derivation function from Python\'s standard library. The salt is stored next to the derived key in the database.',
      prompt: 'Complete the code: blank 1 creates a new random salt for each customer, blank 2 derives a slow salted hash, and blank 3 compares the stored and computed values in constant time.',
      template: `import hashlib, hmac, os

ITERATIONS = 600_000   # slow on purpose

def register(password):
    salt = os.{{1}}(16)            # 16 random bytes, new for every customer
    return salt, derive(password, salt)

def derive(password, salt):
    return hashlib.{{2}}('sha256', password.encode(), salt, ITERATIONS)

def login_ok(password, salt, stored):
    return hmac.{{3}}(derive(password, salt), stored)`,
      blanks: { 1: ['urandom'], 2: ['pbkdf2_hmac'], 3: ['compare_digest'] },
      bank: ['urandom', 'pbkdf2_hmac', 'compare_digest', 'md5', 'sha1', 'digest'],
      explanation: '`os.urandom(16)` gives cryptographically secure random bytes, so equal passwords get different hashes and precomputed tables are useless. `hashlib.pbkdf2_hmac(\'sha256\', ..., 600_000)` repeats HMAC-SHA256 hundreds of thousands of times, which makes each guess slow for a cracker (600,000 is the current OWASP guidance for PBKDF2-HMAC-SHA256). `hmac.compare_digest` takes the same time however many bytes match, so it leaks nothing through timing. MD5 and SHA-1 are fast single hashes, exactly what a password cracker wants.' },

    { id: 'm4-073', module: 'm4', topic: 'Cryptography', difficulty: 'hard', type: 'essay',
      prompt: 'Public-key algorithms such as RSA can encrypt data, yet a TLS connection does not use them to encrypt the whole web page. Explain how a TLS connection combines different cryptographic tools, and why each one is used.',
      keywords: [
        ['slow', 'speed', 'faster', 'performance', 'expensive', 'overhead', 'computational'],
        [' symmetric', 'aes', 'chacha', 'session key', 'shared secret', 'bulk'],
        ['key exchange', 'diffie', 'ecdh', 'key agreement', 'key transport'],
        ['certificate', 'signature', 'digital sign'],
        ['integrity', 'hmac', 'aead', ' gcm', 'tamper', 'message authentication']
      ],
      model: 'Asymmetric operations are slow and computationally expensive (far slower than symmetric ciphers), so they are used only at the start. During the handshake the server proves its identity with its X.509 certificate, which a trusted CA has signed, and a digital signature made with the server\'s private key. The two sides then perform a key exchange, usually ephemeral Diffie-Hellman (ECDHE), to agree on a shared secret that an eavesdropper cannot compute; older TLS versions could instead encrypt the secret with the server\'s RSA public key. From that shared secret both sides derive symmetric session keys, and the fast symmetric cipher (for example AES-GCM or ChaCha20-Poly1305) encrypts all the page data. These AEAD modes, or an HMAC in older cipher suites, also protect integrity, so any tampering in transit is detected. This hybrid design gives authentication, confidentiality and integrity with good performance.',
      explanation: 'A complete answer explains that public-key cryptography is too slow for bulk data, that it is used for authentication (certificate and signature) and key exchange (ECDHE), that a fast symmetric cipher with session keys encrypts the actual data, and that a MAC or AEAD mode protects integrity. Saying only "TLS uses RSA to encrypt the page" is the common wrong idea.' },

    /* PKI */
    { id: 'm4-074', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'medium', type: 'order',
      scenario: 'The IT officer of a district office in Busan is moving the district\'s website from plain HTTP to HTTPS, using a certificate from a public certificate authority.',
      prompt: 'Put the steps for getting and deploying the certificate in the correct order.',
      items: [
        'Generate a key pair on the web server and keep the private key there',
        'Create a certificate signing request (CSR) containing the public key and the website\'s domain name',
        'Submit the CSR to the CA, which verifies that the district office controls the domain',
        'The CA signs and issues the X.509 certificate',
        'Install the certificate together with the intermediate CA chain on the web server and enable HTTPS'
      ],
      explanation: 'The CSR carries the **public** key, so the key pair must exist first, and the private key never leaves the server. The CA validates domain control before it signs, and only a signed certificate can be installed. Installing the intermediate chain lets browsers build the path to a trusted root; sending the private key to the CA would defeat the purpose of the key pair.' },

    { id: 'm4-075', module: 'm4', topic: 'PKI, Digital Signatures & Certificates', difficulty: 'medium', type: 'multi',
      prompt: 'A website loads with the padlock icon: the browser accepted its TLS certificate without any warning. What does this actually **prove**? (Select all that apply.)',
      choices: ['The browser is talking to a server that holds the private key for a certificate issued to that domain name', 'Data exchanged with the server is encrypted in transit, and tampering in transit would be detected', 'The organization running the site is honest, so it cannot be a phishing site', 'The web application has no vulnerabilities such as SQL injection', 'Your data will be stored encrypted in the site\'s database', 'A certificate authority that the browser trusts vouched for the domain name in the certificate'],
      answer: [0, 1, 5],
      explanation: 'A valid certificate proves that a trusted CA vouched for the **domain name** and that the server holds the matching private key, and TLS then gives confidentiality and integrity **in transit**. It says nothing about honesty: phishing sites such as a look-alike e-wallet domain can get free domain-validated certificates. It also says nothing about application bugs or how data is stored after it arrives.' },

    /* Authentication & Access Control */
    { id: 'm4-076', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'medium', type: 'multi',
      scenario: 'At a contact center in Kuala Lumpur, the 12 night-shift agents all log in to the client\'s CRM with one account, `nightshift01`. Its password is on a sticky note on the team lead\'s monitor. Last week a customer\'s credit limit was raised without approval, and nobody can tell which agent did it.',
      prompt: 'Which actions would fix the accountability and authentication weaknesses in this case? (Select all that apply.)',
      choices: ['Give each agent an individual CRM account with only the permissions the agent role needs', 'Require MFA on each agent\'s own account', 'Record every change with the individual user ID and review those logs', 'Keep the shared account but change its password every week and post the new one in the team chat', 'Give the shared account administrator rights so agents are never blocked during calls'],
      answer: [0, 1, 2],
      explanation: '**Unique accounts** plus **audit logs** tied to each user ID restore accountability (who changed the credit limit), least-privilege roles limit what each agent can change, and **MFA** means a password seen on a note is no longer enough. Rotating a shared password still leaves one identity for 12 people, and posting it in a chat spreads it further; admin rights violate least privilege.' },

    { id: 'm4-077', module: 'm4', topic: 'Authentication & Access Control', difficulty: 'hard', type: 'diagram',
      scenario: 'A software company in Seoul wants only current employees using company laptops to join the office Wi-Fi. It deploys **IEEE 802.1X** (WPA2/WPA3-Enterprise): the laptop presents credentials, the access point relays them, and a server checks them against the employee directory before the access point opens the port.',
      prompt: 'Fill in the 802.1X role of each device (slots 1-3) and the protocol carried on each link (slots 4-5).',
      diagram: {
        cols: 4, rows: 2,
        nodes: [
          { id: 'lap', col: 0, row: 0, shape: 'rect', slot: 1 },
          { id: 'ap', col: 1, row: 0, shape: 'rect', slot: 2 },
          { id: 'srv', col: 2, row: 0, shape: 'rect', slot: 3 },
          { id: 'dir', col: 3, row: 0, shape: 'db', text: 'Employee directory (AD / LDAP)' },
          { id: 'n1', col: 0, row: 1, shape: 'note', text: 'Employee laptop' },
          { id: 'n2', col: 1, row: 1, shape: 'note', text: 'Office Wi-Fi access point' },
          { id: 'n3', col: 2, row: 1, shape: 'note', text: 'Server that checks credentials' }
        ],
        edges: [
          { from: 'lap', to: 'ap', slot: 4 },
          { from: 'ap', to: 'srv', slot: 5 },
          { from: 'srv', to: 'dir', label: 'look up user' },
          { from: 'n1', to: 'lap', arrow: 'none', dashed: true },
          { from: 'n2', to: 'ap', arrow: 'none', dashed: true },
          { from: 'n3', to: 'srv', arrow: 'none', dashed: true }
        ]
      },
      bank: ['Supplicant', 'Authenticator', 'Authentication server', 'EAP over LAN (EAPOL)', 'RADIUS', 'Certificate Authority (CA)', 'Ticket-Granting Server (TGS)', 'SNMP'],
      answer: { 1: 'Supplicant', 2: 'Authenticator', 3: 'Authentication server', 4: 'EAP over LAN (EAPOL)', 5: 'RADIUS' },
      explanation: 'In 802.1X the device asking for access is the **supplicant**, the access point or switch that blocks the port until approval is the **authenticator**, and the server that decides is the **authentication server**. EAP messages travel from the laptop to the access point as **EAPOL** and are relayed to the server inside **RADIUS**. The access point never decides by itself, and TGS and CA belong to Kerberos and PKI.' },

    /* Network Security */
    { id: 'm4-078', module: 'm4', topic: 'Network Security', difficulty: 'medium', type: 'short',
      scenario: 'In a computer shop, a customer runs a tool that keeps sending forged replies telling every PC on the LAN that the gateway\'s IP address 192.168.1.1 belongs to his laptop\'s MAC address. From then on, the other customers\' traffic passes through his laptop before it reaches the Internet.',
      prompt: 'What is this technique called? (Give the specific technique, not just the general man-in-the-middle result.)',
      answer: ['ARP spoofing', 'ARP poisoning', 'ARP cache poisoning', 'ARP spoof', 'ARP poison', 'ARP spoofing attack', 'ARP poisoning attack', 'ARP cache poisoning attack', 'ARP cache spoofing'],
      explanation: '**ARP spoofing (ARP cache poisoning)** abuses the fact that ARP accepts replies without authentication, so the PCs map the gateway IP to the attacker\'s MAC address. Man-in-the-middle is the result, not the technique; MAC flooding is different, because it overflows the switch table instead of lying about an IP-to-MAC mapping. Defenses: Dynamic ARP Inspection on switches, client isolation, and TLS or a VPN so that intercepted traffic stays unreadable.' },

    /* Web & Application Security */
    { id: 'm4-079', module: 'm4', topic: 'Web & Application Security', difficulty: 'hard', type: 'code', lang: 'python', caseSensitive: true,
      scenario: 'A school portal lets students sort a class list by clicking a column header, which sends `?course=BSIT&sort=gpa`. The developer already uses a `?` placeholder for the course, but a tester shows that the `sort` value can still inject SQL.',
      prompt: 'Complete the fix. Blank 1 must make any sort value outside the allow-list fall back to the safe default, and blank 2 must pass the course value safely to sqlite3.',
      template: `ALLOWED_SORT = {'name', 'gpa', 'year_level'}

def class_list(cur, course, sort):
    if sort {{1}} ALLOWED_SORT:
        sort = 'name'                    # safe default
    cur.execute(f"SELECT name, gpa FROM students WHERE course = ? ORDER BY {sort}", {{2}})
    return cur.fetchall()`,
      blanks: { 1: ['not in'], 2: ['(course,)', '[course]'] },
      bank: ['not in', 'in', '(course,)', '(course)', '(course, sort)', '(sort,)'],
      explanation: 'Placeholders bind **values**, not identifiers such as column names; `ORDER BY ?` would just sort by a constant string. So the column name must be checked against an **allow-list** (`if sort not in ALLOWED_SORT`), and only then placed in the SQL. The course value is still bound as a one-element tuple `(course,)`. `(course)` is only a string in parentheses, and `(course, sort)` supplies two values for one placeholder, which sqlite3 rejects.' },

    { id: 'm4-080', module: 'm4', topic: 'Web & Application Security', difficulty: 'hard', type: 'essay',
      scenario: 'On a Saturday, the website home page of a small city government in Korea was replaced with an insulting message. The site runs a 2017 release of a popular content management system with a publicly known remote-code-execution flaw. The only administrator login is `admin` / `city2017`, usable from any computer. No one noticed for three days, until residents shared screenshots on social media, and there is no clean copy of the site to put back.',
      prompt: 'As the city\'s newly hired security officer, recommend measures to recover from this incident and to stop it from happening again. Explain what each measure addresses.',
      keywords: [
        ['patch', 'updat', 'upgrad'],
        ['mfa', 'multi factor', 'two factor', '2fa', 'strong password', 'passphrase', 'password manager', 'unique password'],
        ['backup', 'back up', 'backed up', 'restor'],
        ['monitor', 'file integrity', 'integrity check', 'siem', 'alert'],
        ['waf', 'web application firewall', 'allowlist', 'allow list', 'whitelist', 'vpn', 'restrict']
      ],
      model: 'First take the defaced site offline or show a maintenance page, preserve the server logs and disk image as evidence, and rebuild the server from scratch rather than trusting the compromised one. Patch and upgrade the CMS, its plugins and the operating system to supported versions, and subscribe to security advisories, because the known exploit is how the attacker got in. Replace the default admin account with named accounts, a strong unique password from a password manager and MFA, so guessed or leaked credentials are not enough. Restrict the admin panel to the office network or a VPN and put a web application firewall (WAF) in front of the site to block exploit attempts. Set up automated, tested backups kept offline or off-site so the site can be restored within hours. Monitor the site with file integrity checks, uptime checks and log alerts sent to the IT team so a defacement is detected in minutes, not days. Finally, document the incident and report it to the national cyber incident authorities and the police, since breaking into a system and changing its content is a crime.',
      explanation: 'Strong answers map each weakness to a control: outdated software -> patching and upgrades; default weak login -> strong unique credentials plus MFA; admin panel open to all -> access restriction or VPN plus WAF; no copy of the site -> regular offline backups and restore tests; three days unnoticed -> monitoring and alerts.' },

    /* Security Management & Risk */
    { id: 'm4-081', module: 'm4', topic: 'Security Management & Risk', difficulty: 'medium', type: 'short',
      scenario: 'After a ransomware attack, a provincial hospital reviews its continuity plan. Management decides that, in any future disaster, it can afford to lose **at most 15 minutes** of newly entered patient data, so the records database must be backed up or replicated at least every 15 minutes.',
      prompt: 'What is this recovery target called? (abbreviation or full name)',
      answer: ['RPO', 'recovery point objective'],
      explanation: 'The **recovery point objective (RPO)** is the maximum acceptable data loss, measured as time back to the last good copy, and it sets how often backups or replication must run. The **RTO** (recovery time objective) is a different target: how quickly the system must be running again, regardless of how much data was lost.' },

    /* Incident Response & Digital Forensics */
    { id: 'm4-082', module: 'm4', topic: 'Incident Response & Digital Forensics', difficulty: 'medium', type: 'match',
      scenario: 'A hospital handles a ransomware attack on its records servers using the NIST SP 800-61 Rev. 2 incident response lifecycle.',
      prompt: 'Drag each action the hospital took into the NIST phase it belongs to.',
      categories: ['Preparation', 'Detection and Analysis', 'Containment, Eradication and Recovery', 'Post-Incident Activity'],
      items: [
        { text: 'Testing offline backups and running a ransomware tabletop exercise months before the attack', cat: 0 },
        { text: 'Writing the incident response playbook and the call list of the response team', cat: 0 },
        { text: 'Correlating endpoint alerts and ransom notes to confirm ransomware and find which servers are affected', cat: 1 },
        { text: 'Ranking the incident as top priority because it affects patient care', cat: 1 },
        { text: 'Disconnecting the infected records servers from the hospital network', cat: 2 },
        { text: 'Rebuilding the servers from clean images and restoring records from offline backups', cat: 2 },
        { text: 'Holding a lessons-learned meeting two weeks later and updating the playbook', cat: 3 }
      ],
      explanation: 'Work done **before** the attack (playbooks, tested backups, exercises) is Preparation. Confirming, scoping and **prioritizing** the incident is Detection and Analysis. Isolating, cleaning and restoring systems is Containment, Eradication and Recovery. The lessons-learned review is Post-Incident Activity. Disconnecting servers is a common trap: it is containment, not detection.' },

    /* Privacy, Law & Ethics */
    { id: 'm4-083', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'hard', type: 'mcq',
      scenario: 'An online seller\'s order server was hacked. The logs show that the attacker downloaded a file with 5,000 buyers\' names, delivery addresses, mobile numbers and photos of their government IDs (collected for cash-on-delivery verification). The owner confirms this on Monday at 9 AM.',
      prompt: 'Under RA 10173 and NPC Circular 16-03, what is the seller\'s notification duty?',
      choices: ['Notify the NPC and the affected buyers within 72 hours of knowing about the breach, because government ID data that can enable identity fraud was reasonably believed acquired and serious harm is likely', 'No notification is required, because the seller did not disclose the data; a criminal stole it', 'Report it only to the NBI or PNP under RA 10175 within 30 days, because the NPC handles only government agencies', 'Notify the NPC within 72 hours, but buyers may never be told so that the seller\'s reputation is protected'],
      answer: 0,
      explanation: 'Mandatory breach notification applies when the breach involves **sensitive personal information or data that may enable identity fraud** (government-issued IDs), the data is **reasonably believed to have been acquired** by an unauthorized person, and the breach is **likely to give rise to a real risk of serious harm**. All three hold here, so the seller, as personal information controller, must notify the **NPC and the affected data subjects within 72 hours** of knowledge (the NPC may allow a delay or exemption for data-subject notice only in limited cases, not to protect reputation). Being a victim of hacking does not remove the duty, and the NPC covers private-sector controllers too.' },

    { id: 'm4-084', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'hard', type: 'match',
      prompt: 'Match each act to the **RA 10175** (Cybercrime Prevention Act of 2012) offense it most directly fits.',
      categories: ['Illegal access', 'Illegal interception', 'System interference', 'Computer-related identity theft', 'Cyber libel'],
      items: [
        { text: 'A student guesses a classmate\'s school-portal password and logs in just to look around, changing nothing', cat: 0 },
        { text: 'A café customer uses a packet sniffer to capture other customers\' non-public Wi-Fi traffic', cat: 1 },
        { text: 'Someone installs a hidden device that records the data passing between an ATM and the bank', cat: 1 },
        { text: 'A botnet floods an LGU\'s online business-permit system until residents cannot use it', cat: 2 },
        { text: 'A scammer opens an online loan account using another person\'s name, photo and SSS number', cat: 3 },
        { text: 'A user posts on Facebook a false and malicious accusation that a named barangay official stole relief goods', cat: 4 }
      ],
      explanation: '**Illegal access** is entering a computer system without right, even without damage. **Illegal interception** is capturing non-public transmissions of computer data by technical means. **System interference** is hindering the functioning of a computer system, as a DDoS does. **Computer-related identity theft** is using another person\'s identifying information without right. **Cyber libel** is libel committed through a computer system. One act can violate more than one provision, but each case here fits one offense most directly.' },

    /* ---------- Added set: Korean and international cases (m4-085 to m4-090) ---------- */
    { id: 'm4-085', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'medium', type: 'mcq',
      scenario: 'A Seoul transit card company wants to give its trip records to a city research institute to produce commuting statistics. Before sharing, it replaces each cardholder\'s name and card number with a random code. The table that links codes back to people stays inside the company under strict access control.',
      prompt: 'Under Korea\'s Personal Information Protection Act (PIPA) as amended in 2020, how should the shared data be treated?',
      choices: ['As pseudonymized information: it may be used without the cardholders\' consent for statistics, with safeguards, and re-identifying anyone is prohibited', 'As anonymous information: PIPA no longer applies at all, because names and card numbers were removed', 'As ordinary personal information: every cardholder must give separate consent before any statistical use', 'As encrypted information: it may be sold to any company, because the link table is kept secret'],
      answer: 0,
      explanation: 'Because a separately kept table can link the codes back to people, the data is **pseudonymized**, not anonymous. The 2020 amendment lets pseudonymized information be processed without consent for statistics, scientific research and public-interest archiving, with safeguards, and forbids re-identification. **Anonymous** information cannot identify anyone even when combined with other information, and only then does PIPA stop applying, so the second choice is wrong. Pseudonymization is not a license to sell the data to anyone.' },

    { id: 'm4-086', module: 'm4', topic: 'Privacy, Law & Ethics', difficulty: 'hard', type: 'multi',
      scenario: 'An online shopping mall in Busan finds that an outside attacker broke into its member database and took the names, phone numbers and delivery addresses of 30,000 members. The mall is subject to Korea\'s Personal Information Protection Act (PIPA).',
      prompt: 'Which statements about the mall\'s duties and the regulator are correct? (Select all that apply.)',
      choices: ['It must notify the affected members, telling them what data leaked, when and how, and what they can do to reduce harm', 'Because more than 1,000 people were affected and an outside attack caused it, it must also report the breach to the PIPC or KISA, generally within 72 hours of becoming aware', 'The Personal Information Protection Commission (PIPC) is the central regulator that enforces PIPA', 'It must report only if resident registration numbers were leaked; names, phone numbers and addresses do not count', 'It may wait until the police investigation is finished before telling the members'],
      answer: [0, 1, 2],
      explanation: 'Under PIPA the controller must **notify affected data subjects** of the leaked items, how it happened, what they can do and whom to contact, and must **report to the PIPC or KISA** when the breach crosses thresholds such as 1,000 or more people, sensitive or unique identifying data, or unlawful outside access, generally within **72 hours** (exact thresholds and exceptions are in the Enforcement Decree). The **PIPC** is the central regulator. Names, phone numbers and addresses are personal information, so the duty does not depend on resident registration numbers, and waiting for the police is not a reason to keep members uninformed.' },

    { id: 'm4-087', module: 'm4', topic: 'Security Management & Risk', difficulty: 'medium', type: 'match',
      scenario: 'A Korean fintech start-up must choose between Korea\'s ISMS-P certification and ISO/IEC 27001 certification, or get both.',
      prompt: 'Drag each feature to the certification it describes.',
      categories: ['ISMS-P only', 'ISO/IEC 27001 only', 'Both'],
      items: [
        { text: 'Korean national certification run by KISA under policy set by the PIPC and MSIT', cat: 0 },
        { text: 'Has dedicated requirements for each stage of personal data processing: collection, use, provision and destruction', cat: 0 },
        { text: 'International standard published by ISO and IEC and certified by accredited bodies worldwide', cat: 1 },
        { text: 'Its 2022 edition lists 93 reference controls in Annex A', cat: 1 },
        { text: 'Risk-based management system: define scope, assess risk, select controls and improve continually', cat: 2 },
        { text: 'Certificate valid for three years, with surveillance audits in between', cat: 2 }
      ],
      explanation: '**ISMS-P** is Korea\'s combined information security and personal information certification, operated by **KISA**, and its extra personal-data processing requirements are what ISO/IEC 27001 alone does not have. **ISO/IEC 27001** is the international standard; its 2022 Annex A has 93 controls. Both are risk-based management systems with a three-year certificate and periodic surveillance audits. A common trap is to think ISO/IEC 27001 covers privacy processing in detail; that needs extra standards such as ISO/IEC 27701.' },

    { id: 'm4-088', module: 'm4', topic: 'Security Management & Risk', difficulty: 'hard', type: 'essay',
      scenario: 'In January 2014, Korean prosecutors announced that an employee of the credit bureau KCB, working on site as a contractor to build a card-fraud detection system, had copied customer data of KB Kookmin Card, Lotte Card and NH Nonghyup Card to a USB drive starting in 2012 and sold part of it to loan marketers. Tens of millions of records were taken, including names, resident registration numbers, phone numbers and card details. His project work gave him access to the card companies\' customer databases.',
      prompt: 'As a security consultant to a card company, explain the weaknesses this case shows and recommend controls that would prevent or quickly detect a similar insider leak.',
      keywords: [
        ['least privilege', 'need to know', 'minimum access', 'minimal access', 'role based'],
        [' dlp', 'data loss prevention', 'data leak prevention', 'data leakage prevention'],
        ['removable media', 'device control', 'media control', 'external storage', 'portable storage'],
        ['mask', 'pseudonym', 'synthetic', 'test data', 'dummy data', 'de identif', 'tokeniz'],
        ['monitor', 'audit log', 'logging', 'siem', 'ueba', 'behavior analytics', 'alert']
      ],
      model: 'The case is an insider threat: a trusted outside contractor misused legitimate access, and nothing stopped him from copying bulk data. First, apply least privilege and need to know: a developer should get only the minimum access to the fields and records the task needs, for a limited time, approved by the data owner. Second, never give real customer data to a development project: use masked, pseudonymized or synthetic test data in a separate development environment. Third, apply device control: block removable media and other external storage on PCs that handle customer data, and allow only registered, encrypted devices where there is a business need. Fourth, deploy data loss prevention (DLP) to detect and block bulk copying or sending of resident registration numbers and card numbers. Fifth, keep audit logs of every query and export, monitor them with a SIEM or behavior analytics, and alert on unusual volumes. Also encrypt sensitive fields, put security duties into contractor agreements, train staff, and remove access when a project ends.',
      explanation: 'Strong answers name the **insider threat** and give layered controls: least privilege for contractors, masked or synthetic data for development, blocking removable media, DLP for bulk copies, and logging with monitoring and alerts. Only adding a stronger firewall misses the point, because the data left through an authorized user, not an outside attack.' },

    { id: 'm4-089', module: 'm4', topic: 'Web & Application Security', difficulty: 'medium', type: 'mcq',
      scenario: 'In 2017, attackers broke into an online dispute portal of the US credit bureau Equifax by exploiting a known flaw in the Apache Struts web framework (CVE-2017-5638). The Struts project had released a fix about two months before the break-in, but the portal had not been patched. The attackers stayed for weeks and took personal data of about 147 million people.',
      prompt: 'What was the main root-cause failure, and which control addresses it?',
      choices: ['Patch management: a fix existed but was not applied; keep an inventory of software components and apply critical patches quickly', 'A zero-day attack: no defense was possible until the vendor learned of the flaw', 'Weak cryptography: the data should have been encrypted with AES instead of DES', 'Missing MFA on customer accounts: customers should have used one-time passwords'],
      answer: 0,
      explanation: 'The flaw was public and a fix was available, so the root cause was **unpatched, outdated components** (OWASP A06 Vulnerable and Outdated Components). A component inventory, vulnerability scanning and fast patching of critical flaws address it. It was **not a zero-day**, because a zero-day has no vendor fix yet. Cipher choice and customer MFA do not stop an attacker who runs code on the server through the framework flaw.' },

    { id: 'm4-090', module: 'm4', topic: 'Threats, Attacks & Malware', difficulty: 'medium', type: 'short',
      scenario: 'In June 2017, attackers took over the update mechanism of M.E.Doc, a tax accounting program widely used in Ukraine. Companies that installed the normal software update received the NotPetya malware, which spread through their internal networks, including those of multinational companies, and made disks unrecoverable while posing as ransomware.',
      prompt: 'What is this type of attack called, in which attackers compromise a trusted vendor\'s software or update channel to reach the vendor\'s customers? (two or three words)',
      answer: ['supply chain attack', 'supply-chain attack', 'software supply chain attack', 'software supply-chain attack', 'supply chain compromise', 'supply-chain compromise', 'software supply chain compromise', 'supply chain', 'supply-chain'],
      explanation: 'A **supply chain attack** abuses trust in a supplier: victims installed a normal-looking update from a vendor they trusted, so perimeter defenses let it in. It is not a plain phishing or worm infection at the start, because no one was tricked into opening a file; the trusted channel itself delivered the malware. Defenses include verifying code signatures, vendor security reviews, network segmentation to limit spread, least privilege, and tested offline backups.' }
  );
})(window.TOPCIT = window.TOPCIT || { modules: [], questions: [] });
