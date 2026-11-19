import { C, Marker } from '../primitives'

const cockpitControls = [
  {
    n: 1,
    title: 'Curved display',
    text: '10.25-inch driver display and 10.7-inch control display in one curved panel.',
    highlight: false,
  },
  {
    n: 2,
    title: 'Gear selector',
    text: 'Toggle D, N or R. The lever springs back to the centre when released.',
    highlight: false,
  },
  {
    n: 3,
    title: 'P button / parking brake',
    text: 'Press P on the centre console to engage Park and the parking brake.',
    highlight: true,
  },
  {
    n: 4,
    title: 'Start/Stop',
    text: 'Switches the drive-ready state on or off. Keep the brake pedal pressed.',
    highlight: false,
  },
  {
    n: 5,
    title: 'Automatic Hold',
    text: 'Holds the car at a stop without keeping your foot on the brake.',
    highlight: false,
  },
  {
    n: 6,
    title: 'My Modes',
    text: 'Selects the driving mode, for example Personal, Sport or Efficient.',
    highlight: false,
  },
  {
    n: 7,
    title: 'Hazard warning lights',
    text: 'Use when stopped in a dangerous place or while securing a breakdown.',
    highlight: false,
  },
  {
    n: 8,
    title: 'Parking Assistant',
    text: 'Camera and park-distance view on the control display.',
    highlight: false,
  },
]

