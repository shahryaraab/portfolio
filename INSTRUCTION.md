# General Coding Instructions

## Scope

- Implement the smallest complete change that satisfies the request.
- Keep this project UI-only. Do not add servers, databases, authentication, or external integrations unless explicitly requested.
- Inspect existing files, package scripts, and framework versions before choosing an implementation.

## Next.js and TypeScript

- Follow the repository's current Next.js routing and component conventions.
- Prefer server components by default; add `use client` only for actual browser interaction or client state.
- Keep types explicit at component boundaries and avoid `any`.
- Preserve existing behavior outside the requested change.

## UI quality

- Use semantic HTML and accessible names for interactive elements.
- Make layouts usable on mobile and desktop.
- Preserve a coherent visual direction in both light and dark themes; color is allowed when it is intentional, accessible, and consistent with the page's identity.
- For visual refreshes, prefer contemporary editorial layouts, asymmetric grids, oversized type, tactile borders, and purposeful interaction states over generic card grids or template-like hero sections.
- Include visible focus states and respect reduced-motion preferences.
- Do not hide important content behind hover-only interactions.

## Verification

- Run the relevant package scripts after changes, at minimum lint or typecheck when available.
- Run a production build for changes that affect routing, configuration, or shared layout.
- Report commands that were run and any checks that could not be run.
