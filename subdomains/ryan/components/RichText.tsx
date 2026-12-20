import ExperienceItem, { type ExperienceItemProps } from '@/components/ExperienceItem'
import { segments } from '@/lib/resume'

/** Text from resume.json, with its [text](url) links rendered as links. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {segments(text).map((part, index) =>
        typeof part === 'string' ? part : <ExperienceItem key={index} {...part} />
      )}
    </>
  )
}

/**
 * Links in a run, "a, b, c": or "a, b & c" when `lastSeparator` is " & ".
 */
export function LinkList({
  links,
  lastSeparator = ', ',
}: {
  links: ExperienceItemProps[]
  lastSeparator?: string
}) {
  return (
    <>
      {links.map((link, index) => [
        index > 0 && (index === links.length - 1 ? lastSeparator : ', '),
        <ExperienceItem key={index} name={link.name} url={link.url} />,
      ])}
    </>
  )
}
