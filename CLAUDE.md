# Campus Crowd Manager

A responsive college-event platform where administrators create capacity-controlled events and students discover, reserve, and verify seats.

## Masterplan

- Give college event teams one workspace to publish events, configure seats, distribute registration links, and monitor occupancy.
- Let students browse available events, filter listings, select a valid seat, and retain a confirmed QR-backed booking.
- Keep administrator and student dashboards, navigation, and protected routes strictly separated in the client experience.
- Keep event capacity and seat state consistent across event cards, seat maps, bookings, dashboard metrics, reports, and monitoring.
- Persist the functional demo with GenMB Auth and KV storage rather than a custom server.

## Tech Stack & Architecture

- **React 19, TypeScript, and Vite**. `src/main.tsx` mounts `<App />` inside `React.StrictMode` and `AppErrorBoundary`.
- **Tailwind CSS v4** via `@tailwindcss/vite` in `vite.config.ts`. Design tokens, background treatments, and motion helpers live in `src/styles/main.css`.
- **React Router DOM** with `HashRouter` in `src/App.tsx`. All internal routes must remain hash-compatible, e.g. `#/student/events`, not pathname-only links.
- **Single-file application composition:** `src/App.tsx` contains routes, layouts, auth screens, dashboards, event CRUD, seat allocation, booking, sharing, monitoring, reports, and profile flows. It is intentionally large; place feature-specific logic there unless extracting a genuinely reusable primitive.
- **GenMB SDK** is injected by `index.html` and typed by `src/types/genmb.d.ts`:
  - `window.genmb.auth` handles Google, password, signup verification, magic links, reset, sessions, and sign-out.
  - `window.genmb.kv` persists events, bookings, profiles, and migration markers.
  - `window.genmb.realtime` is available but KV is the current source of truth; do not imply live multi-client synchronization unless it is implemented.
- **Initialization requirement:** wait for `window.genmb.auth.ready()` before loading or writing KV data. Reading domain records too early can race auth/session initialization.
- **State ownership:** `App.tsx` owns authenticated user, selected role, loaded events, profile data, loading/error states, and mutation callbacks. There is no Redux, Zustand, or shared domain context.
- **Shared UI:** `src/components/UI.tsx` provides `Button`, `Input`, `Field`, `SectionHeader`, and `EmptyState`. `src/components/ToastProvider.tsx` is the only React context and owns transient feedback.
- **Utilities:** `lucide-react` icons, `qrcode.react` SVG QR codes, and `clsx` plus `tailwind-merge` through `cn()`.

There is **no custom backend or REST API**. Persistence calls go directly through the injected GenMB KV capability.

## File Structure

```text
index.html                         # App metadata, Inter CDN stylesheet, and injected GenMB Auth/KV/Realtime SDK.
package.json                       # Vite scripts and React, router, QR, icon, Tailwind dependencies.
vite.config.ts                     # React and Tailwind Vite plugins; iframe-friendly preview headers.

src/
├── main.tsx                       # Imports global CSS and mounts App inside the error boundary.
├── App.tsx                        # Main application: routes, views, auth, role guards, event/booking workflows.
├── components/
│   ├── AppErrorBoundary.tsx       # Catches render failures and provides a reload fallback.
│   ├── ToastProvider.tsx          # Toast context and auto-dismiss notification UI.
│   └── UI.tsx                     # Shared button, input, field, section header, empty-state primitives.
├── lib/
│   ├── data.ts                    # Domain models, seat generation, capacity helpers, GenMB KV persistence.
│   └── utils.ts                   # Tailwind class merge, date/time formatting, initials helper.
├── styles/
│   └── main.css                   # Tailwind import, HSL design tokens, hero/mesh styles, reduced-motion support.
└── types/
    └── genmb.d.ts                 # Type declarations for window.genmb capabilities.
```

## Key Features

### Roles and authentication

- Students and administrators have separate login entry points and role-specific dashboards.
- Authentication uses GenMB identity; application roles are layered on top of that identity.
- Password sign-in, account creation/verification, Google sign-in, magic links, and password reset use `window.genmb.auth`.
- Route protection is client-side. GenMB KV records are not server-authorized by role, so do not treat this demo as security isolation for sensitive production data.

### Events and administration

Administrators can create, view, update, and delete event records with:

- Name, description, date, time, venue, organizer, image, capacity, and registration deadline.
- One default seating area or multiple named seat boxes.
- Event sharing through a direct hash-route link, copy action, and QR code.
- Capacity and registration state shown through aggregate dashboard/report/monitoring views.

`EventRecord` in `src/lib/data.ts` is the canonical event model. Persist events as:

```text
cms:event:{eventId}
```

Events are intentionally **not seeded**. `ensureSeedData()` only writes a one-time migration marker, so an admin deletion remains deleted after refresh.

### Seat allocation and booking

- Seat IDs are generated from rows and seats per row: `A01`, `A02`, then `B01`, etc.
- Multi-box layouts use internally unique IDs such as `{boxId}-A01`; `boxName` remains available for display.
- Seat states are `available`, `booked`, `blocked`, and `reserved`.
- Students may select only available seats. Booked and blocked seats must never be selectable.
- A booking confirms one seat for one student and updates the persisted event seat state and availability.
- Students cannot create a second booking for the same event.
- Registration must be rejected after `registrationDeadline` or once availability reaches zero.
- Seat and booking changes must update local UI state immediately after persistence; do not wait for a page reload.

`BookingRecord` is persisted under a student-specific key prefix:

```text
cms:booking:{studentId}:{bookingId}
```

