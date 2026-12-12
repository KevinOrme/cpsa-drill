## Reading files

On a target you spend most of your time reading: config files for passwords, `/etc/passwd` for usernames, logs for failed logins.

| Command | Use it for |
| --- | --- |
| `cat file` | Dump a **small** file to the screen |
| `less file` | Read a long file one screen at a time |
| `head file` | The first 10 lines |
| `head -n 3 file` | The first 3 lines |
| `tail file` | The last 10 lines, ideal for logs |
| `file file` | What the file **really** is, whatever its name says |

### cat

```
cat /etc/hostname
cat /etc/os-release
```

`cat` is short for "concatenate" (joining files), but it is mostly used to print one small file. If the output flies past, you wanted `less`.

### less

```
less /etc/passwd
```

| Key | Action |
| --- | --- |
| Arrow keys, Page Up/Down | Scroll |
| `/word` then Enter | Search forward for `word` |
| `n` | Next match |
| `q` | Quit back to the prompt |

You're never "stuck" in a file. You're in `less`, so press `q`.

### file

```
file /etc/passwd
file /bin/ls
```

`file` reads the content, not the name. A file called `report.txt` could really be an ELF executable or an image. Checking with `file` is a core pentesting habit.
