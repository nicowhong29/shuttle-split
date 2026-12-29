## State Inventory

| Screen / condition | What the user sees and can do | Recovery / progress | Recommended message or change | Severity |
|---|---|---|---|---|
| Dashboard, receipt, or edit page fails while loading server data | The app has a global “Preparing your shuttle...” spinner, but there is no `app/**/error.tsx` boundary for a failed database request. | No in-page retry or route-specific recovery is defined. | Add route error states with a Retry action and a safe route back to the dashboard. Keep the existing full-page loader for short waits; for waits over 10 seconds, replace it with a clear “taking longer than usual” message. | Major |
| Session create/edit receives a server-side validation error | [app/_components/SessionForm.tsx](./app/_components/SessionForm.tsx) shows a general “Check the session details and try again.” alert above the form. The user's values remain in the form. | The user can retry, but has to inspect every field to find the invalid value. | Return field-specific validation errors, show each beside its input, and focus the first invalid field. Preserve all entered values. | Minor |
| Help request is submitted | [app/_components/HelpForm.tsx](./app/_components/HelpForm.tsx) submits to a server action without a pending, success, or error state. | The user has no confirmation or in-page retry guidance. | Show pending feedback immediately; on success confirm receipt, and on failure retain the form values and offer retry. | Minor |
| A session has no participants in stored data | Normal create/edit validation requires at least two players, but a legacy or partial record can still reach the receipt. [app/session/[id]/page.tsx](./app/session/[id]/page.tsx) treats `0 of 0` as “All Paid!”; [app/_components/PriceSplit.tsx](./app/_components/PriceSplit.tsx) divides by the participant count without a zero guard. | The receipt gives a false payment-success state; editing such a record cannot restore a host through the guest form. | Render an explicit no-players state, guard the share calculation, and provide a recovery path that restores the host before inviting guests. | Major |

## Edge Case Catalog

| Scenario | Current behavior | Change | Severity |
|---|---|---|---|
| New session with zero shuttles used | [app/session/new/page.tsx](./app/session/new/page.tsx) starts the counter at 1 (the user confirmed this default). The counter can be decremented to 0 and the server accepts zero, but tube price remains required. Editing a legacy zero-shuttle session with no stored tube price also blocks saving until a price is entered. | Allow saving without a tube price when usage is 0 and calculate zero shuttle cost; require a price if the count becomes positive. | Minor |
| Valid prices that produce half-sen costs | [app/_components/PriceSplit.tsx](./app/_components/PriceSplit.tsx) calculates with floating-point values and `toFixed(2)`, while [app/actions/sessions.ts](./app/actions/sessions.ts) rounds integer cents. In the browser, a RM20.02 tube and 3 shuttles showed `3 × RM1.67` with a RM5.00 total; the server calculation rounds the saved cost to RM5.01. | Use the same integer-cent calculation for the preview and save. Add boundary tests for half-sen values. | Major |
| Total is not evenly divisible among players | For RM100.00 split among 3 players, the preview says RM33.33 per person, while the saved shares are RM33.34, RM33.33, and RM33.33. The server assigns remainder cents to the earliest participant(s) in the submitted order. | Show actual per-player shares in the preview and make the remainder rule visible so the displayed split matches the stored amounts. | Major |
## Open Questions

None.
