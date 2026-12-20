# ryan.war.re — resume

Next.js app served at [ryan.war.re](https://ryan.war.re).

## Dev

```bash
yarn install
yarn dev      # localhost:3000
yarn lint
yarn typecheck
yarn test
yarn build
```

## Notes

- Pages router (`pages/`)
- Static export (`output: 'export'` in `next.config.js`) — `yarn build` writes `out/`
- `/` is a static page that meta-refreshes to `/n`
- Path alias `@/*` → project root
- Jest + Testing Library for component tests

## Editing the resume

The resume's content is `public/resume.json`, served as-is at
[ryan.war.re/resume.json](https://ryan.war.re/resume.json). The `/n` page
renders from it (`lib/resume.ts`), and the resume MCP server at
`https://mcp.wrixton.xyz/resume/mcp` (the
[rwwarren/mcp](https://github.com/rwwarren/mcp) repo) reads it from there, so
an edit to the JSON shows up in both. Don't edit the page's copy directly.

- Months are ISO, `"2024-03"`; an `end` of `null` means current.
- `[text](https://...)` in a highlight renders as a link.
- `{years}` in a highlight is the whole years since its entry's start year,
  worked out at render time (and by the MCP server when it answers).
- The email address stays out of the JSON: the page shows it as plain text
  kept out of search snippets, and a public JSON file would hand it to
  scrapers.

`__tests__/resume.test.ts` checks the JSON's shape (dates, https links, no
email address).

## For agents

`public/llms.txt` points agents at the resume MCP server and `resume.json`,
and the page's head links the JSON as an `alternate`.