Deletion of an event in `deleteEvent()` also removes bookings associated with that event.

### Student experience

- Browse upcoming events with search/filter controls and availability cues.
- Open event details, inspect capacity and seat layout, select a seat, and confirm booking.
- View booking history, QR booking data, notifications, and editable profile details.
- Institution selection uses the curated Indian institution list embedded in `src/App.tsx` through `InstitutionSearch`; preserve its searchable combobox behavior when changing profile or registration forms.

`StudentProfile` is stored at:

```text
cms:profile:{userId}
```

### Monitoring and reporting

- Admin metrics include event totals, registrations, seat totals, available seats, occupied seats, and current crowd.
- Crowd status is derived from booked-seat occupancy: safe below warning level, near capacity at the warning threshold, and full when no seats remain.
- The expected warning threshold is **80% occupancy**.
- Reports summarize registrations and event/seat occupancy and expose the in-app download/report action where provided.
- QR codes use `QRCodeSVG` from `qrcode.react`; QR content must identify the booking, event, student, and seat sufficiently for entrance verification.

## Design Guidelines

- Use the existing clean academic-event visual language: soft slate background, white cards, indigo primary actions, teal secondary accents, and red destructive states.
- Tokens in `src/styles/main.css` are HSL-based. Use semantic Tailwind classes such as `bg-primary`, `text-muted-foreground`, `bg-card`, and `border`, rather than hard-coded colors.
- Typography is **Inter**, loaded in `index.html`, with system sans-serif fallback.
- Use rounded cards and controls (`--radius: 0.8rem`), restrained shadows, clear borders, and compact icon-supported actions.
- Keep page headers consistent with `SectionHeader`; use `Button`, `Input`, and `Field` rather than recreating their focus, disabled, and loading behavior.
- The landing hero uses `.hero-grid` and a remote `picsum.photos` background. Do not assume locally managed event imagery.
- Layouts must work from a 320px viewport upward. Desktop navigation may collapse to the existing menu interaction on smaller screens.
- Respect `prefers-reduced-motion`; `src/styles/main.css` already neutralizes transitions and animations for those users.

## App Flow

1. A visitor lands on the public home page, browses event highlights, and chooses Student or Admin login.
2. Authentication completes through GenMB. The app resolves the user’s selected/application role and redirects to the matching protected area.
3. An admin creates an event, configures rows or seat boxes, blocks/reserves seats as needed, then shares the generated event link or QR code.
4. A student opens the shared event route or discovers the event from the student dashboard, reviews details and availability, and opens the seat map.
5. The student selects one available seat and confirms. The app rejects duplicate event booking, unavailable seats, expired registration, and full capacity.
6. The confirmation view exposes booking details and a QR code. The student can later access it through bookings/profile navigation.
7. Admin dashboards, participants, reports, and crowd monitoring derive their figures from persisted event seats and booking records.

Important edge cases:

- `isRegistrationOpen()` treats the deadline as valid through `23:59:59` in the browser’s local time.
- `availableSeats()` counts only `available`; `reserved` and `blocked` reduce bookable capacity.
- `occupiedSeats()` currently counts only `booked`; do not report blocked/reserved seats as attendee crowd.
- KV has no demonstrated transactional compare-and-set operation. Preserve validation immediately before writes, but recognize simultaneous multi-client seat claims can require a backend/transactional design for production-grade guarantees.

## Conventions

- Use TypeScript strict mode and maintain the existing model types in `src/lib/data.ts`.
- Use PascalCase for React components, camelCase for functions/state, and `EventRecord`, `BookingRecord`, `Seat`, and `StudentProfile` rather than ad hoc duplicate shapes.
- Use `cn()` from `src/lib/utils.ts` for conditional Tailwind class composition.
- Keep GenMB KV prefixes stable: `cms:event:`, `cms:booking:`, and `cms:profile:`. Prefix listing is relied on by loaders and deletion logic.
- Use `crypto.randomUUID()` for client-created IDs where the existing feature pattern needs a new record.
- Show user-visible mutation results with `useToast()` rather than browser alerts.
- Use `formatDate()`, `formatTime()`, and `initials()` instead of duplicating formatting logic.
- Add a new route in `src/App.tsx`, include it in the appropriate student/admin navigation, wrap it in the existing role guard pattern, and use hash-router-compatible `Link`/`NavLink` targets.
- Add reusable controls to `src/components/UI.tsx` only when they will be shared. Keep one-off page UI co-located in `src/App.tsx`.

## Platform (GenMB)

This app is built and hosted on GenMB.

**Runtime:** Browser sandbox (iframe) or Cloud Run. No Node.js server — all code runs client-side unless `backend/` exists.

**Dependencies:** CDN-only (esm.sh, cdn.tailwindcss.com, unpkg). Use ES module imports with full CDN URLs. No `npm install` at runtime.

**Entry point:** `index.html` must include all CDN script tags. Tailwind via CDN with inline config.

**Built-in services (relative API paths only, never hardcode domains):**
- `/api/ai/completion` — AI proxy | `/api/data/{appId}/*` — PostgreSQL (DataConnect SDK)
- `/api/storage/{appId}/*` — File uploads (GCS) | `/api/auth/google/*` — Google OAuth
- `/api/contact/submit` — Contact form | SDKs: `window.genmb.db`, `.storage`, `.auth`

**File structure:** `index.html` (entry), `src/` (source), `styles/` (CSS), `backend/` (optional FastAPI), `CLAUDE.md` (this file).

**Cannot:** Install npm packages at runtime, access filesystem, make direct server-side calls from frontend, modify infra.
