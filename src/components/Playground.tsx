import { useEffect, useRef, useState } from 'react'
import { tech } from '../data/portfolio'
import { Playground as Engine, type UiState } from '../lib/playground'

const btn =
  'cursor-pointer rounded-full border border-line bg-chip px-4 py-0.5 text-sm text-mut transition hover:border-acc hover:text-fg active:scale-95 disabled:cursor-default disabled:opacity-40'

export default function Playground() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | null>(null)
  const [ui, setUi] = useState<UiState>({
    gravity: true,
    mode: 'idle',
    sound: false,
    caption: '',
  })

  useEffect(() => {
    const e = new Engine(canvas.current!, tech, setUi)
    engine.current = e
    return () => e.destroy()
  }, [])

  const playing = ui.mode === 'play'
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <canvas
        ref={canvas}
        role="img"
        aria-label="Playground of floating technology bubbles. Drag a bubble to throw it, click empty space to add another, or press Play to hunt bugs."
        className="block h-[360px] w-full cursor-crosshair touch-none rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_100%,color-mix(in_oklab,var(--acc)_12%,transparent),transparent_70%)] lg:h-[min(62vh,480px)]"
      />
      <div className="flex flex-wrap justify-center gap-2.5">
        <button type="button" className={`${btn} border-acc text-acc`} onClick={() => engine.current?.togglePlay()}>
          {playing ? 'Stop' : ui.mode === 'over' ? 'Play again' : 'Play'}
        </button>
        <button type="button" className={btn} disabled={playing} aria-pressed={ui.gravity} onClick={() => engine.current?.toggleGravity()}>
          {ui.gravity ? 'Gravity on' : 'Gravity off'}
        </button>
        <button type="button" className={btn} disabled={playing} onClick={() => engine.current?.shake()}>
          Shake
        </button>
        <button type="button" className={btn} onClick={() => engine.current?.reset()}>
          Reset
        </button>
        <button
          type="button"
          className={ui.sound ? `${btn} border-acc text-fg` : btn}
          aria-pressed={ui.sound}
          aria-label="Toggle sound effects"
          onClick={() => engine.current?.toggleSound()}
        >
          {ui.sound ? 'SFX on' : 'SFX off'}
        </button>
      </div>
      <p aria-live="polite" className="min-h-6 text-center text-sm text-mut">{ui.caption}</p>
    </div>
  )
}
