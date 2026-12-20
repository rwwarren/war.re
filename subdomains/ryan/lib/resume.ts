// The resume's content lives in public/resume.json, which is served as-is at
// https://ryan.war.re/resume.json. The /n page renders from it, and the resume
// MCP server (https://mcp.wrixton.xyz/resume/mcp, in the rwwarren/mcp repo)
// reads it from there, so the page and what agents see never disagree. Edit
// the JSON, not the page.
//
// Two conventions in its text:
// - A Markdown-style link, [text](https://...), renders as a link.
// - {years} in a highlight is the whole years from its entry's start year to
//   now, worked out when the page renders (and by the MCP server when it
//   answers), so it never goes stale.
//
// Months are ISO, "2024-03". An `end` of null means the entry is current.
// The email address is deliberately not in the JSON: the page shows it as
// plain text kept out of search snippets, and a public JSON file would hand
// it to every scraper.
import { format, isValid, parse } from 'date-fns'
import data from '@/public/resume.json'

export type Link = { name: string; url: string }

export type Profile = { network: string; label: string; url: string }

export type Role = {
  title: string
  company: string
  companyUrl?: string
  team?: string
  start: string
  end: string | null
  highlights: string[]
}

export type Activity = {
  name: string
  url?: string
  start: string
  end: string | null
  highlights: string[]
}

export type Education = {
  degree: string
  institution: string
  url?: string
  graduated: string
  highlights: string[]
}

export type Resume = {
  name: string
  location: string
  url: string
  profiles: Profile[]
  skills: { technologies: Link[]; editors: Link[] }
  focus: string
  work: Role[]
  activities: Activity[]
  education: Education[]
}

export const resume: Resume = data

/** "2024-03" as the page shows it: "March 2024". */
export function monthLabel(month: string): string {
  const date = parse(month, 'yyyy-MM', new Date())
  if (!isValid(date)) throw new Error(`Not a yyyy-MM month: "${month}"`)
  return format(date, 'MMMM yyyy')
}

/** An entry's end as the page shows it: its month, or "Present" while it's current. */
export function endLabel(end: string | null): string {
  return end === null ? 'Present' : monthLabel(end)
}

/** Fills in {years}: the whole years from `start`'s year to `now`'s. */
export function fillYears(text: string, start: string, now: Date = new Date()): string {
  return text.replaceAll('{years}', String(now.getFullYear() - Number(start.slice(0, 4))))
}

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Text split into plain runs and its [text](url) links, in order. */
export function segments(text: string): Array<string | Link> {
  const parts: Array<string | Link> = []
  let last = 0
  for (const match of text.matchAll(LINK)) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    parts.push({ name: match[1], url: match[2] })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

/** The profile on `network` ("LinkedIn", "GitHub"). */
export function profile(network: string, from: Resume = resume): Profile {
  const found = from.profiles.find((p) => p.network === network)
  if (!found) throw new Error(`resume.json has no ${network} profile`)
  return found
}
