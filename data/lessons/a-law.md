## Law and compliance

The syllabus names four UK Acts. Questions test **where the line is**: what turns a test into an offence, and whose permission counts.

### Computer Misuse Act 1990 (as amended)

| Section | Offence | Max sentence |
| --- | --- | --- |
| s1 | Unauthorised access to computer material | 2 years |
| s2 | Unauthorised access with intent to commit further offences | 5 years |
| s3 | Unauthorised acts with intent to impair, or reckless as to impairing, a computer | 10 years |
| s3ZA | Unauthorised acts causing serious damage (added by the Serious Crime Act 2015) | 14 years, or life |
| s3A | Making, supplying or obtaining articles (tools) for CMA offences | 2 years |

The key word in every offence is **unauthorised**. Written authorisation from the owner is your defence.

> Your course notes call the tools offence "s3ZA" in places. The tools offence is **s3A**, added by the Police and Justice Act 2006. s3ZA is the serious damage offence added in 2015. Your Module A slides have it right.

### Police and Justice Act 2006

It **amended** the CMA, it did not replace it:

1. Raised the s1 maximum from 6 months to **2 years**.
2. Rewrote s3 from "modification" to **impairment**, which clearly covers denial of service.
3. Added **s3A**, the tools offence. Your toolkit is dual-use, so keep it on controlled kit and be able to show a legitimate purpose.

### Human Rights Act 1998

**Article 8** is the right to respect for private and family life, home and correspondence. It bites on social engineering, reading staff mailboxes, capturing traffic and OSINT on named staff. Interference must be lawful, necessary and proportionate, so the client authorises it and you take only what the objective needs.

### Data Protection Act

- The syllabus names the **Data Protection Act 1998** (eight principles). Today the law is **UK GDPR and the Data Protection Act 2018**. Know both names.
- When you touch personal data, you are processing it for the client. Take only what proves the finding, redact screenshots, encrypt, and destroy at the end.
- If you lose client data, you become the breach the client may have to report to the ICO.

Related but not on the syllabus line: interception law (RIPA 2000, now mostly the Investigatory Powers Act 2016).

### Who can actually say yes?

- **The asset owner**, in writing, someone with the authority to grant it. An IT admin's email is not enough.
- **Third parties** own part of the stack: cloud, hosting, MSPs, ISPs. Their permission is a **separate** consent.
- **Sector schemes:** NCSC CHECK for government, CBEST for finance, PCI DSS for payments.

The authorisation letter names targets, dates and windows, permitted techniques, source IPs, tester names, emergency contacts, and the signatory and their authority.
