# PIKK system implementation breakdown

Use this plan for the current PIKK layout and features. The earlier live check showed demo behavior in Live, Match Up, and Payments. Count a system as complete after its pass checks work on the [published PIKK app](https://scrubdup.github.io/pikk-app/#/home).

| System | What it needs to do | What counts as passed on your PIKK link |
|---|---|---|
| **PIKK Broadcast and platform connectors** | Receive one creator stream and send it to PIKK Live and selected destinations. Build and verify each connection separately for YouTube, Twitch, Kick, TikTok LIVE, Instagram Live, and Facebook Live. Show status per platform, reconnect when possible, and keep the other streams running if one destination fails. | A creator starts one broadcast. A viewer sees it on PIKK and the enabled destinations. The creator can see which destinations are live or disconnected. |
| **PIKK Match Up** | Put eligible 18+ users in a queue, pair two available people, start the video session, and run the countdown. Skip or timeout moves the user to the next available match automatically. Added time updates the shared countdown. Block prevents future pairing, and reports go to moderation. | Two real users connect. Skip ends the session and finds the next eligible person or shows that nobody is available. A blocked person never returns as a match. |
| **Dating** | Save profiles, preferences, and likes. Create a match on mutual interest and open messaging under the dating rules. Enforce age verification and blocks in discovery and messaging. | Two eligible adults like each other, see the same match on both devices, and can message each other. Blocking cuts off contact. |
| **Twerk Contest** | Manage Solo and Battle queues. A server-controlled 30-second clock ends the turn and switches the stage to the next ready contestant automatically. Handle no-shows, record votes, prevent duplicate voting, publish results, and save moderation timestamps. Let the host pause, skip, or stop a round. | Three contestants rotate automatically. Everyone sees the same clock, active contestant, and results, including after a refresh. |
| **Live Battles and Roast Arena** | Send and accept in-live challenges, run a one-minute battle clock, count eligible votes or gifts, and publish the result. Expire the champion badge and winners scroll after 24 hours and update weekly top gifters. | Both hosts and viewers see the same score and result. Reconnecting keeps the same clock. A repeated gift confirmation counts once. |
| **PIKK Shop and creator selling** | Handle seller approval, listings, inventory, checkout, orders, and fulfillment. Support shipping and returns for merch, and secure delivery and a purchase library for music, beats, and other digital purchases. Keep Foreign X-Change merchant-site checkout working while PIKK’s in-app shop is being verified. | A buyer places an order and the seller sees it. The buyer receives tracking or access to the digital purchase. A refund updates the order and the seller’s earnings. |
| **Wallet, donations, and creator earnings** | Record confirmed payments, fees, creator splits, refunds, and payouts on the backend. Update donation goal bars, pinned donor messages, and subscriber alerts after confirmation. | One confirmed payment updates the buyer’s balance or purchase, the creator’s earnings, and the applicable goal or alert. A repeated payment notification produces one credit. |
| **Explore, City Connect, and 24/7 Viral Live** | Use real posts, profiles, active rooms, and online status for city search and counts. Refresh featured rankings from actual activity. Keep Viral Live running with eligible content and advance automatically when an item ends or is removed. | A real live room appears in the correct city and the count updates when it closes. Featured activity reflects actual data and Viral Live advances automatically. |

## Shared systems

- **Engine / Backend Operations** runs accounts, the database, real-time updates, and scheduled jobs. Match Up, Twerk Contest, and Battles can share server-side timers and events, with separate expiry rules.
- **Vault** stores uploads, purchased files, and moderation clips. It checks who can view or download each item.
- **Shield and Trust & Safety** enforce blocks, flag spam or suspicious voting, and route reports to human review. Moderators can stop streams or remove contestants.
- **Master Mind and PIKK Supervisor** surface failed streams, stuck rounds, payment errors, moderation reports, and published pass results. Authorized staff can pause a feature or retry a failed job.
- **AI Support and Revenue Dashboard** use real tickets, orders, and payout records to trace purchases and show receipts, refunds, and creator earnings.

## Build order

1. Finish real accounts and shared data.
2. Prove one real PIKK Live broadcast and one external destination. Verify the remaining connectors individually.
3. Finish automatic rematching, automatic contest rotation, and automatic battle results on that live foundation.
4. In parallel, connect the chosen payment provider and prove a complete shop order and refund before turning on the remaining money features.

See the included **PIKK Launch Checklist** for release gates and **PIKK Bots and Jobs** for ownership and verification.
