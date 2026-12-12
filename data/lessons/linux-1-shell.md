## The shell, the prompt and moving around

Most of a pentest happens at a terminal. Open one on Kali or Parrot (Ctrl + Alt + T on most desktops) and check you are in bash:

```
echo $SHELL
```

You should see `/bin/bash`. `echo` prints text, and the `$` tells bash to look up the **value** of the variable `SHELL`, not print the word.

### Read the prompt

```
kali@kali:~$
```

| Part | Meaning |
| --- | --- |
| `kali` before the `@` | Your username |
| `kali` after the `@` | The machine (host) name |
| `~` | Your current folder. `~` is short for your home folder, e.g. `/home/kali` |
| `$` | You are an ordinary user. `#` means you are **root** |

You never type the prompt itself, only the command after it.

### Three commands for getting around

| Command | What it does |
| --- | --- |
| `pwd` | Print working directory: the full path of where you are |
| `ls` | List files in the current folder |
| `cd /etc` | Change directory |

**`ls` flags you'll use constantly:**

- `ls -l` long format: permissions, owner, size, date.
- `ls -a` all files, including hidden ones whose names start with a dot.
- `ls -la` everything, in detail. Flag order doesn't matter: `-la` and `-al` are the same.
- `ls -la /etc` lists a folder without moving into it.

**Special places for `cd`:**

| Command | Goes to |
| --- | --- |
| `cd ~` or just `cd` | Your home folder |
| `cd ..` | One level up |
| `cd .` | The current folder (explains what `.` means) |
| `cd -` | The folder you were in before |

### Absolute vs relative paths

- An **absolute** path starts with `/`, from the root of the filesystem, so it works from anywhere: `cd /etc`.
- A **relative** path starts from where you are now: `cd etc` means "a folder called etc inside this one".

### Folders you'll visit on every job

- `/etc` holds config files and `/etc/passwd`.
- `/usr/share/wordlists` holds wordlists such as `rockyou.txt`.
- `/var/log` holds logs.
- `/home/<user>` is each user's home folder.
- `/tmp` is writable by everyone.

### Installing tools on a Debian-based box

```
sudo apt-get update
sudo apt-get install -y file grep findutils locate net-tools
```

`update` refreshes the package list, `install` installs, and `-y` answers yes automatically.
