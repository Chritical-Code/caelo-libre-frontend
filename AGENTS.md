# Required Scope

- Implement only what the user explicitly asks for.
- Do not add features, styling, refactors, documentation, dependencies, or improvements that are not strictly necessary.
- If more direction is needed, ask before making assumptions.

# Project guidance

- Built with React 19, TypeScript, Vite, and pnpm.
- Keep application code in `src/`.
- Use CSS Modules for component styles, CSS custom properties for shared tokens, and plain CSS only for app-wide styles.
- Follow existing patterns and do not introduce styling frameworks without discussing it first.

## Validation

- Run `pnpm lint` for source changes.
- Run `pnpm build` when changing TypeScript, imports, configuration, or production bundling.
