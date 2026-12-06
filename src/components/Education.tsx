import { education } from '../data/portfolio'

export default function Education() {
  return (
    <ul className="text-[0.9rem] text-mut">
      {education.map((e) => (
        <li key={e.degree} className="flex justify-between gap-4 py-[0.1rem]">
          <span>{e.degree}, {e.school}</span>
          <span className="whitespace-nowrap">{e.years}</span>
        </li>
      ))}
    </ul>
  )
}
