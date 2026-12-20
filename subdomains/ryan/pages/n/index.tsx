import Head from 'next/head'
import styles from '@/styles/Home.module.css'
import Experience from '../../components/Experience'
import Activity from '../../components/Activity'
import ActivityList from '@/components/ActivityList'
import ExperienceItem from '@/components/ExperienceItem'
import { LinkList, RichText } from '@/components/RichText'
import ThemeToggle from '@/components/ThemeToggle'
import { endLabel, fillYears, monthLabel, profile, resume } from '@/lib/resume'

// A role's or activity's highlights, with {years} worked out as of now.
function highlights(entry: { start: string; highlights: string[] }) {
  return entry.highlights.map((text, index) => (
    <RichText key={index} text={fillYears(text, entry.start)} />
  ))
}

export default function Home() {
  const linkedin = profile('LinkedIn')
  const github = profile('GitHub')
  return (
    <>
      <Head>
        <title>Ryan Warren - Resume</title>
        <meta
          name="description"
          content="Ryan Warren - Senior Software Engineer at Stripe. Experienced in Java, Ruby, React, Scala, Go, and more."
        />
        <meta name="robots" content="index, follow, noemailindex" />
        <meta name="googlebot" content="index, follow, noemailindex" />
        <link rel="canonical" href="https://ryan.war.re/n" />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://ryan.war.re/n" />
        <meta property="og:title" content="Ryan Warren - Resume" />
        <meta
          property="og:description"
          content="Senior Software Engineer at Stripe. Experienced in Java, Ruby, React, Scala, Go, and more."
        />
        <meta property="profile:first_name" content="Ryan" />
        <meta property="profile:last_name" content="Warren" />
        <meta property="og:image" content="https://ryan.war.re/og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="War.re" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Ryan Warren - Resume" />
        <meta name="twitter:description" content="Senior Software Engineer at Stripe" />
        <meta name="author" content="Ryan Warren" />
        <meta
          name="keywords"
          content="Ryan Warren, Software Engineer, Stripe, Resume, Java, Ruby, React, Scala, Go, Seattle"
        />
        <link rel="icon" href="/favicon.ico" />
        {/* For agents: the same resume as data. llms.txt points them at the
            resume MCP server too. */}
        <link
          rel="alternate"
          type="application/json"
          href="https://ryan.war.re/resume.json"
          title="Ryan Warren - Resume (JSON)"
        />
      </Head>
      <ThemeToggle />
      <main className={styles.main}>
        <div className={styles.content}>
          <div className={styles.header}>
            <h1>Ryan Warren</h1>
            <div className={styles.subline}>
              <ExperienceItem name={linkedin.label} url={linkedin.url} />
              <span className={styles.dot} aria-hidden="true">
                •
              </span>
              <span data-nosnippet>ryan@war.re</span>
              <span className={styles.dot} aria-hidden="true">
                •
              </span>
              <ExperienceItem name={github.label} url={github.url} />
            </div>
          </div>
          <Experience heading={'Technical Experience'} />
          <ActivityList
            items={[
              <>
                Experience using <LinkList links={resume.skills.technologies} /> using{' '}
                <LinkList links={resume.skills.editors} lastSeparator=" & " />
              </>,
              resume.focus,
            ]}
          />
          <Experience heading={'Relevant Work Experience'} />
          {resume.work.map((role, index) => (
            <Activity
              key={`${role.company}-${role.start}`}
              name={role.title}
              team={role.team}
              company={role.company}
              // The company links only where it first appears in a run of its roles.
              companyLink={
                resume.work[index - 1]?.company === role.company ? undefined : role.companyUrl
              }
              start={monthLabel(role.start)}
              end={endLabel(role.end)}
              items={highlights(role)}
            />
          ))}
          <Experience heading={'Related Activities'} />
          {resume.activities.map((activity) => (
            <Activity
              key={activity.name}
              name={
                activity.url ? (
                  <ExperienceItem name={activity.name} url={activity.url} />
                ) : (
                  activity.name
                )
              }
              start={monthLabel(activity.start)}
              end={endLabel(activity.end)}
              items={highlights(activity)}
            />
          ))}

          <Experience heading={'Education'} />
          {resume.education.map((school) => (
            <Activity
              key={school.institution}
              name={`${school.degree} ${school.institution}:`}
              end={`Graduated ${monthLabel(school.graduated)}`}
              items={school.highlights.map((text, index) => (
                <RichText key={index} text={text} />
              ))}
            />
          ))}
        </div>
      </main>
    </>
  )
}
