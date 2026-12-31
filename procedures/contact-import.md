# Import and organise your contacts locally (optional)

For people who already have a contact list (an export from a phone, mail app, CRM or spreadsheet) and want a starting pipeline without typing 25 names by hand. It runs entirely on your own computer and never uploads anything.

When shared team lead tools are offered, the owner must explicitly approve sending exact selected rows to the server for a [dry-run preview](team-lead-lists.md#daily-check-in-and-local-spreadsheet-import). That check adds nothing and does not approve adding rows or sending messages. The owner separately approves exact rows for import after preview. This local script does not perform either server call, and the source file stays local.

**What it is:** a small Node.js script, [tools/contacts.mjs](../tools/contacts.mjs), with no dependencies and no network access. It reads one CSV file, cleans it, merges obvious duplicates, flags doubtful ones for you to check, guesses a category and a relationship stage, and writes a minimal pipeline you can paste into [worksheet 2](../worksheets/02-relationship-pipeline.md) or into your assistant.

**What it is not:** it does not create or sync Ampgent Connect accounts (contacts are people in your own address book, not Connect accounts), contact anyone, enrich data from the internet, or store anything. It cannot tell you who is worth knowing; it only organises what you give it.

## Steps

1. Export a CSV from your address book or CRM. Start with a small file (20 to 100 people) while you learn how it behaves.
2. Check you are allowed to process it. Your employer's or a client's contact data may not be yours to use. Do not use data you collected for another purpose.
3. Run it, writing the results **outside this repository** (or into an ignored folder such as `imports/`):

```bash
node tools/contacts.mjs import ~/Documents/my-contacts.csv --out ~/Documents/networking-import
```

The terminal prints counts only (rows, duplicates, flags, categories, stages), never names or addresses. Four files are written with owner-only permissions: `cleaned.csv`, `pipeline.md`, `duplicates.md` and `report.json`. It refuses to overwrite existing files unless you add `--force`, and refuses an output folder that would end up in a Git checkout of this repository.

4. Open `duplicates.md`. Rows listed under "Merged automatically" shared an email, or the same name plus the same company or phone number. Rows under "Please check by hand" share only a name or a phone number and were **not** merged. Fix your source file if needed and run again.
5. Open `pipeline.md`. It shows first name and last initial, company, category, stage, last contact and a suggested next step, ranked by priority. Emails and phone numbers are left out unless you pass `--details`. Paste only the rows you want into your assistant, and only what you are comfortable sharing with that assistant.
6. Pick the top three. Draft with [the skill](../SKILL.md) and send it yourself, or approve it for your assistant to send by email ([sending safely](sending.md)).

## How it decides (so you can overrule it)

- **Columns** are recognised by common names (Name, First Name, Email, Phone, Company, Job Title, Notes, Last Contacted, Tags). Use `--mapping '{"email":"Work Email"}'` when your headers differ.
- **Duplicates:** merged only when the email matches, or the normalised name matches together with the company (ignoring Inc, LLC, Ltd and similar) or the phone number. Name alone or phone alone is only suggested.
- **Categories** come from tags first, then job title, then notes, using plain keyword lists (client, prospect, partner, investor, recruiter, mentor, vendor, peer). The reason (where it matched and which word) is in the `category_reason` column of `cleaned.csv`; anything unmatched stays `uncategorized`. No AI guesses.
- **Stages** use the last contact date: `active` (30 days or less), `warm` (up to 180 days), `dormant` (more than 180 days), `new` (no usable date), `closed` (tagged or noted as do not contact, opted out or unsubscribed; these are never ranked or listed in the pipeline).
- **Dates** that could be day-first or month-first (like 06/07/2026) are refused and flagged rather than guessed. Future dates are refused.

## Safety

- **Spreadsheet formula injection:** cells that begin with `=`, `+`, `-`, `@`, a tab or a carriage return can run as formulas when opened in Excel or Sheets. The tool flags such rows (`formula_like`) and prefixes an apostrophe on every cell it writes, in the CSV and in the Markdown table. Phone numbers that start with `+` therefore show an apostrophe in some viewers; that is deliberate.
- **Limits:** at most 25 MB, 100,000 rows (enough for a full phone address book), 40 columns, 2,000 characters per field and 10 tags per contact; larger input is refused, overlong fields are truncated and flagged. Invisible and bidirectional control characters are removed.
- **Privacy:** the output contains personal data. Keep it out of Git, shared chats, tickets and screenshots. Delete the output folder when you are finished. The script never prints personal data to the terminal.
- **Respect opt-outs.** A `closed` contact stays closed until you decide otherwise.

## Relationship strength (optional)

`node tools/contacts.mjs strength history.csv` scores one relationship from a minimal CSV of `date,direction,type` (dates and direction only, never content) by recency, frequency and reciprocity. See [relationship strength](relationship-strength.md) for the rubric.

## Tests and fixtures

`tests/contacts.test.mjs` runs against a synthetic fixture (`tests/fixtures/contacts-synthetic.csv`, invented people and `example.test` addresses). Run `node --test tests/contacts.test.mjs`. The large-file test generates its synthetic data in memory; no big fixture is committed. Never add real contacts to the fixtures.
