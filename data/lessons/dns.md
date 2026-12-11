## DNS records and zone transfers

DNS runs on **port 53**. Queries use **UDP**. **Zone transfers use TCP.**

### Record types

| Record | Holds | Attacker value |
| --- | --- | --- |
| A | Hostname to IPv4 address | Target IPs |
| AAAA | Hostname to IPv6 address | IPv6 targets that may be less filtered |
| CNAME | Alias to another name | Hidden services, third-party hosting |
| MX | Mail servers, with priority | Mail servers to test |
| NS | Name servers for the zone | Who to try a zone transfer against |
| PTR | IP to hostname (reverse) | Hostnames for an IP range |
| SOA | Primary NS, admin email, serial, timers | Admin contact, primary server |
| TXT | Free text | SPF, verification tokens, sometimes notes |
| HINFO | Host CPU and OS | OS fingerprinting for free |
| SRV | Service locations | AD domain controllers (`_ldap._tcp`) |

### Zone transfer (AXFR)

A zone transfer copies every record in a zone. It should only be allowed to secondary name servers.

```
dig ns example.com
dig axfr @ns1.example.com example.com
host -l example.com ns1.example.com
nslookup
> server ns1.example.com
> ls -d example.com
```

### Other DNS recon

- **Reverse lookups** across a range: `dnsrecon -r 10.0.0.0/24`.
- **Brute forcing** subdomains: `dnsrecon -d example.com -t brt`.
- **Version** of BIND: `dig version.bind chaos txt @ns1.example.com`.
