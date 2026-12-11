## Database ports and default accounts

| Database | Port | Default accounts | Command execution |
| --- | --- | --- | --- |
| Microsoft SQL Server | TCP 1433, UDP 1434 (Browser) | `sa` (often blank or weak) | `xp_cmdshell` |
| Oracle | TCP 1521 (TNS listener) | `SYS`, `SYSTEM`, `SCOTT/TIGER`, `DBSNMP` | Java stored procedures, `DBMS_SCHEDULER` |
| MySQL | TCP 3306 | `root` (often blank) | `SELECT ... INTO OUTFILE`, UDFs |
| PostgreSQL | TCP 5432 | `postgres` | `COPY ... FROM PROGRAM` |

### MSSQL

- UDP 1434 lists instances and their ports, even when they are not on 1433.
- `xp_cmdshell` runs commands as the SQL Server service account, which is often highly privileged.
- Linked servers can let you hop to other database servers.

```
EXEC sp_configure 'show advanced options', 1; RECONFIGURE;
EXEC sp_configure 'xp_cmdshell', 1; RECONFIGURE;
EXEC xp_cmdshell 'whoami';
```

### Oracle

- You need the **SID** (database name) before you can log in. Guess it with `odat sidguesser`.
- The listener reveals its version with `tnscmd10g version -h host`.
- Many default accounts exist; `SCOTT/TIGER` is the classic one.

### Access

Microsoft Access is a file (`.mdb` / `.accdb`), not a network service. If you can download it from a web server, you get the whole database.

### Web app connection strings

Look for them in config files such as `web.config` and `.env`, and in page source. They often contain the database host, username and password.
