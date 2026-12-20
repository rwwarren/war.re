import { render, screen } from '@testing-library/react'
import { LinkList, RichText } from '@/components/RichText'

describe('RichText', () => {
  it('renders [text](url) as a safe external link inside the text', () => {
    const { container } = render(
      <RichText text="Utilized 3rd party API ([Authy](https://www.authy.com)) for 2FA" />
    )
    expect(container).toHaveTextContent('Utilized 3rd party API (Authy) for 2FA')
    const link = screen.getByRole('link', { name: 'Authy' })
    expect(link).toHaveAttribute('href', 'https://www.authy.com')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders plain text with no links', () => {
    const { container } = render(<RichText text="Just text" />)
    expect(container).toHaveTextContent('Just text')
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})

describe('LinkList', () => {
  const links = [
    { name: 'Vim', url: 'https://www.vim.org/' },
    { name: 'IntelliJ', url: 'https://www.jetbrains.com/idea/' },
    { name: 'vscode', url: 'https://code.visualstudio.com/' },
  ]

  it('separates links with commas by default', () => {
    const { container } = render(<LinkList links={links} />)
    expect(container).toHaveTextContent('Vim, IntelliJ, vscode')
    expect(screen.getAllByRole('link')).toHaveLength(3)
  })

  it('puts lastSeparator before the last link', () => {
    const { container } = render(<LinkList links={links} lastSeparator=" & " />)
    expect(container).toHaveTextContent('Vim, IntelliJ & vscode')
  })

  it('renders a single link with no separator', () => {
    const { container } = render(<LinkList links={links.slice(0, 1)} lastSeparator=" & " />)
    expect(container).toHaveTextContent(/^Vim$/)
  })
})
