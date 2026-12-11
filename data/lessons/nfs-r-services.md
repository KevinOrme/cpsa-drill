## NFS and the r-services

### NFS (TCP/UDP 2049, plus mountd via RPC on 111)

```
rpcinfo -p 10.0.0.5
showmount -e 10.0.0.5
mount -t nfs 10.0.0.5:/home /mnt/home
```

- **Host-level control:** `/etc/exports` limits which hosts can mount. `*` means anyone.
- **File-level control:** by UID and GID only. NFS trusts whatever IDs the client sends.
- **UID spoofing:** make a local user with the same UID as a file's owner and you can read their files.

| Export option | Effect |
| --- | --- |
| `root_squash` (default) | Remote root is mapped to `nobody` |
| `no_root_squash` | Remote root stays root, so you can plant a root-owned SUID shell |
| `nosuid` | SUID bits on the share are ignored |
| `noexec` | Binaries on the share cannot run |

### r-services

| Service | Port |
| --- | --- |
| rexec | TCP 512 (sends username and password in cleartext) |
| rlogin | TCP 513 |
| rsh | TCP 514 |

Trust is set in two files:

- **/etc/hosts.equiv:** system-wide trusted hosts.
- **~/.rhosts:** per-user trusted hosts and users.

A line of `+ +` trusts every user on every host. Anyone can then `rlogin` or `rsh` in without a password. If you can write to a user's `.rhosts` (over NFS, for example), you can add yourself.
