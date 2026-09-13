## Project

This repository contains a personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. It is a UI-only project.

## Agent workflow

- `planning` is the primary coordinator and uses the Luna model.
- `frontend` implements UI changes and uses the DeepSeek chat model.
- `designer` owns visual direction and iterative UI acceptance using the Luna model.
- `reviewer` reviews frontend changes without editing and uses the DeepSeek chat model.
- For every UI change, planning must run `designer` acceptance first and `reviewer` inspection second before completion.
- Read `INSTRUCTION.md`, `SELF_IMPROVEMENT.md`, and `SKILS.md` before substantial work.
- The planner must update `SELF_IMPROVEMENT.md` after each completed run.

## Product direction

Build a distinctive, polished personal website with a simple black-and-white Tailwind visual system and reliable light and dark modes. Prioritize responsive behavior, accessibility, and maintainable UI over feature count.
