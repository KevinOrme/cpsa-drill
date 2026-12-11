## Scoping, risk and reporting

### Scoping

Start from the **requirement**, not the asset list. Is it compliance, assurance after an incident, or a pre-launch check? That decides depth, format and reporting.

Questions to ask:

- **Objective:** what is driving the test, exactly which IPs, URLs, apps and APIs, what is excluded, production or test?
- **Logistics:** testing windows and blackout dates, 24/7 contact, source IPs, third-party approvals.
- **Access:** which accounts and roles, documentation or source, on site or remote, VPN or jump box?

Effort grows with the number of hosts, the size of the app (every user role multiplies access-control testing), black box discovery time, reporting and QA, and **contingency** (typically 10 to 20%).

A verbal request from a project manager to extend scope is **not** authorisation. Get it in writing.

### Rules of engagement checklist

1. In scope and out of scope, explicitly
2. Permitted techniques: exploitation depth, DoS, social engineering
3. Testing windows and time zone
4. Source IP addresses
5. Communication and escalation routes
6. Stop procedure and emergency contacts
7. Data handling, retention and destruction
8. Report format and delivery date

### Risks the test itself creates

| Risk | Control |
| --- | --- |
| Service outage from scans or exploits | Rate limiting, safe checks, test fragile kit manually out of hours |
| Data corruption from test payloads | Avoid destructive payloads on live data, agree test records |
| Account lockout from password guessing | Check the lockout policy, use one account, spray slowly |
| Client data on your laptop | Encrypt, minimise, destroy at closure |
| False incident: SOC starts real response | Tell the right contacts, agree source IPs |
| Third-party impact on shared hosting | Scope it out or get the provider's consent |

The four risk treatments: **avoid** (exclude a target), **reduce** (control the technique), **transfer** (insurance, liability caps), **accept** (only with written client sign-off).

### Denial of service planning

- **Before:** confirm backups exist, identify fragile kit (legacy, OT, embedded, mainframes), agree whether DoS testing is allowed at all, agree abort criteria.
- **During:** safe checks, throttled scans, watch target health, one risky action at a time, never unattended.
- **If it breaks:** stop, call the emergency contact, record the time and your last action. Don't retry "to see if it was you".

### Explaining risk

Translate findings into business impact. "SQL injection in the login form" becomes "anyone on the internet could read every customer record". Rate with **likelihood × impact**, consistently, for example CVSS plus business context, and always name the method.

### Record keeping

If it isn't logged, it didn't happen. Log contemporaneously, not from memory:

- Timestamp (synced clock, state the time zone), source IP, target, tool and **exact command**, result, screenshot.
- Store it encrypted and access-controlled, hash evidence files, and destroy per contract.

### Interim reporting

| When | What you do |
| --- | --- |
| Critical, easily exploitable issue (e.g. unauthenticated RCE on an internet host) | Phone the named contact straight away, confirm in writing the same day |
| Evidence of a prior or live compromise, or illegal material | Stop, preserve, call the agreed contact |
| Routine | Daily or agreed status updates |

### The final report

1. **Executive summary:** business risk in plain language.
2. **Scope and method:** what was tested, when, how, and any limits.
3. **Findings:** title, risk rating, description, evidence, impact, remediation.
4. **Appendices:** tools, raw output, artefacts left behind, logs.

Write for two readers: the executive who decides and the engineer who fixes.

> Exam tip: answer as a tester bound by a signed authorisation. An action outside the scope is never the right answer, and against fragile kit the right answer is the controlled, documented option.
