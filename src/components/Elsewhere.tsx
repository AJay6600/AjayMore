import { links } from '../data/portfolio'
import ExternalLink from './ExternalLink'

export default function Elsewhere() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1">
      {links.map((l) => (
        <li key={l.label}>
          <ExternalLink href={l.href} className="text-mut transition-colors hover:text-acc">{l.label}</ExternalLink>
        </li>
      ))}
    </ul>
  )
}
