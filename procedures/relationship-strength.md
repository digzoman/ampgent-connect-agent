# Relationship strength (dates and direction only)

A simple, explainable way to judge how warm a relationship is, using only **when** and **in which direction** you and the person were in touch. It never uses what was said.

## What goes in

A small CSV for one relationship with three columns and nothing else you care about:

```
date,direction,type
2026-12-08,both,meeting
2026-12-02,in,message
2026-11-20,out,email
```

- `date`: the day it happened (YYYY-MM-DD is safest).
- `direction`: `in` (they contacted you), `out` (you contacted them) or `both` (a meeting or call).
- `type`: `meeting`, `call`, `message`, `email` or `other`. Optional.

Export these from your calendar and messaging tools as dates only. If your export has subjects, bodies or addresses, remove those columns first. The helper ignores any other column and never copies it into its answer, but it is safer if it never sees them.

## The rubric (0 to 100)

| Part | Points | How it is worked out |
|---|---|---|
| Recency | 0 to 40 | Days since the last interaction: 14 or fewer = 40, 30 or fewer = 32, 90 or fewer = 20, 180 or fewer = 10, 365 or fewer = 4, older = 0 |
| Frequency | 0 to 30 | Number of different days with an interaction in the last 180 days: 0 = 0, 1 = 8, 2 to 3 = 16, 4 to 7 = 24, 8 or more = 30 |
| Reciprocity | 0 to 30 | Within the last 180 days, count what came in and what went out (a meeting or call counts as one of each). If both exist, 30 times the smaller count divided by the larger. If one side is zero, 0 |

Bands: **strong** 70 or more, **moderate** 40 to 69, **weak** 15 to 39, **faint** 1 to 14, **none** no history. If only one side has been active lately, the result also says so ("one way"): that is outreach, not yet a relationship.

## How to use it

- Run it locally: `node tools/contacts.mjs strength history.csv` prints the parts, the score, the band and counts of rows it skipped. Add `--now YYYY-MM-DD` to score as of a date.
- Use the band to choose the kind of next step, not to decide whether someone deserves attention: strong = move the shared work forward; moderate = keep it warm with something useful; weak or faint = a specific, low-pressure reconnect; one way = wait for them, or ask for a small reply.
- It does not know about a close friend you rarely write to, a long gap with a good reason, or someone who asked for space. You overrule it, and anyone marked do-not-contact stays closed whatever the score.
- It is a rule of thumb. Do not draw conclusions from a handful of rows, and do not share the history files. Only the band (for example "moderate") belongs in the pipeline or in a note.
