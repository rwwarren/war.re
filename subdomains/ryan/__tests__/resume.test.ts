import { readFileSync } from 'fs'
import path from 'path'
import {
  endLabel,
  fillYears,
  monthLabel,
  profile,
  resume,
  segments,
  type Resume,
} from '@/lib/resume'

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/

describe('monthLabel / endLabel', () => {
  it('shows an ISO month as the page does', () => {
    expect(monthLabel('2024-03')).toBe('March 2024')
    expect(monthLabel('2015-06')).toBe('June 2015')
  })

  it('shows a current entry as Present', () => {
    expect(endLabel(null)).toBe('Present')
    expect(endLabel('2021-02')).toBe('February 2021')
  })

  it('refuses something that is not a month', () => {
    expect(() => monthLabel('March 2024')).toThrow('Not a yyyy-MM month')
  })
})

describe('fillYears', () => {
  it('counts whole years from the start year to now', () => {
    const now = new Date('2026-07-18T00:00:00Z')
    expect(fillYears('for {years} years', '2010-01', now)).toBe('for 16 years')
  })

  it('leaves text without the placeholder alone', () => {
    expect(fillYears('no placeholder', '2010-01')).toBe('no placeholder')
  })
})

describe('segments', () => {
  it('splits text into plain runs and links, in order', () => {
    expect(segments('Used [Authy](https://www.authy.com) for 2FA')).toEqual([
      'Used ',
      { name: 'Authy', url: 'https://www.authy.com' },
      ' for 2FA',
    ])
  })

  it('handles links at either end and back to back', () => {
    expect(segments('[a](https://a.example), [b](https://b.example)')).toEqual([
      { name: 'a', url: 'https://a.example' },
      ', ',
      { name: 'b', url: 'https://b.example' },
    ])
  })

  it('answers plain text as one run', () => {
    expect(segments('just text')).toEqual(['just text'])
  })
})

describe('profile', () => {
  it('finds a profile by network', () => {
    expect(profile('GitHub').url).toBe('https://github.com/rwwarren')
  })

  it('says which profile is missing', () => {
    const empty: Resume = { ...resume, profiles: [] }
    expect(() => profile('LinkedIn', empty)).toThrow('resume.json has no LinkedIn profile')
  })
})

// public/resume.json is what the page renders and what the resume MCP server
// serves agents, so these guard its shape.
describe('public/resume.json', () => {
  const raw = readFileSync(path.join(__dirname, '../public/resume.json'), 'utf8')
  const entries = [...resume.work, ...resume.activities]

  it('keeps the email address out (the page shows it, kept out of snippets)', () => {
    expect(raw).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/)
  })

  it('dates every entry with valid ISO months, start before end', () => {
    for (const entry of entries) {
      expect(entry.start).toMatch(MONTH)
      if (entry.end !== null) {
        expect(entry.end).toMatch(MONTH)
        expect(entry.start <= entry.end).toBe(true)
      }
    }
    for (const school of resume.education) expect(school.graduated).toMatch(MONTH)
  })

  it('lists work newest first', () => {
    const starts = resume.work.map((role) => role.start)
    expect(starts).toEqual([...starts].sort().reverse())
  })

  it('links only to https addresses', () => {
    const urls = [
      resume.url,
      ...resume.profiles.map((p) => p.url),
      ...resume.skills.technologies.map((s) => s.url),
      ...resume.skills.editors.map((s) => s.url),
      ...resume.work.map((role) => role.companyUrl),
      ...resume.activities.map((activity) => activity.url),
      ...resume.education.map((school) => school.url),
      ...[...entries, ...resume.education]
        .flatMap((entry) => entry.highlights)
        .flatMap(segments)
        .flatMap((part) => (typeof part === 'string' ? [] : [part.url])),
    ].filter((url) => url !== undefined)
    for (const url of urls) expect(url).toMatch(/^https:\/\//)
  })

  it('writes every link in highlights as [text](url), with nothing half-formed left', () => {
    for (const text of [...entries, ...resume.education].flatMap((entry) => entry.highlights)) {
      for (const part of segments(text)) {
        if (typeof part === 'string') expect(part).not.toMatch(/\]\(|\[[^\]]*\]/)
      }
    }
  })

  it('uses {years} only where an entry has a start to count from', () => {
    for (const school of resume.education) {
      for (const text of school.highlights) expect(text).not.toContain('{years}')
    }
    expect(resume.focus).not.toContain('{years}')
  })
})
