---
name: portfolio-ui
description: Use when building or reviewing this personal Next.js portfolio UI, especially responsive Tailwind layouts, black-and-white theming, dark mode, and accessibility.
---

# Portfolio UI

Use this skill for all personal website interface work in this project.

## Required agent loop

- Every frontend or visual change must be passed to the `designer` subagent for visual acceptance and iteration.
- After the designer pass, planning performs direct verification; the `reviewer` subagent is disabled by project configuration.
- The planning agent must keep both agents in the loop before declaring the task complete, even for small UI changes.
- Record the designer outcome and any verification gap in `SELF_IMPROVEMENT.md`.

## Design language

- Use a coherent, expressive palette with accessible contrast. Color may be a primary design tool instead of limiting the interface to black, white, and neutral grays.
- Create contrast through color, type scale, spacing, borders, and surface changes without allowing decoration to obscure content.
- Use one clear visual focal point per section and avoid filling space for its own sake.
- Keep motion subtle and non-essential; honor `prefers-reduced-motion`.

## Theme behavior

- Use the existing Tailwind dark-mode strategy if one exists.
- Every foreground and background pairing must remain readable in both themes.
- Do not use hard-coded colors that bypass the theme tokens unless they are truly theme-safe.
- Theme controls must expose their current state and work with keyboard input.

## Delivery checklist

- Verify mobile layout before desktop polish.
- Check headings, landmarks, links, buttons, form labels, image alternatives, and focus visibility.
- Keep UI-only behavior local and avoid introducing an API for static portfolio content.
- Run the available lint, typecheck, and build commands.
- Record durable lessons in `SELF_IMPROVEMENT.md` after the run.
