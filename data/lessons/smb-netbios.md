## SMB and NetBIOS enumeration

### The ports

| Port | Service |
| --- | --- |
| UDP 137 | NetBIOS name service |
| UDP 138 | NetBIOS datagram (browser) |
| TCP 139 | NetBIOS session: SMB over NetBIOS |
| TCP 445 | SMB direct (Windows 2000 onwards) |

### What you can get

- **Names:** machine name, domain or workgroup, and logged-on users from the NetBIOS name table.
- **Null sessions:** connect with a blank username and password (`IPC$`) and list users, groups, shares and the password policy.
- **Shares:** readable or writable shares often hold scripts, backups and passwords.
- **Exploits:** MS08-067 (Conficker) and MS17-010 (EternalBlue) are the classic remote SMB exploits.

### NetBIOS name suffixes

| Suffix | Meaning |
| --- | --- |
| `<00>` | Workstation service (computer or domain name) |
| `<03>` | Messenger service (often shows logged-on user) |
| `<20>` | File server service, so shares may be available |
| `<1B>` | Domain master browser (the PDC) |
| `<1C>` | Domain controllers for the domain |
| `<1D>` | Master browser for the subnet |

### Key commands

```
nbtscan 10.0.0.0/24
nmblookup -A 10.0.0.5
smbclient -L //10.0.0.5 -N
rpcclient -U "" -N 10.0.0.5
enum4linux -a 10.0.0.5
nmap --script smb-os-discovery,smb-enum-shares -p445 10.0.0.5
```

On Windows: `nbtstat -A <ip>` reads the name table and `net view \\<host>` lists shares.

> The `-N` flag in smbclient and rpcclient means "no password". That is how you test for a null session.
