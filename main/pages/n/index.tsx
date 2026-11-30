import Head from 'next/head'
import styles from '@/styles/Home.module.css'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function Home() {
  return (
    <>
      <Head>
        <title>War.re - Ryan Warren</title>
        <meta
          name="description"
          content="Ryan Warren - Seattle based Software Engineer currently working at Stripe"
        />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://war.re/n" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://war.re/n" />
        <meta property="og:title" content="Ryan Warren - Software Engineer" />
        <meta
          property="og:description"
          content="Seattle based Software Engineer currently working at Stripe"
        />
        <meta property="og:image" content="https://war.re/og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="War.re" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Ryan Warren - Software Engineer" />
        <meta
          name="twitter:description"
          content="Seattle based Software Engineer currently working at Stripe"
        />
        <meta name="author" content="Ryan Warren" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <ThemeToggle />
      <main className={styles.main}>
        <div className={styles.center}>
          <div>
            <h1>Ryan Warren</h1>
            <h2 className={styles.subtitle}>Software Engineer</h2>
          </div>
          <div className={styles.intro}>
            <p>
              Hi! I’m a Seattle-based software engineer, currently working at{' '}
              <Link href="https://stripe.com/" target="_blank" rel="noopener noreferrer">
                Stripe
              </Link>
              .
            </p>
            <p>
              I’m working on random projects — see{' '}
              <Link href="https://wrixton.xyz/" target="_blank" rel="noopener noreferrer">
                wrixton.xyz
              </Link>{' '}
              for the latest.
            </p>
            <p>
              To learn a little more, see my{' '}
              <Link href="https://ryan.war.re/n" target="_blank" rel="noopener noreferrer">
                résumé
              </Link>
              .
            </p>
          </div>
          <nav className={styles.links} aria-label="Profiles">
            <Link href="https://github.com/rwwarren" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
            <Link
              href="https://linkedin.com/in/ryanwwarren"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </Link>
            <Link
              href="http://stackoverflow.com/users/1879792/ryan-warren"
              target="_blank"
              rel="noopener noreferrer"
            >
              Stack Overflow
            </Link>
          </nav>
        </div>
        <footer className={styles.footer}>&copy; {new Date().getFullYear()} war.re</footer>
      </main>
    </>
  )
}
