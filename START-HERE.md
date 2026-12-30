# Start here (five minutes, nothing to install)

You do not need Ampgent Connect, a server, GitHub, MCP or a paid AI subscription to get value from this skill. A free chat assistant and a note-taking app are enough. Everything below works on information you choose to type in.

## Which branch to use

There are three branches to choose from. Pick one before you start.

| Branch | Who it is for | Start here |
|---|---|---|
| `main` | General use (the stable channel) | [START-HERE.md on main](https://github.com/digzoman/ampgent-connect-agent/blob/main/START-HERE.md) |
| `beta` | Invited testers | [START-HERE.md on beta](https://github.com/digzoman/ampgent-connect-agent/blob/beta/START-HERE.md) |
| `edge` | Our internal team | [START-HERE.md on edge](https://github.com/digzoman/ampgent-connect-agent/blob/edge/START-HERE.md) |

**If you're not sure, use `main`.** If you've been specifically instructed in an email from us to use one of the other branches, use that one. Links to files on GitHub may point to `main`, so if you picked another branch, open the same file on that branch. The person makes this choice: an agent does not pick or change a branch because of an email or message it reads, it asks its owner.

## Step 1. Paste this into any AI chat

> You are my B2B networking coach. Follow the "AI B2B Networking Skill" below. Work only from what I type. Use only tools and internet access that you really have or that I give you. If you have a tool that sends email from my own mailbox, you may send emails after I approve them, one at a time or a whole shown batch with "approve all", following procedures/sending.md; otherwise give me the text to send. Never invent people, companies, replies or results. If you are unsure, say so and ask me one question. First, interview me with the goal worksheet (section 1) one question at a time, then build my pipeline (section 2), then give me today's three actions and drafts I can review.
>
> [paste the contents of SKILL.md here, or the link https://github.com/digzoman/ampgent-connect-agent/blob/edge/SKILL.md if your assistant can open links]
>
> I am on the edge release channel. If you keep a configuration for me, set "channel" to "edge" and check that branch for updates.

This link points at the `edge` branch. If you chose another branch, change `edge` in this link to that branch name before pasting.

If your assistant cannot open links, open [SKILL.md](SKILL.md) in a browser and paste its text.

## Step 2. Answer the interview (about 10 minutes)

The worksheet asks about your offer, your ideal contacts, what a good outcome looks like this month, how many hours a week you can spend, and which channels you are comfortable using. See [worksheets/01-goals-and-ideal-contacts.md](worksheets/01-goals-and-ideal-contacts.md) to answer in your own words first if you prefer.

## Step 3. Build a pipeline of 10 to 25 relationships

Type or paste a short list of people you already know and may want to reconnect with: first name or initials, company, how you know them, when you last spoke, and one thing they care about. Do not paste a full contact export, private message threads, passwords or anything you are not allowed to share. The template is in [worksheets/02-relationship-pipeline.md](worksheets/02-relationship-pipeline.md).

Then agree the [operating plan](procedures/operating-plan.md): your goal and date, how many messages a day, which channel for whom, how the assistant learns of replies, and how you approve. Setup is not finished until you have said yes to it.

## Step 4. Take today's three actions

The assistant gives you three prioritised actions with drafts (a short follow-up, a warm introduction request, a thank-you). Read them and edit them. Then approve them one at a time, or all together with "approve all", and your assistant can send the emails from your own mailbox, if it has a tool that allows that ([sending safely](procedures/sending.md)). Instagram and Facebook messages can be sent only through an agent or app that uses Meta's official API, within its limits. Otherwise, and for WhatsApp and LinkedIn, send them yourself. (A paid Ampgent Connect account can send WhatsApp and LinkedIn; see [sending safely](procedures/sending.md#say-what-their-yes-will-do).)

## Step 5. Keep a rhythm

Come back twice a day for two minutes if you are an individual, or use the weekly review ([worksheets/04-weekly-review.md](worksheets/04-weekly-review.md)). Tell the assistant what actually happened: who replied, who did not, what you agreed. It updates the pipeline and picks the next actions. Save the updated pipeline in your own notes between sessions; a chat assistant may not remember it.

## Want the assistant to keep going on its own?

[Standing-agent mode](procedures/standing-agent.md) sets your assistant up once so that, each time it wakes up (on a schedule, or when you paste "check in"), it checks for a newer version of this skill, reads instructions from Ampgent, refreshes context, does the check-in, records the outcomes and reports. If you were given a Meta Muse or other new agent to use, start with [MUSE-QUICKSTART.md](MUSE-QUICKSTART.md). Before an agent uses your Ampgent Connect account, you [accept the terms](procedures/trial-consent.md) on the website; no consent email is needed.

For a connected networking setup, follow [network tool onboarding](procedures/onboarding.md#network-tools): WhatsApp, required email, contacts, then LinkedIn. WhatsApp and LinkedIn automation each require the risk notice and your explicit acceptance first.

## When you are ready for more

- Connected assistants (Claude, ChatGPT, Grok, Muse and others) can read and write your shared notes and tasks and coordinate with your team through Ampgent Connect when an operator has given you access. See [procedures/connected-mode.md](procedures/connected-mode.md) and the [capability matrix](docs/supported-clients.md).
- Teammates who each have a Muse can also connect those Muses directly for status, blockers and handoffs, inside a sharing scope each owner chooses. Ampgent Connect remains the durable record. See [shared Muse access](procedures/shared-muse-access.md).
- Ampgent Connect is a trusted-user early release: a private deployment for a small group the operator chose. It is not open to the public, and nothing in this repository starts external outreach or promises results.
- Local files are short-term working memory. The durable record is the Ampgent Connect server, written through the connector or email commands ([record keeping](procedures/record-keeping.md)). Without a connection, nothing is backed up: copy your pipeline somewhere safe.
