import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { C, Car, Label, PathArrow, RoadCanvas } from './diagrams/primitives'

type Direction = 'left' | 'right'

const stageTitles = ['Reverse out', 'Turn', 'Drive away']

export function BayExitChoice() {
  const [direction, setDirection] = useState<Direction | null>(null)
  const [stage, setStage] = useState(0)

  const choose = (next: Direction) => {
    setDirection(next)
    setStage(0)
  }

  const isLeft = direction === 'left'
  const car =
    !direction
      ? { x: 325, y: 455, rotate: 180 }
      : stage === 0
        ? { x: 325, y: 360, rotate: 180 }
        : stage === 1
          ? isLeft
            ? { x: 270, y: 345, rotate: -90 }
            : { x: 380, y: 345, rotate: 90 }
          : isLeft
            ? { x: 160, y: 345, rotate: -90 }
            : { x: 500, y: 345, rotate: 90 }

  const reversePath = isLeft
    ? 'M325 455 L325 360 Q300 350 270 345'
    : 'M325 455 L325 360 Q350 350 380 345'
  const drivePath = isLeft ? 'M270 345 L150 345' : 'M380 345 L510 345'
  const stageLabel = !direction
    ? 'Choose left or right'
    : stage === 0
      ? 'Reverse out'
      : stage === 1
        ? `Turn ${direction}`
        : `Drive ${direction}`
  const stageDetail = !direction
    ? 'Choose the examiner’s direction to see the exit.'
    : stage === 0
      ? 'Select reverse, check all around and back out of the bay into the aisle.'
      : stage === 1
        ? `Keep reversing and steer ${direction} until the car points ${direction}.`
        : `Select drive, check the mirrors and blind spot, then move away to the ${direction}.`

  return (
    <section id="bay-exit" className="print-card mt-6 rounded-2xl border border-line bg-card">
      <div className="border-b border-line px-4 py-3 sm:px-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">After parking</p>
        <h2 className="mt-0.5 text-[15px] font-bold text-ink">Drive left or right?</h2>
        <p className="mt-0.5 text-[11px] leading-relaxed text-ink-soft">
          The examiner may say <span className="font-semibold text-ink">„Bitte fahren Sie links weiter.“</span> or{' '}
          <span className="font-semibold text-ink">„Bitte fahren Sie rechts weiter.“</span> after you finish parking.
        </p>
      </div>

      <div className="p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => choose('left')}
            aria-pressed={direction === 'left'}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-bold transition-colors ${
              direction === 'left'
                ? 'border-amber bg-amber text-navy dark:text-navy-deep'
                : 'border-line bg-card text-ink-soft hover:border-navy/25 hover:text-ink'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Drive left
          </button>
          <button
            type="button"
            onClick={() => choose('right')}
            aria-pressed={direction === 'right'}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-bold transition-colors ${
              direction === 'right'
                ? 'border-amber bg-amber text-navy dark:text-navy-deep'
                : 'border-line bg-card text-ink-soft hover:border-navy/25 hover:text-ink'
            }`}
          >
            Drive right
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <RoadCanvas title="Leaving the parking bay to the left or right" label="Bay exit choice">
          <rect x="0" y="0" width="800" height="560" fill={C.bg} />
          <rect x="110" y="60" width="580" height="460" rx="22" fill="#e2e8f0" />
          <rect x="110" y="290" width="580" height="100" fill={C.asphalt} />
          <line x1="110" y1="390" x2="690" y2="390" stroke={C.line} strokeWidth="3" opacity="0.8" />
          <line x1="110" y1="520" x2="690" y2="520" stroke={C.line} strokeWidth="3" opacity="0.8" />
          {[220, 290, 360, 430, 500, 570, 640].map((x) => (
            <line key={x} x1={x} y1="390" x2={x} y2="520" stroke={C.line} strokeWidth="3" opacity="0.8" />
          ))}
          <rect x="290" y="390" width="70" height="130" fill={C.path} opacity="0.14" />
          <Car x={255} y={455} rotate={180} color={C.other} />
          <Car x={395} y={455} rotate={180} color={C.other} />
          {direction && stage >= 0 && <PathArrow d={reversePath} color={C.amber} dashed />}
          {direction && stage >= 2 && <PathArrow d={drivePath} color={C.path} />}
          <Car x={car.x} y={car.y} rotate={car.rotate} color={C.ego} dark={C.egoDark} label="You" />
          <Label x={400} y={270} text={stageLabel} tone={stage === 2 && direction ? 'green' : 'amber'} />
          <Label x={230} y={375} text="Car 1" />
          <Label x={430} y={375} text="Car 2" />
          <Label x={325} y={540} text="Empty bay" tone="green" />
        </RoadCanvas>

        <div className="mt-3 rounded-xl border border-line bg-paper p-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                {direction ? `Exit ${stage + 1} of 3` : 'Choose a direction'}
              </p>
              <h3 className="mt-1 text-[13px] font-bold text-ink">
                {direction ? stageTitles[stage] : 'Left or right?'}
              </h3>
              <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">{stageDetail}</p>
            </div>
          </div>

          {direction && (
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {stageTitles.map((title, index) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setStage(index)}
                  className={`rounded-lg border px-2 py-1.5 text-[10px] font-semibold transition-colors ${
                    stage === index
                      ? 'border-navy bg-navy text-white'
                      : 'border-line bg-card text-ink-soft hover:text-ink'
                  }`}
                >
                  {index + 1}. {index === 1 && direction ? `Turn ${direction}` : title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
