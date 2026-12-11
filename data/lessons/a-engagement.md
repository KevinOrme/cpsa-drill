## The engagement lifecycle

A pentest **proves** which weaknesses can actually be exploited. A vulnerability scan only lists candidates, and an audit checks against a standard.

### Why clients pay for a test

- Find flaws before a real attacker does.
- Meet an obligation such as PCI DSS or ISO/IEC 27001, or satisfy an insurer.
- Rank fixes by business risk, so the budget goes where it matters.
- Check that monitoring and the SOC actually notice an attack.
- Validate a change, such as a new release or firewall migration.

### The stages, in order

1. Initial contact
2. Scoping
3. Proposal and statement of work
4. **Written authorisation** (nothing happens before this)
5. Kick-off and pre-checks
6. Testing
7. Interim updates
8. Final report
9. Debrief and closure
10. Retest and follow-on

The usual failures: testing before authorisation is signed, testing outside scope, and late or unreadable reports.

### Black, grey and white box

| Format | Tester gets | Simulates | Trade-off |
| --- | --- | --- | --- |
| Black box | A name or range only | External attacker | Realistic but slow, can miss depth |
| Grey box | Some credentials or docs, often one standard user account | Compromised user or insider | Balanced, most common |
| White box | Source code, diagrams, accounts, configs | Full-knowledge review | Most coverage per day, least realistic |

**Infrastructure testing** covers hosts, services, network devices, patching and AD. **Application testing** covers web apps and APIs: authentication, sessions, access control, input handling and logic.

### Closure is a phase in its own right

- Remove your footprint: accounts, web shells, uploaded files, scheduled tasks, config changes. Anything you can't remove goes in the report.
- Return or securely destroy client data as the contract says, and confirm it in writing.
- Debrief (the "wash-up"): walk through findings, agree priorities, owners and retest dates.
- Agree a retest to confirm fixes.

### Key documents

| Document | What it is |
| --- | --- |
| Statement of work | The commercial contract: deliverables, effort, price, liability |
| Scope document | Signed list of in-scope and out-of-scope assets and dates |
| Rules of engagement | Which techniques, against which targets, in which window, and who can stop the test |
| Authorisation letter | Short signed statement you carry during testing |
| Test plan | Your own schedule of phases, tools and review points |
