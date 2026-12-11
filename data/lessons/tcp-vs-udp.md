## TCP vs UDP: the ones that catch people out

Most services are TCP. Learn the UDP ones and the "both" ones, and assume TCP for the rest.

### UDP only

| Port | Service | Why UDP |
| --- | --- | --- |
| 67/68 | DHCP | Broadcast before the client has an address |
| 69 | TFTP | Tiny, no authentication |
| 123 | NTP | Small time packets |
| 137/138 | NetBIOS name and datagram | Broadcast name lookups |
| 161/162 | SNMP and SNMP traps | Lightweight polling |
| 500 | IKE (IPsec) | VPN key exchange |
| 514 | Syslog | Fire-and-forget logging |
| 520 | RIP | Router broadcasts |
| 1434 | SQL Server Browser | Instance discovery |
| 1900 | SSDP (UPnP) | Multicast discovery |

### Both TCP and UDP

| Port | Service | Note |
| --- | --- | --- |
| 53 | DNS | UDP for normal queries, **TCP for zone transfers** and large replies |
| 88 | Kerberos | UDP by default, TCP when tickets are large |
| 111 | RPCbind | Portmapper answers on both |
| 389 | LDAP | UDP is "CLDAP", used for DC discovery |
| 2049 | NFS | NFSv2/3 often UDP, NFSv4 is TCP |
| 3389 | RDP | UDP added for performance |
| 5060 | SIP | Usually UDP |

### Same number, different service

- **TCP 513 is rlogin, UDP 513 is rwho.**
- **TCP 514 is rsh, UDP 514 is syslog.**
- **TCP 139 is the NetBIOS session (SMB), UDP 137/138 are NetBIOS name and datagram.**

### Scanning tip

UDP scans (`nmap -sU`) are slow and often report `open|filtered`, because a lack of reply proves nothing. That is why closed UDP ports are spotted by ICMP port unreachable messages.
