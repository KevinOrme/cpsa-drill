## SNMP

- **UDP 161** for queries, **UDP 162** for traps (alerts sent to a manager).
- Community strings act as passwords. Defaults are **public** (read-only) and **private** (read-write).

### Versions

| Version | Security |
| --- | --- |
| v1 | Community string in cleartext |
| v2c | Community string in cleartext, adds bulk requests |
| v3 | Usernames, authentication and optional encryption |

### What a MIB walk gives you

- System description, OS version and uptime
- Interfaces, IP addresses and routing tables
- Running processes and installed software
- On Windows: **user accounts** (OID `1.3.6.1.4.1.77.1.2.25`)
- Open TCP ports

### Attacks

- Guess community strings with **onesixtyone**.
- With a **read-write** string on Cisco, you can make the device copy its config to your TFTP server, or upload a changed config.

```
onesixtyone -c communities.txt 10.0.0.1
snmpwalk -v2c -c public 10.0.0.1
snmpwalk -v1 -c public 10.0.0.1 1.3.6.1.4.1.77.1.2.25
snmp-check 10.0.0.1
```
