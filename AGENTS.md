# Project guidance

## Frontend

- React 19 application built with TypeScript and Vite; manage packages with pnpm.
- Keep application code in `src/`.
- Use CSS Modules for component styles, CSS custom properties for shared design tokens, and plain CSS only for app-wide styles.

## Changes

- Follow nearby code and keep changes focused.
- Preserve existing behavior unless the requested change requires otherwise.
- Do not add dependencies or styling frameworks without discussing it first.

## Validation

- Run `pnpm lint` for source changes.
- Run `pnpm build` when the change affects TypeScript, imports, configuration, or production bundling.
