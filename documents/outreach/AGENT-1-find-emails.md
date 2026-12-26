# Agent task 1: Find verified contact emails for 60 AI startups

## Who you are working for
Cohort Zero (SMC-Private) Limited, Islamabad, Pakistan. Founder: Hassan Khan. Sending address: cohortzero.co@gmail.com.
Cohort Zero is one of Pakistan's fastest-growing builder ecosystems (1,000+ students and young builders across 19+ cities). We are asking AI startups to sponsor our 2027 AI hackathons with API credits.

## Your input
File: `cohort-zero-sponsor-emails-mailmerge.csv` (60 rows, UTF-8, the Body column contains line breaks inside quotes).

Columns:
| Column | Meaning |
|---|---|
| Priority | `1 - send first` (30 emerging startups) or `2 - send later` (30 established companies) |
| Company | Company name |
| Website | Company domain, where known (may be empty) |
| Email | **EMPTY: you fill this** |
| FirstName | Contact's first name. Filled for most Priority 2 rows, **empty for Priority 1: you fill this** |
| Contact | Who to reach |
| Where to find email | Hint for where to look |
| Subject | Email subject (do not change) |
| Body | Email body with `{{FirstName}}` placeholder (do not change) |
| Status | Leave empty in this task |

## Your goal
For every row, find ONE verified email address for the right person, plus their first name.

### Who is the right person
- **Priority 1 (emerging startups):** the founder or CEO. Find founders on the company's Y Combinator page (ycombinator.com/companies/<company>), the company website, or LinkedIn. If there are several co-founders, choose the CEO.
- **Priority 2 (established companies):** do NOT use the CEO's personal address. Find, in this order:
  1. a partnerships, developer relations (DevRel), community or events email (e.g. `partnerships@`, `devrel@`, `community@`, `events@`)
  2. a named Developer Relations / Developer Advocate / Community lead
  3. only if neither exists, a general business contact (`hello@`, `contact@`)
  If you use a named person, put their first name in FirstName. If you use a team address, set FirstName to `there` (so the email reads "Hi there,").

## Strict rules
1. **Never guess an address.** Do not construct patterns like firstname@domain.com unless your verification tool confirms the address is valid (deliverable).
2. Every email must be **verified** with your email finder/verifier. Accept only `valid` / `deliverable`. Treat `accept-all`/`catch-all` as risky (see confidence below). Reject `invalid`, `unknown`, `disposable`.
3. Do not use personal Gmail/Hotmail addresses unless the founder publicly lists it as their business contact.
4. Check the person **currently** works at the company (title on LinkedIn or the company site).
5. If the Website column is empty, find the official domain first and fill it in.
6. Do not edit the Subject or Body columns. Do not change the row order.
7. Do not send any email in this task.

## Output
Return the same CSV, with:
- `Email` filled (or empty if not found)
- `FirstName` filled
- `Website` filled where it was empty
- three NEW columns added at the end:
  - `Confidence`: `high` (verified valid), `medium` (catch-all domain, but the address pattern is confirmed by a public source), `none` (not found)
  - `Source`: where you found or confirmed it (URL or tool name)
  - `Notes`: anything useful (e.g. "used DevRel lead instead of CEO", "company shut down", "acquired by X")

Save it as `cohort-zero-sponsor-emails-READY.csv`.

## Final summary to report
- Total rows: 60
- Emails found: high / medium / none counts
- List of companies with no email found, and why
- Any company that looks inactive, acquired or renamed
