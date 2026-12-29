## 2026-12-27 · ShuttleSplit is framed as a match-day utility
- Decided by: Copilot, default
- Why: The stated job is to create badminton sessions, track players and shuttle usage, mark payments, and share a settlement summary. A utility-first stance keeps the work focused on that task and on organizer-controlled sharing.
- Rejected: Engagement-led prompts or pressure to share; they are unnecessary to complete the settlement workflow.
- Rests on: The user's `/intent` description and [PRODUCT.md](./PRODUCT.md).

## 2026-12-27 · Continued voluntary use is the business outcome
- Decided by: User
- Why: The user confirmed that continued voluntary use by badminton groups is the intended business outcome.
- Rejected: None.
- Rests on: The user's `/intent` description and clarification.

## 2026-12-27 · The project context is the deliverable for this request
- Decided by: Copilot, default
- Why: The `/intent` request establishes shared context for future UX work; it does not call for a new flow, assessment, or interface.
- Rejected: Additional UX artifacts not called for by the request.
- Rests on: The user's `/intent` invocation and product description.

## 2026-12-27 · Authenticated views were reviewed from source
- Decided by: Copilot
- Why: The shared browser was signed out and had no sample session, so the dashboard, edit form, and receipt could not be exercised against authenticated data.
- Rejected: Creating account or session data without the user's authorization.
- Rests on: Browser route inspection and source review of [app/dashboard/page.tsx](./app/dashboard/page.tsx), [app/session/[id]/edit/page.tsx](./app/session/[id]/edit/page.tsx), and [app/session/[id]/page.tsx](./app/session/[id]/page.tsx).

## 2026-12-27 · New sessions start with one shuttle recorded
- Decided by: User
- Why: The user chose to keep the current initial count of one.
- Rejected: Starting at zero until shuttle usage is recorded.
- Rests on: The user's clarification and [app/session/new/page.tsx](./app/session/new/page.tsx).
