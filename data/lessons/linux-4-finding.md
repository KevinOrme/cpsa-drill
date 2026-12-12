## Finding things: grep, find and locate

The two most repeated jobs are "find the line" (`grep`) and "find the file" (`find`, `locate`).

### grep: search inside files

```
grep -i password /etc/services
```

| Flag | Meaning |
| --- | --- |
| `-i` | Ignore case: Password, PASSWORD and password all match |
| `-v` | Invert: show lines that do **not** match |
| `-n` | Show line numbers |
| `-r` | Recurse through a folder and its subfolders |
| `-l` | List only the **filenames** that match |

Hunt for passwords across a whole config folder:

```
grep -ril password /etc/ 2>/dev/null
```

`2>/dev/null` throws away the "permission denied" errors, so you see only real results.

### find: search by name, type or permission

```
find / -name "shadow" 2>/dev/null
```

| Pattern | Finds |
| --- | --- |
| `find / -name "*.conf"` | Every file ending in `.conf` |
| `find / -type f -name "*.sh"` | Only ordinary files (`-type f`) |
| `find / -type d -name "admin"` | Only directories (`-type d`) |
| `find / -perm -4000 -type f` | setuid files, a privilege escalation check |
| `find /etc -name "*.conf"` | Same search, but only under `/etc`, so it's much faster |

Always quote wildcards: `-name "*.conf"`. A bare `*.conf` gets expanded by the shell first and gives `find: paths must precede expression`.

`find /` walks the whole disk, so it's slow. Narrow the start folder when you can.

### locate: instant, but from a database

```
sudo updatedb
locate rockyou
```

- `updatedb` builds a database of every file (it needs sudo to read every folder).
- `locate` searches that database by name, far faster than `find /`.
- It only knows about files that existed when `updatedb` last ran. If something's missing, run `sudo updatedb` again.

### Searching a long log

Open it in `less`, press `/`, type your term and press Enter. Press `n` for the next match.

```
less /var/log/syslog
```
