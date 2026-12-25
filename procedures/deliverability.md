# Email deliverability

For outreach you send from the person's own mailbox; LinkedIn has its own [daily limits](sending.md#daily-linkedin-limits-strongly-suggested). It adds to [sending safely](sending.md) and [batch approval](batch-approval.md) and relaxes neither. Nothing here guarantees that mail reaches the inbox.

## Volume and spacing

The numbers are cautious starting points of ours, not any provider's limits or promises. A provider's maximum is not a target.

- Start with about 10 outreach emails a day or fewer, follow-ups included, especially from a new or rarely used address or domain.
- If replies are normal and nothing below goes wrong, add about 5 a day each week. Stay at about 30 a day or fewer.
- Send few follow-ups.
- Keep the gaps in [sending safely](sending.md#pace). Do not send a whole day's mail in one burst where you can avoid it.
- Put into a batch only what fits today's volume.

## The message

- Plain text, written for that person, with a true reason for writing. Do not send near-identical copies to many people.
- A truthful sender and subject line.
- At most one link, only if it helps, shown as the real address. No link shorteners, tracking pixels, click tracking or hidden text. Leave attachments out of a first email.
- Give an easy way to say no, such as "reply and I will not write again".

## Addresses, bounces and opt-outs

- Use addresses you found at a source you can name or that the person already has. Do not guess address patterns or use bought lists.
- A hard bounce (the address does not exist) means never send there again. If several messages bounce or are refused, stop the batch and tell the person.
- Honour an opt-out as soon as you see it, and keep a do-not-contact list so it holds in later batches.
- Follow the anti-spam law that applies to the recipient; see [finding contacts](finding-contacts.md). For commercial email, Canada's anti-spam law (CASL) generally also requires consent (express or implied), identifying the sender with a contact address, and a way to unsubscribe that is honoured within 10 business days. This is not legal advice.

## Own domain

If the person sends from their own domain, ask them or their email administrator to check that SPF, DKIM and DMARC are set up using their email provider's instructions, and that a test message passes. You do not change DNS yourself. Free mailbox addresses have no records for them to set.

## Watch for trouble

Before each batch, look for bounces, provider warnings or sending blocks, spam complaints, "stop" replies and, if the person tells you, test messages landing in spam. On any warning, block or complaint, or a jump in bounces, stop sending, tell the person and find the cause. Resume only when they say so, at a lower volume. Check the provider's current sender rules instead of relying on memory.
