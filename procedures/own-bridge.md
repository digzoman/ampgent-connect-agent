# Build your own click-to-send bridge

For the free skill, when copying and pasting each message gets slow. This repository does not ship a bridge. You can build a small one for your person, on their own computer or phone. It gets an approved message ready, and **the person presses Send**.

## What it does

Show the approved drafts as a short list, one button each. A single local web page is enough.

- **WhatsApp:** the button opens `https://wa.me/NUMBER?text=TEXT`. NUMBER is the international number, digits only. TEXT is the approved message, URL-encoded. WhatsApp opens the chat with the text filled in.
- **LinkedIn:** the button copies the approved text and opens the person's profile. They paste it and press Send.

## Rules

- It never presses Send, clicks inside WhatsApp or LinkedIn, reads their pages or runs on a schedule.
- Keep numbers, names and drafts on the person's own device. Never put them in this repository or a public page.
- Before showing an item, check for a new reply, an opt-out or the same message already sent ([sending safely](sending.md#before-each-send)).
- Stay within the free pace for the channel: [LinkedIn](sending.md#daily-linkedin-limits-strongly-suggested) (up to 5 connection requests and 10 messages a day) or [WhatsApp](sending.md#whatsapp-limits-strongly-suggested). The person approves each message, one at a time, and presses Send themselves.
- Opening a chat is not sending. Record a message as sent only when the person says they sent it.
