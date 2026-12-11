## Unix user enumeration: finger, rusers, rwho

| Service | Port | Command |
| --- | --- | --- |
| finger | TCP 79 | `finger @host`, `finger root@host`, `finger 'a b c d'@host` |
| rusers | RPC (via 111) | `rusers -l host` |
| rwho | UDP 513 | `rwho` |
| SMTP | TCP 25 | `VRFY user`, `EXPN list` |
| ident | TCP 113 | `ident-user-enum host 22` |

### How finger works

The finger daemon reads **utmp** (who is logged in) and **/etc/passwd** (full name, home directory, shell), plus `.plan` and `.project` files. That is why it leaks:

- usernames and real names
- home directories and shells
- login times, idle times and the host they logged in from

Tricks:

- `finger @host` lists who is logged in now.
- `finger user@host` checks whether a username exists.
- `finger 0@host` or `finger .@host` on some old Solaris systems lists accounts with no real name set, which are often system accounts.

### rusers and rwho

- **rusers** is an RPC service. Check `rpcinfo -p host` for `rusersd`.
- **rwho** listens on UDP 513 and collects broadcasts from other hosts on the subnet.
