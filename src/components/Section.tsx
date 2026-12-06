import type { ReactNode } from 'react'

export default function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-[0.5rem] flex items-center gap-3 text-[0.85rem] font-medium text-mut after:h-px after:flex-1 after:bg-line after:content-['']">
        {title}
      </h2>
      {children}
    </section>
  )
}
