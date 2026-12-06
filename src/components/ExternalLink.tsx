import type { ReactNode } from 'react'

interface Props { href: string; className?: string; children: ReactNode }

export default function ExternalLink({ href, className = '', children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
