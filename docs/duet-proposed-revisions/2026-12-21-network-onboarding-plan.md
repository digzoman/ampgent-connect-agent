# Proposed: network onboarding plan in the skill

Status: proposed, for the skill (next version). Not built yet. Source: a call with the operator, Dec 21, 2026.

## Why
The operator: "We need to have a very clear onboarding plan for new users, and the set of basic tools that they need to connect with their network is the exact same thing that we need now." Every new owner should get the same instructions from the skill, so their agent can find who to reach out to.

## What the agent walks its owner through, in this order
1. WhatsApp: connect it. Bonus.
2. Email: connect Gmail and any other email addresses. This is the bare minimum, because the agent can go through it and find potential contacts.
3. Contacts, either way:
   - connect Google Contacts (simple), or
   - export the contact database (for example from Apple Contacts) and give it to the agent locally.
   Contacts stay with the owner's own agent; the server does not need the list.
4. LinkedIn: connect it. Bonus.

The agreed order is WhatsApp, email, contacts, LinkedIn ("kind of a toss up on the last two"). The agent should mark each step done or skipped, treat email as required, and keep going with whatever is connected.

## Risk notice (required)
Before connecting LinkedIn or WhatsApp for any automated use, the agent shows the owner plainly that automated use can get an account restricted, and only goes ahead once the owner has accepted. It should also appear in the terms of use.

## Done when
- The skill has an onboarding procedure with these four steps, the order above, and the risk notice.
- START-HERE and MUSE-QUICKSTART point new owners to it.
- A test covers the order, email as required, and the risk notice before LinkedIn or WhatsApp.
