## Cisco configs and management protocols

### Password types in a Cisco config

| Type | Example | Strength |
| --- | --- | --- |
| 0 | `password cisco` | Cleartext |
| 7 | `password 7 0822455D0A16` | Reversible encoding, decode instantly |
| 5 | `secret 5 $1$...` | Salted MD5, needs cracking |
| 8 / 9 | `secret 9 $9$...` | PBKDF2 / scrypt, strong |

`service password-encryption` only turns cleartext into type 7. It is not real protection.

### Things to look for in a config

- `snmp-server community public RO` or a `RW` community
- `enable password` instead of `enable secret`
- `transport input telnet` on the VTY lines (no SSH)
- `no service password-encryption`
- `ip http server` (web management on)
- Missing access-class on the VTY lines, so anyone can try to log in

### Management protocols

| Protocol | Port | Weakness |
| --- | --- | --- |
| Telnet | TCP 23 | Cleartext logins |
| SSH | TCP 22 | SSHv1 is broken; check versions and algorithms |
| HTTP | TCP 80 | Web management, default creds |
| SNMP | UDP 161 | Default communities, RW config changes |
| TFTP | UDP 69 | No auth; configs often stored there |
| NTP | UDP 123 | Info leak, monlist amplification |
| Cisco reverse telnet | TCP 2000 + line number (e.g. 2001) | Direct console access to attached devices |

### Layer 2 protocols

- **CDP:** leaks device name, model, IOS version and IP in cleartext multicast.
- **VTP:** a rogue switch with a higher revision number can wipe VLANs across the domain.
- **STP:** claim root bridge with a lower priority to see traffic.
- **HSRP (UDP 1985) / VRRP (IP protocol 112):** default plaintext auth lets you become the active gateway.
- **DTP:** negotiate a trunk to hop VLANs.
