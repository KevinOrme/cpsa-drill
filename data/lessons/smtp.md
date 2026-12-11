## SMTP: VRFY, EXPN and open relays

| Port | Use |
| --- | --- |
| TCP 25 | Server-to-server mail |
| TCP 587 | Authenticated submission |
| TCP 465 | SMTP over SSL |

### Username discovery

```
nc 10.0.0.5 25
HELO test
VRFY root
EXPN staff
MAIL FROM:<a@test.com>
RCPT TO:<bob@target.com>
```

- **VRFY** checks one user. `250` or `252` usually means valid; `550` means unknown.
- **EXPN** expands a mailing list into its members.
- **RCPT TO** works when VRFY and EXPN are disabled: an unknown user is rejected at that step.

Automate it with `smtp-user-enum -M VRFY -U users.txt -t 10.0.0.5`.

### Open relay

A server that accepts mail from outside **to** outside addresses is an open relay. Spammers abuse it, and it lets you send convincing phishing from the target's own server. Test with `nmap --script smtp-open-relay -p25`.

### Mail headers

Read **Received:** lines from the **bottom up**. The bottom one is the first hop. Headers often leak internal hostnames, IP addresses and mail server versions.
