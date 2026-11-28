# PIKK Launch — Out of Test Mode

[Published PIKK app](https://scrubdup.github.io/pikk-app/#/home)

Finish the features in the current build. Use the restored layout, colors, navigation, and pressed-button behavior as the visual baseline. On the previous live check, Profile displayed “Backend account service connected,” while Payments, Live, and Match Up still showed demo behavior. An account service indicator is a starting point for testing. Mark a feature **Passed** only after its checks succeed on the published PIKK link.

## 1. Accounts and production backend

- [ ] Verify production API health, database binding and migrations, and configuration for the published frontend. Keep production secrets on the server and keep test data separate from real account data.
- [ ] Verify signup, email verification, login, logout, /auth/me, password recovery, and secure cookie sessions from the published origin. Test permissions for members, creators, artists, streamers, sellers, and staff where those roles are enabled.
- [ ] Connect profiles, posts, following, messages, communities, and notifications to shared production data. Verify user permissions and privacy before enabling each feature.
- [ ] Run durable background jobs, monitoring, backups, and a recovery exercise. Check that interrupted jobs can retry without duplicating records or resetting timers.

**Pass on PIKK:** Two accounts sign up and verify email, exchange a message across devices, and see their data after a fresh login. Logging out ends the session. Restore a backup in an isolated environment and confirm monitoring alerts reach the operator.

## 2. Broadcast, automatic matching, and contests

| System | What it needs to do | What counts as passed on the PIKK link |
|---|---|---|
| PIKK Broadcast | Accept one creator stream and relay it to PIKK Live and selected destinations. Build, authorize, and check each connector independently. Show live, disconnected, and reconnecting status. Allow a destination to fail while the others keep streaming. | A creator starts one real stream. A second account watches and chats on PIKK. A viewer confirms playback on each enabled destination. Simulate a dropped destination and verify the others stay live. |
| PIKK Match Up | Verify 18+ eligibility before queueing. Match available people into a private video session with a shared countdown. Skip or timeout ends the session and automatically queues the user for the next eligible match. Added time updates both screens. Block prevents future pairings and report creates a moderation case. | Real users connect. Skip and timeout each move to the next available person or show a waiting state. Both screens show the added time. A blocked person never returns as a match. |
| Dating | Store profiles, preferences, and likes. Verify age before discovery. A mutual like creates one shared match and opens messaging under the dating rules. Enforce blocks in discovery and messaging. | Two verified adults like each other and see the same match. They can exchange a message. Blocking cuts off contact and discovery. |
| Twerk Contest | Run the Solo and Battle contestant queues. Use a server-controlled 30-second round clock and automatically switch the stage to the next ready contestant. Handle no-shows, prevent duplicate votes, publish results, and save timestamps for moderation review. Let hosts pause, skip, or stop rounds. | Three contestants rotate automatically. Viewers see the same timer, contestant, vote result, and next turn, including after refresh. Verify host controls, a no-show, and a duplicate vote. |
| Live Battles and Roast Arena | Send and accept an in-live challenge, run a one-minute battle, and count eligible votes or confirmed gifts according to the rules. Publish results, expire the champion badge and winners scroll after 24 hours, and update weekly top gifters. | Both hosts and viewers see the same clock, score, and result. Reconnecting preserves the round. A repeated gift confirmation counts once. Expiration and weekly totals update automatically. |

**Connector checklist:** [ ] PIKK Live  [ ] YouTube Live  [ ] Twitch  [ ] Kick  [ ] TikTok LIVE  [ ] Instagram Live  [ ] Facebook Live

For each destination, record the connected account, its authorization status, observed playback, disconnect and reconnect behavior, and evidence from the test. Keep destinations awaiting access marked Coming Soon.

## 3. Shop, payments, and creator earnings

- [ ] Choose Stripe or PayPal for the first production payment flow. Verify confirmed payments, refunds, creator payouts, and reconciliation before enabling money features. Use server-side payment confirmation and make repeated provider notifications safe.
- [ ] Finish PIKK Shop and creator selling. Handle seller approval, listings, inventory, checkout, orders, and fulfillment. Add shipping, tracking, and returns for physical merch. Deliver music, beats, and other digital purchases securely through the buyer’s purchase library. Preserve the existing Foreign X-Change merchant checkout while verifying PIKK’s in-app flow.
- [ ] Replace demo balances with a server-side transaction record for coins, gifts, tips, donations, subscriptions, fees, creator splits, refunds, and payouts. Show consistent transaction and earnings history for buyers, sellers, and support.
- [ ] Update donation goal bars, shareable goal links, pinned donor messages, and subscriber alerts after confirmed events. Verify pin expiry and that repeated notifications don’t duplicate credits or alerts.

**Pass on PIKK:** A buyer completes an order and receives a receipt plus tracking or digital access. The seller sees the order and correct earnings. A refund updates the order and balances. A confirmed donation updates the proper goal and alert once. Verify a creator payout and reconcile it with the earnings record.

## 4. Discovery, media, and community

- [ ] Connect Explore and City Connect to real posts, profiles, active rooms, and online presence. Show real city and state counts. Update Home rankings and featured activity from actual engagement.
- [ ] Run the 24/7 Viral Live playlist using eligible content from clips, photos, and music. Advance when an item ends or is removed, and recover after interruptions.
- [ ] Test the PIKK music player and official video links. Verify access to uploads and purchased media. Any visible stories, community rooms, and games intended for release need published checks for the functions they advertise. Keep preview-only items labeled Coming Soon.

**Pass on PIKK:** A real room appears in the right city and counts change when it closes. Two accounts see the same shared activity. Viral Live advances without manual input. Authorized buyers can access purchased files from a second device.

## 5. Shared systems and operator tools

| System | Production work and verification |
|---|---|
| Engine / Backend Operations | Run real-time events, timers, and scheduled jobs. Keep round state on the server. Verify reconnects, refreshes, restarts, and retries preserve the correct queue, timer, and results. |
| Vault | Store uploads, purchases, and moderation clips. Verify access checks for each file type and enforce permissions when links are opened directly. |
| Shield and Trust & Safety | Enforce blocks, flag spam and suspicious activity, and route reports to human review. Test evidence timestamps, moderation actions, appeals, and staff controls to stop a stream or remove a contestant. |
| Master Mind and PIKK Supervisor | Surface failed streams, stuck rounds, payment errors, moderation reports, and published test results. Verify authorized staff can pause a feature, retry a failed job, and trace the action. |
| AI Support and Revenue Dashboard | Use real ticket, order, and payout records. Verify support can trace a purchase with appropriate access. Reconcile gross receipts, refunds, fees, and creator earnings against the transaction record. |

## Build order and release decision

1. **Accounts and shared data.** Prove the full account flow and two-device messaging on the published build.
2. **Real PIKK Live and one external connector.** Prove real playback and chat, then verify the other connectors separately.
3. **Automatic rotation and results.** Prove Match Up rematching, Twerk Contest rotation, and Battles scoring and expiration. Verify moderation before enabling public rooms.
4. **Checkout and fulfillment.** This can move alongside streaming once accounts and records are ready. Prove one order and refund before activating the wider wallet, gifts, subscriptions, or payouts.
5. **Pilot and publish.** Finalize Terms, Privacy Policy, and community guidelines. Run the published release with the planned 20–50 testers. Check the restored visual baseline on mobile and desktop. Replace demo activity with real data or an empty state. Enable only features that pass. Remove the global Test Mode message when the enabled experience is production-ready and any remaining previews are clearly marked Coming Soon.

For each pass, record the production build, exact route, date, tester, result, and evidence. Use **Pending**, **Blocked**, or **Passed on published PIKK**. A local test or merged commit can support the record. The published pass check determines release status.
