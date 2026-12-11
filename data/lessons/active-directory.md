## Active Directory ports and roles

### Ports that mark a domain controller

| Port | Service |
| --- | --- |
| 53 | DNS (AD relies on it to find DCs) |
| 88 | Kerberos |
| 135 | MSRPC endpoint mapper |
| 389 / 636 | LDAP / LDAPS |
| 445 | SMB (SYSVOL and NETLOGON shares) |
| 464 | Kerberos password change |
| 3268 / 3269 | Global Catalog / Global Catalog over SSL |

If you see 88, 389 and 3268 together, it is almost certainly a DC.

### Roles to know

- **Global Catalog:** a DC holding a partial copy of every object in the forest. Searched on 3268.
- **FSMO roles (five):** Schema Master and Domain Naming Master (one per forest); RID Master, PDC Emulator and Infrastructure Master (one per domain).
- **PDC Emulator:** handles password changes and lockouts, and is the time source for the domain.
- **Master browser:** keeps the list of machines for network browsing (NetBIOS).

### Reliance on DNS and LDAP

Clients find DCs through DNS SRV records such as `_ldap._tcp.dc._msdcs.<domain>`. The directory itself is read and written over LDAP.

### Passwords

- **LM hashes:** split into two 7-character halves, uppercased, no salt. Very weak.
- **NTLM (NT hash):** MD4 of the Unicode password, no salt.
- **NTLMv1 / v2:** challenge-response protocols built on the NT hash. v2 is much stronger.
- Hashes live in the **SAM** on local machines and in **NTDS.dit** on DCs.
