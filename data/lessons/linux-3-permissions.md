## Users, permissions and sudo

Every file belongs to a **user** and a **group**, and has permissions for each. This tells you why a command is refused, and how misconfigured permissions let an attacker move up.

### Who am I?

```
whoami
id
```

`id` prints something like `uid=1000(kali) gid=1000(kali) groups=1000(kali),27(sudo)`.

- `uid` is your user ID, `gid` your primary group, `groups` every group you're in.
- **UID 0 is root.** If you see `uid=0`, you are the administrator.

### Reading the permission string

```
ls -l /etc/passwd /etc/shadow
-rw-r--r-- 1 root root   1234 Sep 9 10:00 /etc/passwd
-rw-r----- 1 root shadow 1000 Sep 9 10:00 /etc/shadow
```

Break `-rw-r--r--` into four parts:

| Part | Here | Meaning |
| --- | --- | --- |
| 1st character | `-` | File type: `-` file, `d` directory, `l` link |
| Next 3 | `rw-` | **Owner:** read, write, no execute |
| Next 3 | `r--` | **Group:** read only |
| Last 3 | `r--` | **Everyone else:** read only |

`r` = read, `w` = write, `x` = execute, `-` = not allowed.

- `/etc/passwd` is readable by everyone. It holds usernames, not hashes.
- `/etc/shadow` holds the **password hashes**. Only root and the `shadow` group can read it. If you can read `/etc/shadow` as a normal user, that is a serious misconfiguration.
- On a **directory**, `r-x` lets you enter and list it but not create, rename or delete files inside.

### Octal permissions

Each triple is a number: r = 4, w = 2, x = 1.

| Octal | String | Typical use |
| --- | --- | --- |
| 755 | `rwxr-xr-x` | Programs and scripts |
| 644 | `rw-r--r--` | Normal files |
| 600 | `rw-------` | Private files such as SSH keys |
| 777 | `rwxrwxrwx` | Anyone can do anything: a finding |

### setuid

A **setuid** file runs with its **owner's** rights, whoever starts it. A setuid-root program you can influence is a classic privilege escalation route. It shows as an `s` in the owner triple: `-rwsr-xr-x`. Find them with:

```
find / -perm -4000 -type f 2>/dev/null
```

### sudo

```
sudo cat /etc/shadow
```

`sudo` ("superuser do") runs **one** command as root. It asks for **your** password, not root's, and only works if you are allowed in the sudoers file (usually by being in the `sudo` group).

| Error | Meaning |
| --- | --- |
| `kali is not in the sudoers file` | Your account isn't allowed to use sudo |
| `Sorry, try again.` | Wrong password |
| `sudo: command not found` | sudo isn't installed, or you're not on a Debian-family distro |

Use sudo only when a command is refused. Working as root all the time hides which files really need privileges, and on a real target you won't have root anyway.
