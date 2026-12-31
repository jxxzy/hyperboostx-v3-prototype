# HyperBoostX V3 — Action-First Prototype Design

This is the canonical frontend prototype brief for HyperBoostX V3 Complete Standalone Edition. It is a product design contract, not a claim that a browser page can change Windows.

## Prototype entry point

Open [index.html](./index.html) as the canonical visual prototype. [action-first.html](./action-first.html) is an identical mirror entry, so there is only one visual language and no alternate shell.

The canonical prototype shell is the design source for the WPF shell. The action contract is an implementation layer, not a replacement visual design:

- 8 primary workspaces;
- 14 internal navigation groups;
- 73 route contracts;
- no dead menu;
- no decorative primary button;
- one visible action lifecycle on every route.

## Primary workspace structure

| Workspace | Internal groups | Route intent |
|---|---|---|
| Command Center | Command Center | Understand the current machine and start a safe plan |
| Optimize | AI Intelligence, Optimization, Automation | Change performance and automation policies |
| Gaming | Gaming | Game discovery, session boost, frame-time, and restore |
| Hardware | Hardware | Inventory, devices, drivers, sensors, power |
| Network | Network | Probe, diagnose, and apply bounded network profiles |
| Storage & Cleanup | Storage | Analyze, clean, quarantine, and optimize selected storage |
| Privacy, Startup & System | Windows, Privacy & Security | Apply protected Windows, startup, privacy, and security policies |
| Creator, Recovery & Settings | Creator, Backup & Recovery, Reports & Tests, Tools & Settings | Creator workflows, recovery, evidence, reports, and configuration |

## Contract of every menu

Every route must render these elements:

1. Route title, purpose, current scope, and provider boundary.
2. Primary action with a verb. Examples: `Apply power plan`, `Scan Windows & hardware`, `Start frame-time capture`.
3. Current state and proposed state, when the route changes configuration.
4. Compatibility, permission, risk, and protected-target explanation.
5. `Preview`, explicit consent, backup/snapshot status, `Apply`, `Verify`, and `Rollback` for reversible changes.
6. Progress, cancellation, failure, retry, and conflict states.
7. Evidence identifier, before/after result, export action, and recovery action.
8. Empty state that explains the real reason: unavailable sensor, missing permission, unsupported hardware, or no matching item.
9. A clear distinction between Windows mutation, native analysis, and application workflow.

The route contract is stored in [data/action-first-contract.js](./data/action-first-contract.js).

## Lifecycle

### Windows configuration route

`Discover → Analyze → Preview → Consent → Backup → Apply → Verify → Recover`

### Native analysis route

`Discover → Analyze → Run → Verify → Save Evidence`

### Application workflow route

`Discover → Configure → Run → Verify → Export`

The UI must never show a fake success result. Browser prototype actions only update local UI state and are explicitly marked as simulated.

## Route coverage

The prototype contract contains all 73 menus. Each route has:

- stable route ID;
- workspace and internal group;
- primary action;
- surface class;
- provider boundary;
- evidence output;
- controls;
- lifecycle;
- rollback policy;
- risk boundary;
- target scope.

The route list is generated in the contract file, so the prototype test can fail when a route has no action or incomplete controls.

## Route surface classes

- `WINDOWS_CONFIGURATION`: changes a user-approved Windows or application configuration through a typed provider. It needs preview, consent, backup, verify, and rollback.
- `NATIVE_ANALYSIS`: reads real state through a bounded native provider, can run a diagnostic or benchmark, and produces evidence. It is not a fake mutation.
- `APPLICATION_WORKFLOW`: operates inside HyperBoostX, manages a report/provider/profile/webhook/license/help workflow, or exports evidence. It still has a real button and a verifiable result, but it must not pretend to mutate Windows.

About, Knowledge Base, License Center, Plugin Manager, Reports Center, Test Center, Discord Webhook, and Streaming Center are intentionally application/evidence workflows. They are not mislabeled as Windows mutation pages.

## Visual system

- Dark cyber workspace with mint primary action, cyan information, amber attention, red destructive/error.
- Dense but readable sidebar; on small screens it becomes a horizontal workspace strip.
- Main content uses open cards, strong headings, compact metadata, and one primary action.
- No release-gate counters or engineering blocker language in the user-facing product UI.
- Browser-only disclosure remains visible and says that no Windows API is called.
- Reduced-motion mode disables transitions and smooth scrolling.
- All actions are keyboard discoverable with `Ctrl/⌘ + K`, visible focus states, and semantic buttons.

## Acceptance checklist for the prototype

- [ ] `action-first.html` opens without a network dependency.
- [ ] The contract reports 73 routes and 8 workspaces.
- [ ] All 73 routes have a non-empty primary action.
- [ ] All routes expose at least one action control.
- [ ] All Windows configuration routes expose the full recovery lifecycle.
- [ ] Search opens with `Ctrl/⌘ + K` and can find all routes.
- [ ] Every route can be opened from the workspace and command palette.
- [ ] Theme toggle works.
- [ ] Desktop, tablet, and mobile layouts do not horizontally overflow.
- [ ] Browser preview never claims real host measurements.
- [ ] `tests/validate.mjs` validates both the legacy catalog and this action contract.

## Handoff to the native application

Antigravity/Codex must translate, not redesign, these surfaces:

- `af-hero` → WPF Dashboard hero;
- `af-workspace-btn` → workspace navigation;
- `af-route-tile` → feature catalog tile;
- `af-action-row` → typed command row;
- `af-timeline` → action transaction state;
- `af-contract-strip` → provider/scope/evidence metadata;
- `af-safety` → Safety Guard panel;
- `af-modal` → Preview and Consent dialog.

The prototype is complete when users can understand what a menu does, what it changes, how it is verified, and how it is recovered before the native implementation is considered complete.
