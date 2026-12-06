import Background from './components/Background'
import Education from './components/Education'
import Elsewhere from './components/Elsewhere'
import Experience from './components/Experience'
import Intro from './components/Intro'
import Playground from './components/Playground'
import Section from './components/Section'
import TechStack from './components/TechStack'
import { profile } from './data/portfolio'

export default function App() {
  return (
    <div className="grid min-h-screen lg:h-screen lg:grid-cols-2">
      <Background />
      <aside className="flex items-center justify-center border-b border-line p-6 lg:border-r lg:border-b-0">
        <Playground />
      </aside>
      <main className="flex flex-col justify-center px-6 py-10 lg:overflow-y-auto lg:px-[4vw] lg:py-4">
        <div className="flex max-w-[36rem] flex-col gap-[1.3rem]">
          <Intro />
          <Section title="About"><p className="leading-relaxed text-fg">{profile.about}</p></Section>
          <Section title="Experience"><Experience /></Section>
          <Section title="Technologies"><TechStack /></Section>
          <Section title="Education"><Education /></Section>
          <Section title="Elsewhere"><Elsewhere /></Section>
        </div>
      </main>
    </div>
  )
}
