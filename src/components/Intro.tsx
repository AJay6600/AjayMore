import { profile } from '../data/portfolio'
import ExternalLink from './ExternalLink'

export default function Intro() {
  return (
    <header>
      <h1 className="mb-1 text-[clamp(2rem,3vw,3rem)] leading-[1.1] font-semibold tracking-tight">{profile.name}</h1>
      <p className="text-mut">
        <span className="text-acc">{profile.title}</span> at{' '}
        <ExternalLink href={profile.companyUrl} className="text-fg underline decoration-line underline-offset-4 transition-colors hover:text-acc hover:decoration-acc">
          {profile.company}
        </ExternalLink>
        . {profile.tagline}
      </p>
    </header>
  )
}
