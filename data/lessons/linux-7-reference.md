## Linux quick reference

| Task | Command | Note |
| --- | --- | --- |
| Where am I? | `pwd` | Full path of current folder |
| List everything | `ls -la` | Long format, including hidden files |
| Move | `cd /path` | `cd ..` up, `cd ~` home, `cd -` back |
| Read a small file | `cat file` | |
| Read a long file | `less file` | `q` quits, `/` searches, `n` next |
| First / last lines | `head file` / `tail file` | `-n 5` sets the count |
| What is this file? | `file file` | Reads the content, not the name |
| Who am I? | `whoami` / `id` | `uid=0` is root |
| Run as root | `sudo command` | Your password, not root's |
| Search inside files | `grep -i word file` | `-r` recurse, `-v` invert, `-l` names only, `-n` line numbers |
| Find files | `find / -name "name" 2>/dev/null` | `-type f` files, `-type d` folders |
| Find setuid files | `find / -perm -4000 -type f 2>/dev/null` | Privilege escalation check |
| Find files fast | `locate name` | Run `sudo updatedb` first |
| Chain commands | `cmd1 \| cmd2` | Output of one feeds the next |
| Save output | `cmd > file` | `>>` appends instead |
| Hide errors | `2>/dev/null` | Stream 2 is errors |
| Count lines | `wc -l file` | Useful on wordlists |
| Set a variable | `TARGET=10.0.0.5` | No spaces around `=` |
| Run a script | `chmod +x s.sh && ./s.sh` | `./` means current folder |
| Loop | `for x in a b c; do cmd; done` | Repeats `cmd` for each value |
