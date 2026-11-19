export type MockFaultSeverity = 'minor' | 'serious' | 'immediate'

export interface MockStage {
  id: string
  title: string
  germanTerm: string
  duration: string
  description: string
  checkpoints: string[]
  examinerFocus: string[]
  related: { label: string; to: string }[]
}

export const mockFaultLabels: Record<MockFaultSeverity, string> = {
  minor: 'Minor fault',
  serious: 'Serious fault',
  immediate: 'Immediate fail',
}

export const mockStages: MockStage[] = [
  {
    id: 'briefing',
    title: 'Briefing and cockpit',
    germanTerm: 'Vorbereitung und Cockpit',
    duration: '5 min',
    description: 'Start calmly, set the car up and show the examiner you have a repeatable routine.',
    checkpoints: [
      'Documents ready: licence, registration and any required glasses.',
      'Seat, head restraint, steering wheel and mirrors adjusted.',
      'Seat belt fastened; doors closed; gear in P or neutral.',
      'Warning lights checked and safety equipment located.',
      'Examiner brief understood; ask if anything is unclear.',
    ],
    examinerFocus: [
      'A calm, complete cockpit drill before moving.',
      'Knowing where the warning triangle, first-aid kit and warning vest are.',
    ],
    related: [
      { label: 'Cockpit drill', to: '/scenario/cockpit-drill' },
      { label: 'Test-day checklist', to: '/checklists' },
    ],
  },
  {
    id: 'technical',
    title: 'Technical questions',
    germanTerm: 'Technische Fragen',
    duration: '5 min',
    description: 'Answer three show-me or tell-me questions about the car in short, clear German.',
    checkpoints: [
      'Show the P button or parking brake and explain how to secure the car.',
      'Locate the hazard warning switch and explain when to use it.',
      'Check tyre pressure and tread depth, or explain the checks.',
      'Locate the warning triangle, first-aid kit and warning vest.',
      'Name the main warning lights and the safe action for each.',
    ],
    examinerFocus: [
      'Short answers with the part, the check and the safe action.',
      'Do not guess. Say what you would check and ask if you are unsure.',
    ],
    related: [
      { label: 'Technical questions', to: '/technical-questions' },
      { label: 'Technical quiz', to: '/quiz' },
    ],
  },
  {
    id: 'manoeuvres',
    title: 'Grundfahraufgaben',
    germanTerm: 'Grundfahraufgaben',
    duration: '10 min',
    description: 'The examiner chooses basic manoeuvres. Slow, controlled observation matters more than speed.',
    checkpoints: [
      'Reversing around a right corner: stop past the corner, reverse slowly, keep close to the kerb.',
      'Reverse parking into a bay or parallel parking: mirrors, blind spot, correct angle, straighten.',
      'Forward parking into a bay: line up, watch the front corners, stop inside the markings.',
      'Emergency braking: react immediately, keep both hands on the wheel, stop safely.',
      'Turning around: choose a safe place, check all around and complete the movement calmly.',
    ],
    examinerFocus: [
      'All-round observation before and during every movement.',
      'Corrections are allowed; unsafe guesses and kerb contact are not.',
    ],
    related: [
      { label: 'Right reverse around corner', to: '/scenario/right-reverse-corner' },
      { label: 'Reverse bay parking', to: '/scenario/reverse-bay-parking' },
      { label: 'Parallel parking', to: '/scenario/parallel-parking' },
      { label: 'Emergency braking', to: '/scenario/emergency-braking' },
    ],
  },
  {
    id: 'town',
    title: 'Town driving',
    germanTerm: 'Fahren innerorts',
    duration: '10 min',
    description: 'Junctions, traffic lights, cyclists, pedestrians, trams and changing speed limits.',
    checkpoints: [
      'Right before left at unsigned junctions: look right, left, right again.',
      'Traffic lights: stop at the line, do not enter a junction you cannot clear.',
      'Right turns: check the right shoulder for cyclists and the crossing for pedestrians.',
      'Trams: keep tracks clear, stop behind a tram at a stop without an island.',
      '30 zones, pedestrian zones and traffic-calmed areas: read the signs early.',
      'Lane changes: mirror, signal, shoulder check, move smoothly.',
    ],
    examinerFocus: [
      'Observation rhythm: far ahead, mirrors, side roads, crossings.',
      'Speed that fits the limit, the traffic and the weather.',
    ],
    related: [
      { label: 'Right before left', to: '/scenario/right-before-left' },
      { label: 'Traffic lights', to: '/scenario/traffic-lights' },
      { label: 'Right hook and cyclists', to: '/scenario/right-turn-cyclist' },
      { label: 'Mainz local guide', to: '/mainz-guide' },
    ],
  },
  {
    id: 'autobahn',
    title: 'Autobahn',
    germanTerm: 'Autobahnfahrt',
    duration: '10 min',
    description: 'Merge at speed, keep right, overtake safely and leave the motorway in good time.',
    checkpoints: [
      'Use the full acceleration lane and match the speed of traffic.',
      'Mirror, indicate, shoulder check and merge without forcing anyone to brake.',
      'Keep right; use the left lane only for overtaking.',
      'Return right after overtaking when there is a safe gap.',
      'Read exit signs early, signal and use the deceleration lane.',
      'If traffic slows, form the Rettungsgasse immediately.',
    ],
    examinerFocus: [
      'Smooth speed adaptation and lane discipline.',
      'Observation and planning at high speed.',
    ],
    related: [
      { label: 'Autobahn merge', to: '/scenario/autobahn-merge' },
      { label: 'Autobahn exit', to: '/scenario/autobahn-exit' },
      { label: 'Rettungsgasse', to: '/scenario/rettungsgasse' },
    ],
  },
  {
    id: 'return',
    title: 'Return and secure',
    germanTerm: 'Zurückkehren und sichern',
    duration: '5 min',
    description: 'Finish the drive calmly, park safely and secure the car before the debrief.',
    checkpoints: [
      'Choose a legal parking space and signal early.',
      'Park inside the markings and keep a safe distance from other cars.',
      'Select P or the correct gear, apply the parking brake and switch off the engine.',
      'Check mirrors and blind spot before opening the door.',
      'Listen to the examiner’s feedback calmly and ask what to improve.',
    ],
    examinerFocus: [
      'A controlled finish, even if the drive did not go perfectly.',
      'Safe door opening and securing the car.',
    ],
    related: [
      { label: 'Parking checklist', to: '/checklists' },
      { label: 'Top mistakes', to: '/mistakes' },
    ],
  },
]

export function evaluateMockTest(faults: MockFaultSeverity[]): {
  passed: boolean
  reason: string
} {
  const immediate = faults.filter((fault) => fault === 'immediate').length
  const serious = faults.filter((fault) => fault === 'serious').length
  const minor = faults.filter((fault) => fault === 'minor').length

  if (immediate > 0) {
    return { passed: false, reason: 'An immediate fail fault was recorded.' }
  }
  if (serious > 1) {
    return { passed: false, reason: 'More than one serious fault was recorded.' }
  }
  if (serious === 1 && minor > 1) {
    return { passed: false, reason: 'One serious fault plus repeated minor faults.' }
  }
  if (minor > 3) {
    return { passed: false, reason: 'Too many minor faults were recorded.' }
  }
  if (serious === 1 || minor > 0) {
    return { passed: true, reason: 'Passed, but review the faults before test day.' }
  }
  return { passed: true, reason: 'Clean mock test. Keep the same routines on test day.' }
}
