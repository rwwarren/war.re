import Head from 'next/head'
import Link from 'next/link'
import styles from '@/styles/Home.module.css'
import ThemeToggle from '@/components/ThemeToggle'

export default function NotFound() {
  return (
    <>
      <Head>
        <title>404 — War.re</title>
        <meta name="robots" content="noindex" />
      </Head>
      <ThemeToggle />
      <main className={styles.main}>
        <div className={styles.center}>
          <h1>404</h1>
          <div className={styles.intro}>
            <p>This page doesn’t exist.</p>
            <p>
              <Link href="/">Back to home</Link>
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
