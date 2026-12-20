# war.re

Multi-domain URL shortener and personal site. One independent Next.js app per domain.

## Stack

- **Framework**: Next.js 16 (React 19)
- **Language**: TypeScript
- **Package manager**: yarn
- **Lint**: ESLint (next/core-web-vitals)

## Commands

```bash
# run inside an app dir: main/ or subdomains/ryan/
yarn dev        # dev server at localhost:3000
yarn build      # static export to out/
yarn lint       # ESLint
yarn typecheck  # tsc --noEmit
yarn format     # Prettier --write (format:check to verify)
yarn test       # Jest
yarn e2e        # Playwright UI smoke tests (run `yarn build` first)
```

## Structure

- `main/` — Next.js app for war.re (pages router)
- `subdomains/ryan/` — Next.js app for the ryan.war.re resume
- The resume's content is `subdomains/ryan/public/resume.json`: the page renders from it and the resume MCP server (`mcp.wrixton.xyz/resume/mcp`, rwwarren/mcp repo) reads it from ryan.war.re, so edit the JSON, not the page
- `public/llms.txt` in each app points agents at the resume MCP server; `lib/agentLinks.ts` in each app lists the links every page's `<head>` (`_document.tsx`) and the HTTP `Link` header (`vercel.json`) send agents, and a test keeps the two in step
- `/` meta-refreshes to `/n` (the content route) — static export, no server rewrites

## Conventions

- Pages router (`pages/`), not app router
- Custom `_app.tsx` and `_document.tsx` wrappers
- Path alias `@/*` maps to project root
- React Strict Mode enabled
- Tests: both apps use Jest + React Testing Library (`yarn test`), plus Playwright smoke tests (`yarn e2e`)

See `~/CLAUDE.md` for global conventions.
