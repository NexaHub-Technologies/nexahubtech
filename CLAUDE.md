# CLAUDE.md

@AGENTS.md

## Notes for Claude Code

- `AGENTS.md` above is the single source of truth for this codebase's
  conventions, patterns and design decisions. Keep it current: when you
  introduce a pattern others should follow, add it there, not here.
- Use Bun for everything (`bun run …`, `bunx …`). There is no `typecheck`
  script, so run `npx tsc --noEmit -p .`.
- `bunx biome check --write` formats and organises imports. Run it before
  finishing, then `bunx biome check` should report no fixes.
- Copy is content: read the "Writing copy" section before editing visible
  text, and never invent evidence (quotes, client names, results, photos) to
  fill a placeholder.
- Prefer small, verifiable changes. For a refactor, diff each route's
  server-rendered HTML before and after (see Testing in `AGENTS.md`).
