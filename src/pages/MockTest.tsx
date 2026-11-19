import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Gauge,
  ListChecks,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Wrench,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { evaluateMockTest, mockFaultLabels, mockStages } from '../content/mockTest'
import type { MockFaultSeverity } from '../content/mockTest'
import { ProgressBar } from '../components/ProgressBar'

type Phase = 'intro' | 'running' | 'result'

interface Fault {
  stageId: string
  severity: MockFaultSeverity
}

const TOTAL_SECONDS = 45 * 60

const stageIcons: Record<string, LucideIcon> = {
  briefing: ListChecks,
  technical: Wrench,
  manoeuvres: Car,
  town: Gauge,
  autobahn: Flag,
  return: ClipboardCheck,
}

const severityStyles: Record<MockFaultSeverity, string> = {
  minor: 'border-amber/30 bg-amber-soft/60 text-ink',
  serious: 'border-brick/30 bg-brick-soft/60 text-brick',
  immediate: 'border-brick/40 bg-brick-soft text-brick',
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return `${minutes.toString().padStart(2, '0')}:${rest.toString().padStart(2, '0')}`
}

export function MockTest() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [stageIndex, setStageIndex] = useState(0)
  const [faults, setFaults] = useState<Fault[]>([])
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS)
  const [timerRunning, setTimerRunning] = useState(false)

  useEffect(() => {
    if (phase !== 'running' || !timerRunning) return
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [phase, timerRunning])

  const start = () => {
    setPhase('running')
    setStageIndex(0)
    setFaults([])
    setSecondsLeft(TOTAL_SECONDS)
    setTimerRunning(true)
    window.scrollTo(0, 0)
  }

  const exit = () => {
    setPhase('intro')
    setTimerRunning(false)
    window.scrollTo(0, 0)
  }

  const addFault = (severity: MockFaultSeverity) => {
    setFaults((current) => [...current, { stageId: mockStages[stageIndex].id, severity }])
  }

  const removeFault = (index: number) => {
    setFaults((current) => current.filter((_, faultIndex) => faultIndex !== index))
  }

  const nextStage = () => {
    if (stageIndex + 1 >= mockStages.length) {
      setPhase('result')
      setTimerRunning(false)
      window.scrollTo(0, 0)
      return
    }
    setStageIndex((current) => current + 1)
    window.scrollTo(0, 0)
  }

  if (phase === 'intro') {
    return (
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy">
          <ClipboardCheck className="h-3 w-3" />
          Mock practical test
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-[38px]">
          45-minute mock practical test
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Run through the shape of the German practical test: technical questions, the
          Grundfahraufgaben, town driving and the Autobahn. Mark faults as you go and get an
          examiner-style result with links to the lessons to review.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-line bg-card p-4">
            <Clock className="h-4 w-4 text-navy" />
            <p className="mt-2 text-[13px] font-bold text-ink">45 minutes</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink-soft">A realistic time box for the drive.</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-4">
            <Wrench className="h-4 w-4 text-navy" />
            <p className="mt-2 text-[13px] font-bold text-ink">3 technical questions</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink-soft">Show-me and tell-me checks before moving.</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-4">
            <Car className="h-4 w-4 text-navy" />
            <p className="mt-2 text-[13px] font-bold text-ink">Grundfahraufgaben</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink-soft">Right reverse, parking, emergency braking, turning.</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-4">
            <Flag className="h-4 w-4 text-navy" />
            <p className="mt-2 text-[13px] font-bold text-ink">Town + Autobahn</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink-soft">Junctions, trams, cyclists, merging and exits.</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold text-ink">Ready to start?</h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
              Use it alone or with your instructor. Be honest with the fault buttons — the result is
              only useful if the marks are realistic.
            </p>
          </div>
          <button
            type="button"
            onClick={start}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber px-4 py-2.5 text-xs font-bold text-navy transition-colors hover:bg-amber/90 dark:text-navy-deep"
          >
            <Play className="h-3.5 w-3.5" />
            Start mock test
          </button>
        </div>

        <p className="mt-4 flex gap-2 rounded-2xl border border-amber/30 bg-amber-soft/60 px-4 py-3 text-[11.5px] leading-relaxed text-ink-soft">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
          This is a self-assessment, not an official exam result. It does not replace your driving
          instructor, the examiner or the current traffic rules.
        </p>
      </div>
    )
  }

  if (phase === 'result') {
    const severities = faults.map((fault) => fault.severity)
    const result = evaluateMockTest(severities)
    const immediate = severities.filter((severity) => severity === 'immediate').length
    const serious = severities.filter((severity) => severity === 'serious').length
    const minor = severities.filter((severity) => severity === 'minor').length
    const timeUsed = TOTAL_SECONDS - secondsLeft

    const reviewedIds = new Set(faults.map((fault) => fault.stageId))
    const reviewLinks = Array.from(
      new Map(
        mockStages
          .filter((stage) => reviewedIds.has(stage.id) || reviewedIds.size === 0)
          .flatMap((stage) => stage.related)
          .map((link) => [link.to, link]),
      ).values(),
    )

    return (
      <div>
        <div className={`rounded-2xl p-6 text-center text-white sm:p-10 ${result.passed ? 'bg-navy' : 'bg-brick'}`}>
          {result.passed ? (
            <Trophy className="mx-auto h-9 w-9 text-amber" />
          ) : (
            <XCircle className="mx-auto h-9 w-9 text-white" />
          )}
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-amber">
            Mock practical test complete
          </p>
          <p className="mt-2 text-5xl font-black tracking-tight">{result.passed ? 'Pass' : 'Not yet'}</p>
          <p className="mx-auto mt-2 max-w-lg text-[12.5px] leading-relaxed text-slate-200">{result.reason}</p>
          <p className="mt-3 text-[11px] font-semibold text-amber">
            Time used: {formatTime(timeUsed)} · Minor {minor} · Serious {serious} · Immediate {immediate}
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-amber/30 bg-amber-soft/60 p-4 text-center">
            <p className="text-2xl font-black text-ink">{minor}</p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">Minor faults</p>
          </div>
          <div className="rounded-2xl border border-brick/20 bg-brick-soft/60 p-4 text-center">
            <p className="text-2xl font-black text-brick">{serious}</p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">Serious faults</p>
          </div>
          <div className="rounded-2xl border border-brick/30 bg-brick-soft p-4 text-center">
            <p className="text-2xl font-black text-brick">{immediate}</p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">Immediate fails</p>
          </div>
        </div>

        <section className="mt-6">
          <h2 className="text-lg font-bold tracking-tight text-ink">Fault log</h2>
          {faults.length === 0 ? (
            <p className="mt-2 rounded-2xl border border-forest/20 bg-forest-soft/60 px-4 py-3 text-[11.5px] text-ink-soft">
              No faults recorded. Repeat the mock test in a different area before test day.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {mockStages.map((stage) => {
                const stageFaults = faults
                  .map((fault, index) => ({ ...fault, index }))
                  .filter((fault) => fault.stageId === stage.id)
                if (stageFaults.length === 0) return null
                return (
                  <div key={stage.id} className="rounded-xl border border-line bg-card p-3.5">
                    <p className="text-[11.5px] font-bold text-ink">{stage.title}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {stageFaults.map((fault) => (
                        <span
                          key={`${fault.stageId}-${fault.index}`}
                          className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${severityStyles[fault.severity]}`}
                        >
                          {mockFaultLabels[fault.severity]}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-bold tracking-tight text-ink">Review next</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {reviewLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex items-center gap-1 rounded-xl border border-line bg-card px-3 py-2 text-[10.5px] font-semibold text-navy hover:border-navy/30 hover:underline"
              >
                {link.label}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-bold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Try again
          </button>
          <Link
            to="/mainz-guide"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-xs font-semibold text-navy hover:border-navy/30"
          >
            <MapPin className="h-3.5 w-3.5" />
            Mainz guide
          </Link>
          <Link
            to="/technical-questions"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-xs font-semibold text-navy hover:border-navy/30"
          >
            <Wrench className="h-3.5 w-3.5" />
            Technical questions
          </Link>
        </div>
      </div>
    )
  }

  const stage = mockStages[stageIndex]
  const Icon = stageIcons[stage.id] ?? ClipboardCheck
  const stageFaults = faults
    .map((fault, index) => ({ ...fault, index }))
    .filter((fault) => fault.stageId === stage.id)

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={exit}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-soft transition-colors hover:text-navy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Exit mock test
        </button>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-card px-2.5 py-1.5 text-[12px] font-bold tabular-nums text-navy">
            <Clock className="h-3.5 w-3.5" />
            {formatTime(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={() => setTimerRunning((current) => !current)}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-card text-ink-soft hover:text-navy"
            aria-label={timerRunning ? 'Pause timer' : 'Resume timer'}
          >
            {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      <div className="mt-3">
        <ProgressBar value={stageIndex + 1} total={mockStages.length} tone="green" />
        <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
          Stage {stageIndex + 1} of {mockStages.length}
        </p>
      </div>

      <section className="mt-4 rounded-2xl border border-line bg-card p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy/8 text-navy">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">{stage.duration}</p>
            <h1 className="mt-0.5 text-xl font-bold tracking-tight text-ink sm:text-2xl">{stage.title}</h1>
            <p className="mt-0.5 text-[11px] font-semibold text-ink-soft">{stage.germanTerm}</p>
          </div>
        </div>

        <p className="mt-3 text-[12px] leading-relaxed text-ink-soft">{stage.description}</p>

        <ul className="mt-4 space-y-2">
          {stage.checkpoints.map((checkpoint) => (
            <li key={checkpoint} className="flex gap-2 text-[12px] leading-relaxed text-ink-soft">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
              <span>{checkpoint}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl bg-paper p-3.5">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">Examiner focus</p>
          <ul className="mt-1.5 space-y-1">
            {stage.examinerFocus.map((focus) => (
              <li key={focus} className="text-[11.5px] leading-relaxed text-ink">
                {focus}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">Mark a fault in this stage</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => addFault('minor')}
              className="rounded-xl border border-amber/30 bg-amber-soft/60 px-3 py-2 text-[10.5px] font-bold text-ink transition-colors hover:border-amber"
            >
              + Minor fault
            </button>
            <button
              type="button"
              onClick={() => addFault('serious')}
              className="rounded-xl border border-brick/25 bg-brick-soft/60 px-3 py-2 text-[10.5px] font-bold text-brick transition-colors hover:border-brick/50"
            >
              + Serious fault
            </button>
            <button
              type="button"
              onClick={() => addFault('immediate')}
              className="rounded-xl border border-brick/35 bg-brick-soft px-3 py-2 text-[10.5px] font-bold text-brick transition-colors hover:border-brick"
            >
              + Immediate fail
            </button>
          </div>

          {stageFaults.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {stageFaults.map((fault) => (
                <button
                  key={`${fault.stageId}-${fault.index}`}
                  type="button"
                  onClick={() => removeFault(fault.index)}
                  className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${severityStyles[fault.severity]}`}
                  title="Remove fault"
                >
                  {mockFaultLabels[fault.severity]} ×
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-3">
          {stage.related.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-navy hover:underline"
            >
              {link.label}
              <ArrowRight className="h-3 w-3" />
            </Link>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStageIndex((current) => Math.max(0, current - 1))}
            disabled={stageIndex === 0}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
              stageIndex === 0
                ? 'cursor-not-allowed bg-line text-ink-soft/60'
                : 'border border-line bg-card text-ink hover:border-navy/30'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
          <button
            type="button"
            onClick={nextStage}
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-bold text-white hover:bg-navy-deep"
          >
            {stageIndex + 1 >= mockStages.length ? 'See result' : 'Next stage'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  )
}
