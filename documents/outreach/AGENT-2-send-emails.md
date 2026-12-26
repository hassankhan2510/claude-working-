# Agent task 2: Set up and send the Cohort Zero sponsor emails

## Who you are working for
Cohort Zero (SMC-Private) Limited, Islamabad, Pakistan. Founder: Hassan Khan.
Sending account: **cohortzero.co@gmail.com** (Gmail / Google Workspace style limits apply).
Goal: ask AI startups to sponsor our 2027 AI hackathons with API credits. Every email is already written and personalised.

## Your input
File: `cohort-zero-sponsor-emails-READY.csv` (output of Agent task 1).
Columns: Priority, Company, Website, Email, FirstName, Contact, Where to find email, Subject, Body, Status, Confidence, Source, Notes.

## What to send
- Send ONLY rows where `Email` is filled and `Confidence` is `high`.
- Rows with `Confidence = medium`: do not send automatically. List them for Hassan to approve.
- Rows with `Confidence = none` or empty Email: skip.
- Send **Priority 1 rows first**, then Priority 2.

## How to build each email
- **To:** the `Email` column
- **From:** Hassan Khan <cohortzero.co@gmail.com>
- **Subject:** the `Subject` column, exactly as written
- **Body:** the `Body` column, with `{{FirstName}}` replaced by the `FirstName` column. If FirstName is empty, use `there`.
- Send as **plain text** (or very simple HTML with no images, no tracking pixels, no attachments, no links shorteners).
- Keep the line breaks exactly as in the Body.
- Do not add or remove any text, except the {{FirstName}} replacement.
- Before sending, check that no `{{` or `[` placeholder is left in the subject or body. If one is, skip that row and report it.

## Safety test (do this first)
1. Send ONE test email to cohortzero.co@gmail.com using row 1, so Hassan can check formatting.
2. Wait for Hassan's "OK" before sending anything else.

## Sending schedule (protects the Gmail account from spam flags)
- Maximum **25 emails per day**.
- Leave **2 to 4 minutes** (randomised) between emails.
- Send on weekdays, between **9:00 and 17:00 in the recipient's time zone** where possible (most are US or Europe). If unknown, send between 14:00 and 20:00 Pakistan time.
- Day 1: first 25 Priority 1 rows. Day 2: remaining Priority 1 rows. Days 3 to 4: Priority 2 rows.
- Stop immediately if 3 or more emails bounce in one day, and report to Hassan.

## Tracking
Update the `Status` column after each action:
- `sent YYYY-MM-DD`
- `bounced` (remove from all future sends)
- `replied` (stop all automation for this contact and alert Hassan)
- `opted out` (if they reply "no thanks" or similar: never contact again)
Add a column `Follow-up` with the date of the follow-up.

## Follow-up (one only)
- 6 days after the first email, if there is NO reply, send ONE follow-up in the same thread (reply to the original, keep the subject with "Re:").
- Follow-up text (replace {{FirstName}} and {{Company}}):

```
Hi {{FirstName}},

Just following up on my note about Cohort Zero's AI hackathons. Even a small pool of API credits for participants would make a big difference for our builders, and {{Company}} would get a dedicated challenge track in return.

Happy to share details whenever suits you.

Best,
Hassan Khan
Founder, Cohort Zero
```
- Never send more than one follow-up. Never follow up anyone who replied, bounced or opted out.

## When someone replies
- Do NOT answer automatically.
- Mark Status `replied`, and send Hassan a short alert: company, contact, a one-line summary of the reply (e.g. "interested, asks for deck", "offers $500 credits", "not now").

## Daily report to Hassan
- Sent today / total sent
- Bounces, replies, opt-outs
- Positive replies with what they offered
- Rows skipped and why

## Never do these
- Never send to unverified or guessed addresses.
- Never send more than 25 per day from this account.
- Never send the same email twice to the same person.
- Never change the email text beyond the {{FirstName}} replacement.
- Never reply to sponsors on Hassan's behalf.
