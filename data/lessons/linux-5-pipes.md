## Pipes, redirection, variables and PATH

### The pipe |

A pipe feeds the output of one command into the next. Read `|` as "and then feed that into".

```
ls /usr/share/wordlists | head
cat /etc/passwd | grep bash
```

Each side of the pipe is a full command, so each must exist on its own.

Count lines (for example, how many passwords are in a wordlist):

```
wc -l /usr/share/wordlists/rockyou.txt
```

### Redirection

| Symbol | Effect |
| --- | --- |
| `>` | Send output to a file, **overwriting** it |
| `>>` | **Append** output to the end of a file |
| `2>` | Send **errors** to a file |
| `2>/dev/null` | Throw errors away |
| `1>` or `>` | Normal output (stream 1) |

```
nmap -sV -p- 172.20.0.3 > scan-results.txt
```

Nothing prints, because the output went to the file. There's no undo in the shell, so use `>>` when you're not sure a file can be overwritten.

### Variables

```
TARGET=172.20.0.3
echo "Scanning $TARGET"
```

- **No spaces around `=`.** `TARGET = 172.20.0.3` tries to run a command called TARGET.
- `$TARGET` reads the value back.
- Variables set at the prompt vanish when you close the terminal.

### PATH

When you type `nmap`, bash only looks in the folders listed in `$PATH`, separated by colons:

```
echo $PATH
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:...
```

The current folder is usually **not** on the PATH, so to run a tool you downloaded into it, give the path:

```
./mytool.sh
```

`./` means "right here, in this folder".
