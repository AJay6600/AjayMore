import { tech } from '../data/portfolio'

export default function TechStack() {
  return (
    <ul className="flex flex-wrap gap-[0.4rem]">
      {tech.map((t) => (
        <li
          key={t}
          className="cursor-default rounded-full border border-line bg-chip px-[0.7rem] py-[0.1rem] text-[0.9rem] text-mut transition hover:-translate-y-0.5 hover:border-acc hover:text-fg"
        >
          {t}
        </li>
      ))}
    </ul>
  )
}
