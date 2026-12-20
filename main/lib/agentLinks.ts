// Where an agent that lands on war.re should go instead of scraping the page:
// - rel="describedby": the llms.txt that describes the site (the llms.txt
//   spec's way for a page to point at the file covering it),
// - rel="mcp": the resume MCP server. Some MCP clients look for this in a
//   page's <head> or Link header; it isn't a registered link relation, and
//   browsers ignore it.
// (No rel="alternate" to resume.json here, as ryan.war.re has: that relation
// means "this page in another format", and this page isn't the resume.)
//
// _document.tsx puts these in every page's <head> (the `/` redirect shell and
// the 404 included, since many fetchers don't follow a meta refresh), and
// vercel.json sends the same list as an HTTP Link header, for clients that
// read headers or never parse the HTML. __tests__/agentLinks.test.ts keeps
// the two in step.
export type AgentLink = { rel: string; href: string; type?: string; title: string }

export const MCP_SERVER_URL = 'https://mcp.wrixton.xyz/resume/mcp'

export const agentLinks: AgentLink[] = [
  {
    rel: 'describedby',
    href: 'https://war.re/llms.txt',
    title: 'For AI agents: about this site and the resume MCP server (llms.txt)',
  },
  {
    rel: 'mcp',
    href: MCP_SERVER_URL,
    title: 'Ryan Warren - Resume MCP server (public, no token)',
  },
]

/** The links as one HTTP Link header value (RFC 8288). */
export function linkHeader(links: AgentLink[] = agentLinks): string {
  return links
    .map(({ rel, href, type }) =>
      [`<${href}>`, `rel="${rel}"`, ...(type ? [`type="${type}"`] : [])].join('; ')
    )
    .join(', ')
}
