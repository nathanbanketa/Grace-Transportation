# Project status

Updated 2026-12-21.

## Public booking review · 2026-12-21

Riders can edit trip or contact details from review, see the pickup in Central time and retry a failed submission with the original request ID. The public form uses shorter step names and stacks the review fields on small screens.

Lint, type checking, all nine tests, the production build and the public render audit passed in an isolated sandbox. Chromium covered 320, 390, 768 and 1440 px, including keyboard focus, airport fields, editing both sections, a simulated failure, retry and a pending receipt. The audit retained the existing hero image waiver. The browser used a mocked booking endpoint. Verify real persistence and delivery in a separate test environment before accepting rides.

## Repository and workflow

- [GitHub repository](https://github.com/nathanbanketa/Grace-Transportation) contains the public site and driver dashboard. PR #1 established the initial app on `main`. The reservation expansion is on `codex/reservation-management`.
- The owner uses a phone. Codex performs development, test and Git operations in Cloud and opens pull requests. Browser provider setup is in the README.

## Agent and design workflow (2026-12-07)

- Hallmark is available by explicit request. Named references under `design/references/` are optional design inputs, and the existing functional and accessibility checks still apply.
- Parallel work uses the current homepage, booking and driver boundaries. This change touches only guidance and skill metadata. Review the homepage in PR #6 separately; no runtime, migration or provider changes are needed for this cleanup.

## Implemented

- The original public layout and booking form are preserved. Intake now uses transactional request deduplication, private quota keys, rate limits and validated PostgreSQL persistence.
- The driver dashboard includes a live request feed, upcoming rides, history, address and contact shortcuts, pricing, checkout, a two-week schedule, availability editing, customer history, payment history and a booking timeline.
- The versioned database models customers, an active driver, bookings, checkouts, payments, availability, notifications and booking history. PostgreSQL enforces schedule conflicts and valid transitions.
- Square deposit links follow driver approval. Verified Square events reconcile payment and refund state. Payments for stale, retired or mismatched orders are flagged for review. Resend jobs, optional driver SMS and driver push use a durable outbox.
- The driver PWA has an admin-scoped service worker and install manifest. It does not cache booking data.

## Verification and next steps

- The Cloud checks cover lint, TypeScript, nine tests and the production build. PostgreSQL tests cover transitions, schedule conflicts, access control, duplicate submission, rate limits, payment replay, checkout retirement and legacy data import.
- Mobile Chromium passed the booking form, admin redirect and sign-in, ride detail, schedule layout, manifest and service worker smoke test against a local Supabase API fixture. This did not exercise live providers.
- Configure separate test provider projects from the browser. Apply the migrations in order and provision Temesgen’s active driver record.
- Run a real Square Sandbox approval, payment, refund and checkout retirement, and verify Resend, dashboard updates and push on actual devices. No live integrations or deployment have been verified.
- Before launch, confirm business policies and artwork and define operational monitoring, retention and reconciliation. Scheduled checkout expiry, automatic refunds and remaining balance collection remain outside this implementation.

## Project agents · 2026-12-21

The private Grace Cloud environment uses the main branch and a writable npm cache. The four project profiles cover deployment review, public UI work, booking review and QA. Each file passed TOML parsing and required-field checks. The profiles need a session on a branch containing them for a named invocation check. No production credentials are required for the local test suite.

## Design overhaul

- Reservation management PR #2 is merged at `3408f19`. The owner reported successful driver sign-in.
- Hallmark 2.0.0 is installed in Cloud and vendored under `.agents/skills/hallmark/` with its MIT license and reference materials. Upstream is [nutlope/hallmark at 04977e1](https://github.com/nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark).
- `DESIGN.md` defines the persistent standard. `docs/design-audit.md` records the existing UI audit and fixture coverage.
- The authorized overhaul updates the customer site, booking flow, driver sign-in, dashboard and booking detail. Backend endpoints, database migrations and provider configuration are unchanged.
- Chromium verified the revised routes at 390, 768 and 1440 px. A separate 320 px check covered keyboard navigation, airport booking validation, submit/retry/receipt, protected sign-in, ride links, cancellation disclosure, availability submission and the missing-page fallback using a local Supabase fixture.
- Production rollout uses the existing Vercel project and environment variables. Merge the redesign PR and verify that the newest Production deployment tracks the updated `main` commit. No migrations are required for this redesign.

## Custom public-site redesign

- The owner approved a new Hallmark direction after PR #3 retained too much of the earlier visual composition. The current design uses a light blue-gray palette, an oversized Dallas heading, a panoramic illustrative hero, a dedicated airport feature and a matching driver workspace.
- The Hallmark bundle is already on main. This PR changes application presentation and design documentation without bundling another skill copy.
- Deploy the new main commit through the existing Vercel project. Preserve the existing configuration and database.
- The editorial build passed lint, type checks, all nine tests and the production build. Chromium verified phone, tablet and desktop renders and exercised booking retry, driver sign-in and schedule changes with a local API fixture. Hallmark’s public render audit reported zero failures and two documented exceptions where the panoramic image fills the area below the masthead.

## Suburban hero refinement

- After reviewing the editorial redesign, the owner requested a larger vehicle background, a darker theme and shorter copy. The opening uses the existing illustration edge to edge, with a crop for phones and a single booking action. Shared charcoal tokens extend into the booking and driver screens.
- The booking flow, database and provider configuration are unchanged by this refinement.
- Lint, type checking, nine tests, and the production build passed. Chromium covered phone, tablet and desktop, including a 320 px booking and driver workflow with a local fixture. Hallmark reported no failures or warnings and documented the photograph’s light tones as a palette-audit exception.

## Reference-deck homepage redesign

- The first pass uses a dusk arrival image, an advance-booking summary, a light service directory, an illustrative cabin detail and a short driver introduction. The booking form and private driver workflows use their existing integration paths.
- The reference deck is linked in `DESIGN.md`. Replace the two illustrative images with owner-approved photography when available. Confirm actual seating, luggage capacity, business contact details and proposed service claims before presenting them to customers.
- The Cloud build, lint, TypeScript and nine tests passed. Chromium verified phone, tablet and desktop, and a local fixture covered booking, sign-in and driver actions. Deploy through the current Vercel project with its existing settings.
