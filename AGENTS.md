# Required Scope

- Implement only the work explicitly requested by the user.
- Do not add any feature, behavior, copy, title, label, text, styling, refactor, documentation, dependency, file, or improvement unless the user explicitly requests it or it is strictly necessary to complete the requested work.
- "Strictly necessary" is narrowly limited to work required for correctness, buildability, accessibility, or preserving existing behavior. It does not include speculative enhancements or unrelated cleanup.
- Do not infer additional requirements from a request. Do not add extra UI, text, sections, visual changes, or examples for polish or to "complete" a design.
- Preserve existing copy and styling unless the request explicitly requires changing it.
- Before changing scope or making an assumption that could alter the result, ask the user for direction.

# Project guidance

- Built with React 19, TypeScript, Vite, and pnpm.
- Keep application code in `src/`.
- Use CSS Modules for component styles, CSS custom properties for shared tokens, and plain CSS only for app-wide styles.
- Follow existing patterns and do not introduce styling frameworks without discussing it first.

## Validation

- Run `pnpm lint` for source changes.
- Run `pnpm build` when changing TypeScript, imports, configuration, or production bundling.
