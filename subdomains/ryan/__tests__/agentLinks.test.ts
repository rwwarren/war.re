import { readFileSync } from 'fs'
import path from 'path'
import { agentLinks, linkHeader, MCP_SERVER_URL } from '@/lib/agentLinks'

type VercelConfig = {
  headers?: { source: string; headers: { key: string; value: string }[] }[]
}

describe('agentLinks', () => {
  it('points agents at llms.txt, the resume JSON and the MCP server, over https', () => {
    expect(agentLinks.map(({ rel, href }) => [rel, href])).toEqual([
      ['describedby', 'https://ryan.war.re/llms.txt'],
      ['alternate', 'https://ryan.war.re/resume.json'],
      ['mcp', MCP_SERVER_URL],
    ])
    for (const link of agentLinks) expect(link.title).not.toBe('')
  })

  it('formats an RFC 8288 Link header, with a type only where a link has one', () => {
    expect(
      linkHeader([
        { rel: 'describedby', href: 'https://a.example/llms.txt', title: 'a' },
        {
          rel: 'alternate',
          href: 'https://a.example/x.json',
          type: 'application/json',
          title: 'b',
        },
      ])
    ).toBe(
      '<https://a.example/llms.txt>; rel="describedby", <https://a.example/x.json>; rel="alternate"; type="application/json"'
    )
  })

  // vercel.json can't import the list, so this keeps its header in step.
  it('is sent as the Link header on every path by vercel.json', () => {
    const config: VercelConfig = JSON.parse(
      readFileSync(path.join(__dirname, '../vercel.json'), 'utf8')
    )
    const everyPath = config.headers?.find((rule) => rule.source === '/(.*)')
    expect(everyPath?.headers).toContainEqual({ key: 'Link', value: linkHeader() })
  })
})
