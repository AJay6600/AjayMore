import { profile, roles } from '../data/portfolio'
import ExternalLink from './ExternalLink'

export default function Experience() {
  return (
    <div>
      <ExternalLink href={profile.companyUrl} className="mb-1 inline-block font-medium transition-colors hover:text-acc">
        {profile.company} <span className="text-mut">↗</span>
      </ExternalLink>
      <ul>
        {roles.map((r) => (
          <li key={r.title} className="flex items-baseline justify-between gap-4 py-[0.3rem]">
            <span className={r.current ? 'text-fg' : 'text-mut'}>{r.title}</span>
            <span className="text-[0.9rem] text-right text-mut">{r.period}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
