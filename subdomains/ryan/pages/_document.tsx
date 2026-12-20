import { Html, Head, Main, NextScript } from 'next/document'
import { agentLinks } from '@/lib/agentLinks'
import { themeInitScript } from '@/lib/theme'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="format-detection" content="telephone=no, date=no, email=no, address=no" />
        {/* For AI agents: llms.txt, the resume as JSON and its MCP server, on
            every page (see lib/agentLinks.ts). */}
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
