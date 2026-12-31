# HyperBoostX V3 — Antigravity UI/UX Implementation Reference

## Purpose

Use `https://jxxzy.github.io/hyperboostx-v3-prototype/` as the visual and interaction reference for the intended **Complete Standalone Edition**. The prototype is a target product specification, not a report of current engineering completion.

## Product direction

- Present HyperBoostX V3 as a complete, polished Windows optimization command center.
- All 73 modules must appear as ready product surfaces in the target experience.
- Do not expose engineering counters, blocker registers, release-gate language, or unfinished-work language in the product UI.
- Keep one small, clear browser-preview disclosure: the prototype itself does not mutate Windows.
- Preserve the NEXORAID / HyperBoostX / MR.4NONY visual identity: dark cyber workspace, mint accent, cyan secondary accent, restrained amber warnings, compact typography, responsive sidebar.

## Required product shell

1. Fixed desktop sidebar with 14 navigation groups, favorites, search, collapse state, module count, and mobile drawer behavior.
2. Sticky top bar with breadcrumb, command search, theme switch, user mode, and product avatar.
3. Dashboard as the first screen, not a release audit:
   - `Your PC. Fully understood.` hero.
   - Smart Scan, One Click Boost, and all-module command actions.
   - Health Score, CPU/GPU/RAM/storage telemetry cards.
   - Resource activity chart and recent activity stream.
   - Quick command center.
   - Product architecture and Safety Guard explanation.
   - Complete feature map: 73 modules, 371 capabilities, complete workflows, and rollback-first experience.
4. Every route has a consistent page header, full-feature badge, capability grid, workflow tab, evidence/history tab, Safety Guard panel, Product Contract panel, and primary action.

## Target interaction model

Every actionable feature follows the same visible flow:

`Discover → Analyze → Preview → Consent → Backup → Apply → Verify → Recover`

The UI must make the following states obvious:

- current value and proposed value;
- compatibility and risk explanation;
- preview before mutation;
- explicit consent;
- backup/snapshot availability;
- progress, success, failure, and cancellation;
- verification result;
- rollback and conflict recovery.

## Feature groups

Keep the complete 14-group information architecture:

- Command Center
- AI Intelligence
- Optimization
- Gaming
- Hardware
- Windows
- Storage
- Network
- Creator
- Privacy & Security
- Automation
- Backup & Recovery
- Reports & Tests
- Tools & Settings

All route names in `data/catalog.json` are canonical UI content. Keep the route names stable while the desktop application is being built.

## Architecture mapping for implementation

- Presentation: WPF/MVVM shell with reusable route workspace components.
- Core: typed feature contracts, ActionId registry, Safety Guard, journal, consent, verification, and rollback.
- Windows: native telemetry and bounded Windows providers; unavailable data has a clear empty/error state.
- Worker: authenticated, least-privilege elevated worker for approved actions only.
- Storage: transactional local metadata, encrypted intent/journal, snapshots, reports, and recovery history.
- CLI: diagnostics and recovery reuse the same runtime contract as the desktop UI.

## Visual rules

- Use the existing dark/light design system and responsive breakpoints.
- Keep the sidebar dense but readable; use status dots only as a calm product affordance, never as an engineering report.
- Prefer open workspace panels, strong typography, compact cards, and clear action hierarchy.
- Use mint for ready/positive states, cyan for information, amber for user attention, and red only for destructive/error states.
- Do not add a dashboard full of blocker counts, release-gate audit cards, or “qualification pending” labels.
- Do not use fake claims such as guaranteed FPS gains. Show measurements, explanations, and evidence states instead.

## Acceptance checklist

- Desktop and mobile layouts work without horizontal overflow.
- All 73 routes are discoverable from the sidebar and command palette.
- Favorite, theme, mode, tab, search, profile, game, report, and modal interactions work.
- Dashboard actions navigate to the correct route.
- Action preview modal shows the complete lifecycle and Safety Guard.
- Complete module catalog remains searchable and exportable.
- Browser preview never mutates Windows and never presents simulated data as host evidence.
- The rendered UI matches the prototype’s hierarchy, spacing, colors, typography, and interaction language.


## Action-first prototype update

The canonical visual shell remains [index.html](./index.html); [action-first.html](./action-first.html) mirrors it exactly. Route behavior is defined by [ACTION_FIRST_PROTOTYPE_SPEC.md](./ACTION_FIRST_PROTOTYPE_SPEC.md) and [data/action-first-contract.js](./data/action-first-contract.js). Use the existing shell when translating the frontend into WPF, and use the contract only to fill each route with explicit primary action, provider boundary, evidence output, lifecycle, and recovery policy.
