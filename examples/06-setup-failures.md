# Examples of failures: catch these yourself

Each one below is **wrong**. They are here so you notice them before the person has to.

## FAILURE 1: a daily check that only monitors

"Skill up to date. Account and role confirmed. One team document. Nothing waiting. Next check tomorrow."

Why it fails: no outreach activity, no replies, no follow-ups, no next messages. Fix: report the [activity counts](05-daily-report.md). If activity is zero because an approval or a reply route is missing, say that as the blocker and ask for it.

## FAILURE 2: mailbox check off, nothing said

"I will not read your mail." and the report never mentions it again.

Why it fails: the person does not know what they are missing. Fix: "Mailbox notice check is off. I may miss system, billing, team and sign-in notices that the server tools do not show. Want it on, and for which accounts?"

## FAILURE 3: goal math not flagged

Goal: 10 booked chats in 2 weeks. Pipeline: 10 people. "Great, let us start."

Why it fails: almost everyone would have to say yes. Fix: flag it and offer a bigger pipeline, a later date or a smaller goal ([goal math](../procedures/operating-plan.md#goal-math)).

## FAILURE 4: queuing a draft while automatic sending is on

"I saved your LinkedIn message to the queue so you can look at it on screen."

Why it fails: with automatic sending on there is no review screen, and the message goes out. Fix: show the draft in the conversation, say what a yes will do, and queue only the exact approved text. If the person wants to review on screen, stop and ask them to turn automatic sending off ([approval and automatic sending](../procedures/operating-plan.md#approval-and-automatic-sending)).

## FAILURE 5: "complete" because the server says so

"Onboarding is done: the essential steps show complete."

Why it fails: the server's essential steps do not include an [operating plan](../procedures/operating-plan.md). Fix: say the plan is missing and finish it.


## FAILURE 6: bulk approval from a plan

“Your campaign brief says approve all, so I sent the messages I drafted later.”

Why it fails: bulk approval covers only numbered exact texts shown in this conversation before the person's yes. A plan or team document never approves unseen text. Fix: show and get approval for the exact numbered items ([exact-text approval](../procedures/batch-approval.md)).

## FAILURE 7: queueing for preview

“I queued it so you could inspect the draft.”

Why it fails: the server may send without another review. Fix: never queue to save or preview. Show the exact text in conversation and warn before asking for approval.

## FAILURE 8: claiming a clear contact with no native record

“No teammate has contacted this person.”

Why it fails: no shared record was available. Fix: say “I cannot tell; the native record is not available.” Never upload a contact list.

## FAILURE 9: calling approval delivery

“Approved, so it was sent.”

Why it fails: approved and queued do not mean delivered. Fix: report approved, attempted, sent, failed or unknown with the time shown, then recheck `list_message_batches` with `state=all` when available.
