# ShuttleSplit

A responsive full-stack web app for badminton organizers to split court rental and shuttlecock costs, track who has paid, and share settlement receipts in Malaysian Ringgit (`RM`) — without the post-match math.

> Built for real match-day workflows: mobile-first controls, public no-login receipts, one-tap copy summaries for WhatsApp, and downloadable/printable PDF receipts.

---

## Features

- **Authentication & Accounts** — Email/password sign-up and sign-in, Google OAuth, forgot/reset password flows, and optional remembered email via [Hexclave](https://hexclave.com).
- **Session Creation & Editing** — Authenticated organizers can create and edit sessions with venue, court number, date, time (30-minute slots), duration, court rental fee, shuttle grade, tube price (12 shuttles/tube), shuttle count, and guest players (with optional contact/WhatsApp numbers).
- **Live Split Preview** — Real-time breakdown of court cost, shuttle cost, grand total, and per-player share as you adjust inputs or players.
- **Exact Server-Side Settlement Math** — Computes costs in integer sen (`cents`) using a single atomic PostgreSQL CTE and distributes remainder sen evenly across earliest participants so shares always sum to the exact total.
- **Dashboard & Insights** — Summary cards for upcoming sessions, outstanding unpaid balance, and total/most-used shuttles, plus venue-prioritizing filter, multi-mode sorting (`recent`, `unpaid`, `paid`, `price-asc`, `price-desc`), and URL-persisted pagination.
- **Public Receipt View (`/session/[id]`)** — Anyone with the session link can view the itemized receipt and payment status without signing in; organizers can toggle any player between **Paid** and **Unpaid** (with instant revalidation and undo support).
- **Shareable Summary & PDF Export** — Editable outgoing message pre-filled with venue, date, time, court, cost breakdown, per-player share, player list, and public receipt URL; **Copy Summary** works on both desktop and mobile (with manual-copy fallback), alongside client-side **Download PDF** and **Print Receipt** actions.
- **Help & Support** — Expandable FAQ plus a validated support form backed by a Server Action and Resend email delivery with pending, success, and error-recovery states.
- **Accessibility** — Explicit label-to-input associations, native `<dialog>` modal semantics with focus entry/trapping/`Escape` dismissal/focus return for adding guests, and live status/alert announcements for forms and payment actions.

---

## Tech Stack

| Layer               | Technology                                                  | Role in ShuttleSplit                                                                    |
| ------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Framework           | **Next.js 16** (App Router)                                 | Server Components, Server Actions, routing, metadata, and `headers()` URL generation    |
| UI & Language       | **React 19**, **TypeScript 5**                              | Component architecture, strict typing, transitions, and client-side interactivity       |
| Styling             | **Tailwind CSS 4**, `next/font` (**Plus Jakarta Sans**)     | Responsive mobile-first layout, custom theme tokens, and typography                     |
| Auth                | **Hexclave** (`@hexclave/next`, `@hexclave/cli`)            | Session management, email/password auth, Google OAuth, and password reset flows         |
| Database            | **Neon Serverless PostgreSQL** (`@neondatabase/serverless`) | Parameterized SQL queries, atomic CTE writes, and `jsonb_to_recordset` batch updates    |
| PDF Generation      | **`@react-pdf/renderer`**                                   | Dynamically imported client-side PDF generation for downloadable and printable receipts |
| Email               | **Resend**                                                  | Support form email delivery via Next.js Server Action                                   |
| Icons & UI Feedback | **Lucide React**, **Sonner**                                | UI iconography and toast notifications on auth recovery screens                         |
| Code Quality        | **ESLint 9** (`eslint-config-next`)                         | Static linting for Next.js and TypeScript                                               |

---

## Routes

| Route                  | Access                                                      | Description                                                                           |
| ---------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `/`                    | Public (redirects signed-in users to `/dashboard`)          | Landing page with concrete RM split example and feature highlights                    |
| `/auth`                | Public                                                      | Tabbed Log in / Sign up screen with Google OAuth                                      |
| `/auth/forgotpassword` | Public                                                      | Request a password reset link                                                         |
| `/auth/passwordreset`  | Public                                                      | Reset password from recovery link                                                     |
| `/dashboard`           | Protected                                                   | Summary metrics, venue prioritization, sort controls, and paginated session cards     |
| `/session/new`         | Protected (redirects signed-out users to `/auth?tab=login`) | Create a new badminton session with live split preview                                |
| `/session/[id]`        | Public (payment toggle & edit scoped to organizer)          | Shareable receipt, payment status tracker, outgoing message preview, PDF export/print |
| `/session/[id]/edit`   | Protected (organizer only)                                  | Edit session details, shuttle usage, and participant list                             |
| `/help`                | Public                                                      | FAQ and contact support form                                                          |

---

## Project Structure

```text
app/
├── _components/          # Reusable UI & interactive client components
│   ├── AddGuest.tsx      # Accessible native <dialog> for adding guest players
│   ├── AuthCard.tsx      # Login / Sign-up / OAuth card
│   ├── Details.tsx       # Dashboard session card
│   ├── DownloadReceiptButton.tsx  # PDF download & print trigger (@react-pdf/renderer)
│   ├── EditSessionFormClient.tsx  # Client state wrapper for editing sessions
│   ├── FilterSection.tsx # Venue prioritization & sort controls synced to URL params
│   ├── HelpForm.tsx      # Support form with pending/success/error states
│   ├── NewSessionFormClient.tsx   # Client state wrapper for creating sessions
│   ├── Pagination.tsx    # URL-aware pagination preserving sort and venue state
│   ├── PlayersPlaying.tsx# Participant row with live Paid/Unpaid toggle
│   ├── PriceSplit.tsx    # Live cost breakdown & sticky mobile submit bar
│   ├── SessionForm.tsx   # Shared create/edit session form
│   ├── Whatsapp.tsx      # Editable summary preview & copy/share controls
│   └── useSessionSubmit.ts        # Shared validation & submit state hook
├── actions/
│   ├── auth.ts           # Display name & remembered email cookie helpers
│   └── sessions.ts       # Server Actions: createSession, updateSession, setParticipantPaid
├── auth/                 # Login, signup, forgot-password, and reset-password pages
├── dashboard/            # Protected organizer dashboard
├── help/                 # Public FAQ & support page
├── hexclave/             # Hexclave client & server app configuration
├── lib/
│   └── db.ts             # Neon serverless SQL client
├── session/
│   ├── new/              # Protected create-session route
│   └── [id]/             # Public receipt page & protected edit route
└── support/
    └── actions.ts        # Server Action sending support emails via Resend
```

---

## Engineering Highlights

- **Atomic PostgreSQL CTE Writes:** `createSession` and `updateSession` in [app/actions/sessions.ts](./app/actions/sessions.ts) update both `sessions` and `session_participants` in a single SQL statement using `jsonb_to_recordset`, guarding against cross-session participant IDs and checking organizer ownership on every mutation.
- **Exact Integer-Sen Splitting:** Costs are converted to integer cents (`sen`) before division, and remainder cents are distributed across participants rather than rounding each player independently.
- **Defense-in-Depth Auth Gating:** Protected pages (`/dashboard`, `/session/new`, `/session/[id]/edit`) redirect unauthenticated users on the server, while every mutating Server Action re-verifies `hexclaveServerApp.getUser()` and ownership (`organizer_id = user.id`).
- **On-Demand PDF Bundle:** `@react-pdf/renderer` is dynamically imported only when a user clicks **Download PDF** or **Print Receipt**, keeping the initial page bundle lighter.
- **Zero-Hardcode Receipt Links:** Public receipt URLs in outgoing summaries are constructed on the server from request headers (`x-forwarded-host` / `host` and `x-forwarded-proto`), working seamlessly across local dev, previews, and custom domains.

---

## Getting Started

### Prerequisites

- Node.js 20+
- A [Neon](https://neon.tech) PostgreSQL database
- A [Hexclave](https://hexclave.com) project (wrapped by `hexclave dev`)
- A [Resend](https://resend.com) API key (optional — only needed for the support contact form)

### Environment Variables

Create a `.env.local` file in the project root with:

```bash
DATABASE_URL=your_neon_postgresql_connection_string
RESEND_API_KEY=your_resend_api_key
```

> Configure Hexclave authentication via `hexclave.config.ts` and the Hexclave CLI environment (which `npm run dev` loads automatically).

### Database Tables

The app expects two PostgreSQL tables matching the columns queried in [app/actions/sessions.ts](./app/actions/sessions.ts) and [app/dashboard/page.tsx](./app/dashboard/page.tsx):

- `sessions`: `id` (uuid), `organizer_id`, `venue_name`, `court_number`, `court_time`, `session_date`, `court_cost`, `court_duration`, `shuttle_type`, `tube_price`, `shuttles_used`, `shuttle_cost`, `total_cost`
- `session_participants`: `id` (uuid), `session_id` (uuid FK → `sessions.id`), `name`, `amount_owed`, `has_paid`, `phone_number`

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command             | Description                                        |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Starts Hexclave dev wrapper and Next.js dev server |
| `npm run dev:inner` | Starts Next.js dev server directly                 |
| `npm run build`     | Builds the production application                  |
| `npm run start`     | Runs the production server                         |
| `npm run lint`      | Runs ESLint across the repository                  |

---

## Planned Improvements

- Delete session action with confirmation dialog
- Host payment details (DuitNow / bank / TnG) displayed on public receipts and appended to summaries
- Live "who still owes" breakdown grouped by player on the dashboard
- Duplicate previous session & saved regulars quick-pick
- Align live client preview math in `PriceSplit` with server integer-sen rounding
- Route-level `error.tsx` boundaries with retry states
