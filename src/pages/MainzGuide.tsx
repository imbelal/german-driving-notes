import {
  ArrowRight,
  Bike,
  ClipboardCheck,
  Construction,
  Gauge,
  Info,
  Leaf,
  MapPin,
  Route,
  Signpost,
  SquareParking,
  TramFront,
  Waves,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { mainzGuideSections } from '../content/mainz'

const sectionIcons: Record<string, LucideIcon> = {
  trams: TramFront,
  bikes: Bike,
  zones: Gauge,
  roadworks: Construction,
  bridges: Waves,
  parking: SquareParking,
  environment: Leaf,
  'tuv-area': Signpost,
  route: Route,
  practice: MapPin,
  'test-day': ClipboardCheck,
}

export function MainzGuide() {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy">
          <MapPin className="h-3 w-3" />
          Mainz local guide
        </span>
        <span className="text-[11px] font-medium text-ink-soft">City traffic, trams, bikes and test-day notes</span>
      </div>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-[38px]">Driving in Mainz</h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Mainz mixes narrow city streets, trams, heavy cycling traffic and frequent roadworks with
        fast Autobahn connections. Use this guide to prepare for the local situations you are
        likely to meet, then practise them with your instructor.
      </p>

      <div className="mt-5 flex gap-3 rounded-2xl border border-amber/30 bg-amber-soft/60 px-4 py-3 text-[11.5px] leading-relaxed text-ink-soft">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
        <p>
          This is local study context, not a list of official exam routes. Streets and roadworks
          change, so always follow the signs, your instructor and the examiner’s instructions.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {mainzGuideSections.map((section) => {
          const Icon = sectionIcons[section.id] ?? MapPin
          return (
            <section key={section.id} className="print-card flex flex-col rounded-2xl border border-line bg-card p-5">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy/8 text-navy">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[15px] font-bold tracking-tight text-ink">{section.title}</h2>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
                    {section.germanTerm}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[12px] leading-relaxed text-ink-soft">{section.summary}</p>

              <ul className="mt-3 flex-1 space-y-2">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-2 text-[11.5px] leading-relaxed text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {section.related && (
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-3">
                  {section.related.map((link) => (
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
              )}
            </section>
          )
        })}
      </div>

      <section className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-amber">
            <ClipboardCheck className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-white">Put it together in a mock test</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Technical questions, Grundfahraufgaben, town driving and Autobahn — scored like an examiner.
            </p>
          </div>
        </div>
        <Link
          to="/mock-test"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber px-4 py-2.5 text-xs font-bold text-navy transition-colors hover:bg-amber/90 dark:text-navy-deep"
        >
          Start mock test
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  )
}
