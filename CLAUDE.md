# Project: DRRM System (Barangay Disaster Risk Reduction and Management)

@docs/user-flow.md

You are building a front-end web app from a Figma design using the Figma MCP.

## Tech stack (required)
- React + TypeScript + Vite
- Vite plugin: @vitejs/plugin-react (Oxc-based)
- Styling: Tailwind CSS via the official @tailwindcss/vite plugin
- Routing: React Router
- Linting: Oxlint with plugins react, typescript, oxc; typeAware: true
  (install oxlint-tsgolint). Rules:
  react/rules-of-hooks = error
  react/only-export-components = warn (allowConstantExport: true)
- React Compiler is NOT enabled.

## Source of truth
- Design: Figma file http://figma.com/design/AFUvlkbWvFI86bdetK2y6h/UI-%7C-DSA?node-id=413-354&m=dev. Use the "Desktop" and
  "Desktop - Admin" pages. Build "Desktop - Admin" frames under /admin
  (see "Admin view" below). Ignore "Mobile".
- Flow: docs/user-flow.md

## Tailwind rules
- Pull colors, fonts, spacing, and radii from Figma variables
  (get_variable_defs) and define them once as theme tokens in the main CSS
  file using @theme. Use token classes (bg-primary, text-danger), never raw hex.
- Avoid arbitrary values like w-[347px] unless the design truly needs them.
- Extract repeated class combinations into components, not @apply sprawl.
- Use plain CSS only for things utilities handle poorly (map overlays,
  custom animations).

## Figma MCP rules
- Before building any frame: fetch its design context, metadata, and a
  screenshot through the Figma MCP. Never guess layout from the frame name.
- Treat MCP-generated code as a reference, not final output. Convert it to
  our stack, our components, and our tokens.
- Reuse existing components before creating new ones. Check src/components first.
- After building, compare your result to the Figma screenshot and fix
  spacing, color, and typography differences.
- Download image and icon assets from Figma; do not use placeholder images.

## Flow document rules
- Entry screen is Main Dashboard.
- Main Dashboard - After Typhoon is an alternative entry. Build it, and switch
  between the two with a config constant (src/config.ts), not a fake transition.
- "->" connections become routes and navigation.
- [STATE ONLY] becomes local React state (selectors, tabs, carousels, checkboxes).
- [UNCONNECTED] becomes a real UI element with a handler marked
  `// TODO(unconnected)`. Never delete these elements.
- [CONFLICT], [SELF-LOOP], [BLOCKED] are prototype bugs. Build the INTENDED behavior:
  * Incident report: 01 -> 02 -> 03.1 -> 03.2 -> 03.3 -> 03.4 -> Submitted
  * Back goes to the previous step; Continue goes to the next.
  * Submit opens the confirmation matching the chosen priority
    (Critical / High / Medium / Low).
  * Historical Records gets the same working sidebar as every other screen.
  * Hotline tabs and Information Center tabs work on every screen.
- Popups and overlays (Request, Submitted) are modals over their parent screen.
- The global sidebar is built once in a shared layout, collapsed to icons by
  default and expandable.

## Admin view
- Admin and public live in the same app but stay separate.
  * Routes: public routes stay as they are. Every admin route starts with /admin.
  * Layouts: public screens use AppLayout + Sidebar. Admin screens use
    AdminLayout + AdminSidebar (same collapse/hover behavior and
    fit-to-window scaling as the public layout).
  * Code: public screens in src/features/<screen>; admin screens in
    src/features/admin/<screen>.
  * Mock data: public in src/data; admin in src/data/admin.
- Reuse shared components in src/components (Card, Modal, Button,
  SearchInput, ...) before making new ones. Never copy a public screen into
  admin; import shared widgets instead. A widget needed by both sides moves
  to src/components.
- Do not change any public screen without approval.
- Admin is static: UI, layout and navigation only. No backend, no API calls,
  no form logic or validation. Buttons, filters and search are UI only and
  marked `// TODO(unconnected)`.
- Build one admin frame at a time: fetch its design context and screenshot,
  list reused and new components, and wait for approval before building.

## Code standards
- Feature folders: dashboard, evacuation, records, incident-report,
  hotlines, info-center, queue, admin/<screen>
- Shared UI in src/components (Sidebar, Card, Tabs, Modal, HotlineCard, SearchInput...)
- Typed props, no `any`, mock data in src/data
- Keep components small and readable; one component per file.
- Run `oxlint` and `tsc --noEmit` after each phase and fix everything.

## Workflow
Work in phases. Finish one phase, report what was built and any open
questions, then STOP and wait for my approval before the next phase.