export function AutomaticCockpit() {
  return (
    <div className="grid gap-4 rounded-2xl border border-line bg-card p-4 sm:p-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div>
        <svg
          viewBox="0 0 560 460"
          role="img"
          aria-label="Simplified BMW X2 2025 automatic cockpit with the P button and main controls marked"
          className="h-auto w-full rounded-xl bg-[#eef2f5]"
        >
          <title>BMW X2 2025 automatic cockpit guide</title>
          <defs>
            <linearGradient id="x2-dash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id="x2-screen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#111827" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          <rect width="560" height="460" fill="#eef2f5" />
          <path d="M0 0 H560 V66 Q280 100 0 66 Z" fill="#dbeafe" />
          <path d="M0 0 H560 V26 Q280 52 0 26 Z" fill="#bfdbfe" opacity="0.7" />
          <path d="M0 58 Q280 94 560 58 L560 166 Q280 206 0 166 Z" fill="url(#x2-dash)" />
          <path d="M0 58 Q280 94 560 58 L560 78 Q280 114 0 78 Z" fill="#0f172a" opacity="0.55" />

          <path
            d="M42 118 Q280 150 518 118 L518 204 Q280 238 42 204 Z"
            fill="url(#x2-screen)"
            stroke="#020617"
            strokeWidth="3"
          />
          <rect x="58" y="130" width="178" height="60" rx="10" fill="#0b1220" stroke="#334155" />
          <line x1="245" y1="130" x2="245" y2="190" stroke="#334155" />
          <rect x="258" y="130" width="246" height="60" rx="10" fill="#0b1220" stroke="#334155" />

          <text x="72" y="146" fontSize="8" fill="#94a3b8">READY</text>
          <text x="72" y="175" fontSize="24" fontWeight="800" fill="#f8fafc">0</text>
          <text x="94" y="175" fontSize="9" fill="#94a3b8">km/h</text>
          <text x="222" y="146" textAnchor="end" fontSize="8" fill="#94a3b8">GEAR</text>
          <text x="222" y="173" textAnchor="end" fontSize="20" fontWeight="800" fill={C.amber}>P</text>
          <rect x="72" y="181" width="70" height="3" rx="1.5" fill="#334155" />
          <rect x="72" y="181" width="44" height="3" rx="1.5" fill={C.path} />

          <text x="270" y="146" fontSize="8" fill="#94a3b8">PARKING ASSISTANT</text>
          <path d="M276 178 L312 154 L348 178" fill="none" stroke={C.path} strokeWidth="2" />
          <path d="M390 178 L426 154 L462 178" fill="none" stroke={C.path} strokeWidth="2" />
          <rect x="354" y="154" width="40" height="20" rx="5" fill="#1e293b" stroke="#475569" />
          <text x="374" y="168" textAnchor="middle" fontSize="10" fontWeight="800" fill="#f8fafc">P</text>

          <g transform="translate(180 340)">
            <circle r="100" fill="none" stroke="#111827" strokeWidth="24" />
            <circle r="88" fill="none" stroke="#374151" strokeWidth="2" opacity="0.6" />
            <path d="M-88 0 H-30 M30 0 H88" stroke="#111827" strokeWidth="20" strokeLinecap="round" />
            <path d="M0 -24 V70" stroke="#111827" strokeWidth="18" strokeLinecap="round" />
            <circle r="34" fill="#111827" />
            <circle r="25" fill="#1f2937" stroke="#475569" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#e2e8f0">X2</text>
          </g>

          <path d="M318 240 L520 226 L538 438 L314 452 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
          <path d="M330 252 L508 240 L518 332 L330 344 Z" fill="#94a3b8" />
          <path d="M330 344 L518 332 L538 438 L314 452 Z" fill="#b6c2cc" />
          <path d="M334 350 L514 338 L528 418 L320 430 Z" fill="#a8b6c2" opacity="0.7" />

          <ellipse cx="362" cy="304" rx="34" ry="24" fill="#64748b" />
          <rect x="350" y="276" width="24" height="44" rx="10" fill="#111827" />
          <rect x="354" y="282" width="16" height="16" rx="5" fill="#475569" />
          <text x="326" y="292" fontSize="8" fontWeight="700" fill="#f8fafc">R</text>
          <text x="326" y="304" fontSize="8" fontWeight="700" fill="#f8fafc">N</text>
          <text x="326" y="316" fontSize="8" fontWeight="700" fill="#f8fafc">D</text>

          <circle cx="455" cy="304" r="32" fill="none" stroke={C.amber} strokeWidth="2" strokeDasharray="5 4" opacity="0.85" />
          <circle cx="455" cy="304" r="22" fill="#111827" stroke={C.amber} strokeWidth="4" />
          <text x="455" y="312" textAnchor="middle" fontSize="18" fontWeight="800" fill="#f8fafc">P</text>
          <circle cx="455" cy="328" r="3" fill={C.amber} />

          <circle cx="362" cy="388" r="18" fill="#111827" stroke="#475569" />
          <path d="M362 380 V388 M355 383 A 8 8 0 1 0 369 383" fill="none" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />

          <rect x="392" y="366" width="36" height="22" rx="6" fill="#1f2937" stroke="#475569" />
          <text x="410" y="381" textAnchor="middle" fontSize="7" fontWeight="700" fill="#e2e8f0">MODE</text>

          <rect x="436" y="366" width="44" height="22" rx="6" fill="#1f2937" stroke="#475569" />
          <text x="458" y="381" textAnchor="middle" fontSize="7" fontWeight="700" fill="#e2e8f0">AUTO H</text>

          <rect x="392" y="410" width="36" height="24" rx="6" fill="#1f2937" stroke="#475569" />
          <path d="M410 416 L417 428 H403 Z" fill="none" stroke={C.amber} strokeWidth="2" strokeLinejoin="round" />
          <text x="410" y="431" textAnchor="middle" fontSize="6" fontWeight="800" fill={C.amber}>!</text>

          <circle cx="490" cy="422" r="16" fill="#1f2937" stroke="#475569" />
          <path d="M482 418 H498 M482 422 H498 M482 426 H498" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />

          <line x1="260" y1="112" x2="260" y2="120" stroke={C.navy} strokeWidth="2" />
          <line x1="340" y1="262" x2="350" y2="276" stroke={C.navy} strokeWidth="2" />
          <line x1="488" y1="304" x2="478" y2="304" stroke={C.amber} strokeWidth="2" />
          <line x1="336" y1="388" x2="344" y2="388" stroke={C.navy} strokeWidth="2" />
          <line x1="484" y1="352" x2="480" y2="366" stroke={C.navy} strokeWidth="2" />
          <line x1="414" y1="352" x2="410" y2="366" stroke={C.navy} strokeWidth="2" />
          <line x1="436" y1="422" x2="428" y2="422" stroke={C.navy} strokeWidth="2" />
          <line x1="382" y1="112" x2="382" y2="130" stroke={C.navy} strokeWidth="2" />

          <Marker x={260} y={112} n={1} tone="navy" />
          <Marker x={340} y={262} n={2} tone="navy" />
          <Marker x={500} y={304} n={3} tone="amber" />
          <Marker x={330} y={388} n={4} tone="navy" />
          <Marker x={484} y={352} n={5} tone="navy" />
          <Marker x={414} y={352} n={6} tone="navy" />
          <Marker x={444} y={422} n={7} tone="navy" />
          <Marker x={382} y={112} n={8} tone="navy" />
        </svg>
        <p className="mt-2 text-[10px] leading-relaxed text-ink-soft">
          Simplified guide based on the BMW X2 (U10). Button positions can vary by trim and market.
        </p>
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">BMW X2 (2025)</p>
        <h3 className="mt-1 text-[15px] font-bold tracking-tight text-ink">Cockpit controls</h3>
        <p className="mt-1.5 text-[11px] leading-relaxed text-ink-soft">
          Find the P button before you drive off. On the X2 it is the electronic parking brake: pressing
          it engages Park and the parking brake.
        </p>
        <ul className="mt-3 space-y-2.5">
          {cockpitControls.map((control) => (
            <li key={control.n} className="flex gap-2.5">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                  control.highlight
                    ? 'bg-amber text-navy ring-2 ring-amber/40'
                    : 'bg-navy text-white'
                }`}
              >
                {control.n}
              </span>
              <div className="min-w-0">
                <p className="text-[11.5px] font-bold leading-snug text-ink">{control.title}</p>
                <p className="text-[10.5px] leading-relaxed text-ink-soft">{control.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
