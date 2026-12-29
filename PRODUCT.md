# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are badminton players organizing paid match sessions. They need to record court and shuttle costs, track the players in a session, and share a clear settlement summary.

## Product Purpose

ShuttleSplit makes match-day costs easy to calculate and settle. It tracks court booking details, shuttle usage, participants, payment status, and each player's share.

## Positioning

ShuttleSplit combines court-fee calculation, shuttlecock usage, participant tracking, and a copy-ready session summary in one workflow built around the realities of a badminton group.

## Operating Context

Users organize sessions around a venue, court number, date, time, duration, and court rental cost. They may add guest players, including substitutes, and record a shuttle tube grade, tube price, and shuttles used. Sessions are viewed and managed from a personal dashboard, filtered by venue or payment status, and shared after settlement details are set.

## Capabilities and Constraints

- User sign-in and authenticated session management.
- Create, edit, and delete badminton sessions.
- Record court details, court duration, court cost, shuttle type, tube price, and shuttle count.
- Add the signed-in host and guest players with optional phone numbers.
- Split the court and shuttle total across session participants.
- Track whether each participant has paid.
- Dashboard summaries for upcoming sessions, outstanding payments, and shuttle usage.
- Filter and sort sessions by recency, payment status, or total price.
- Generate and copy a shareable match summary.
- Costs are represented in Malaysian ringgit (RM).
- The existing interface is a responsive Next.js web application.

## Brand Commitments

The confirmed product name is ShuttleSplit. Existing copy and assets use badminton and shuttlecock imagery. The current voice should remain concise and practical, with a match-day tone and a copy-and-share workflow. The user confirmed that no additional binding constraints were identified beyond the existing branding and sharing workflow.

## Evidence on Hand

- The public landing page describes court-fee calculation, shuttle tracking, and shareable match summaries in `app/page.tsx`.
- Session creation is implemented in `app/session/new/page.tsx`, `app/_components/SessionForm.tsx`, and `app/_components/PriceSplit.tsx`.
- Session storage and validation are implemented in `app/actions/sessions.ts`.
- The dashboard and its filtering, sorting, payment, and usage summaries are implemented in `app/dashboard/page.tsx`.
- Existing icon assets include badminton and shuttlecock imagery in `public/icons/`.
- No testimonials, verified claims, or external deployment evidence are confirmed.

## Product Principles

- Reduce match-day math and awkward settlement conversations.
- Keep court, shuttle, and participant information together.
- Make each participant's share and payment state visible.
- Favor practical workflows over unnecessary configuration.
- Preserve copy-ready summaries for fast sharing.
