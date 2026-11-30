import '@/styles/globals.css'
import Head from 'next/head'
import type { AppProps } from 'next/app'
import { Newsreader } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'

// Self-hosted by next/font at build time: no request to Google at runtime, and
// the fallback font is size-adjusted to avoid layout shift while it loads.
const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className={serif.className}>
        <Component {...pageProps} />
      </div>
      <Analytics />
    </>
  )
}
