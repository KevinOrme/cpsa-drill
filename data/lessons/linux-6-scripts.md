## Scripts, loops and staying safe

### Write a script

```
nano recon.sh
```

```
#!/bin/bash
TARGET=172.20.0.3
echo "Scanning $TARGET"
ping -c 3 "$TARGET"
```

Save in nano with **Ctrl + O**, Enter, then quit with **Ctrl + X**.

- `#!/bin/bash` is the **shebang**. It says which program runs the file. It must be the very first characters of line one.
- `ping -c 3` sends exactly 3 pings.

### Make it executable and run it

```
chmod +x recon.sh
./recon.sh
ls -l recon.sh
```

`chmod +x` adds the execute bits, so `-rw-r--r--` becomes `-rwxr-xr-x`.

| Problem | Fix |
| --- | --- |
| `./recon.sh: Permission denied` | You forgot `chmod +x recon.sh` |
| It works with `bash recon.sh` but not `./recon.sh` | `bash file` doesn't need the execute bit; `./` does |
| Strange errors everywhere | The shebang isn't on line one |

### A for loop

```
for ip in 172.20.0.3 172.20.0.4; do echo "Host $ip"; ping -c 1 "$ip" | head -1; done
```

Read it as: **for** each ip **in** this list, **do** these commands, **done**. The spaces and semicolons matter.

### A quick port check loop

```
for port in 22 80 443 8080; do timeout 2 bash -c "echo >/dev/tcp/172.20.0.3/$port" && echo "$port open"; done
```

| Part | Meaning |
| --- | --- |
| `timeout 2` | Give up after 2 seconds, so a closed port can't hang the loop |
| `echo >/dev/tcp/host/port` | A bash trick that tries a TCP connection |
| `&&` | Run the next command **only if** the previous one succeeded |

This is for learning the pattern. On a real job, use nmap.

### Stay safe

Before anything involving `sudo`, `>` or a loop, read it twice and ask:

- Do I understand every part?
- Where is this writing? `>` overwrites and a loop can hammer a host.
- Is this the right target?

Check where you are first:

```
whoami
pwd
hostname
```

> Only run these commands against systems you own or have **written authorisation** to test. Unauthorised scanning, access or modification is a criminal offence.
