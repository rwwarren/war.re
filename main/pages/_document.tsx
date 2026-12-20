import { Html, Head, Main, NextScript } from 'next/document'
import { agentLinks } from '@/lib/agentLinks'
import { themeInitScript } from '@/lib/theme'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* For AI agents: llms.txt and the resume MCP server, on every page
            (see lib/agentLinks.ts). */}
        {agentLinks.map(({ rel, href, type, title }) => (
          <link key={rel} rel={rel} href={href} type={type} title={title} />
        ))}
      </Head>
      <body>
        {/* Runs before hydration so the saved theme applies on first paint,
            with no flash of the wrong colors. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
