export interface MainzGuideSection {
  id: string
  title: string
  germanTerm: string
  summary: string
  points: string[]
  related?: { label: string; to: string }[]
}

export const mainzGuideSections: MainzGuideSection[] = [
  {
    id: 'trams',
    title: 'Trams and tram stops',
    germanTerm: 'Straßenbahn und Haltestelle',
    summary:
      'Mainz has trams through the city centre and towards the Rhine. They are heavy, quiet and cannot steer around you.',
    points: [
      'Never stop or park on tram tracks. Keep the rails clear at junctions and traffic lights.',
      'At a tram stop without a safety island, stop behind the tram and wait while passengers get on or off.',
      'At a stop with an island, pass slowly and watch for passengers stepping into the road.',
      'Do not overtake a tram at a stop if passengers could be endangered. Follow the signs and markings.',
      'In rain, steel rails can be slippery. Brake and steer smoothly, especially when crossing them at an angle.',
    ],
    related: [
      { label: 'Right-turn cyclist check', to: '/scenario/right-turn-cyclist' },
      { label: 'Junction scanning', to: '/tips' },
    ],
  },
  {
    id: 'bikes',
    title: 'Bike streets and cycle lanes',
    germanTerm: 'Fahrradstraße und Radfahrstreifen',
    summary:
      'Mainz has strong cycling traffic and several bike streets. Cyclists often set the pace and can ride side by side.',
    points: [
      'In a Fahrradstraße, cyclists may ride side by side and have priority. Cars may only enter if permitted, and must give way.',
      'A Radfahrstreifen with a solid line is for cyclists only: no stopping and no parking.',
      'A Schutzstreifen with a dashed line may only be used if necessary, and never in a way that endangers cyclists.',
      'Keep at least 1.5 m when overtaking cyclists in town and 2 m outside built-up areas.',
      'Check the right shoulder before every right turn. Cyclists going straight have priority.',
    ],
    related: [
      { label: 'Right hook and cyclists', to: '/scenario/right-turn-cyclist' },
      { label: 'Overtaking cyclists', to: '/scenario/overtaking-cyclist' },
      { label: 'Shoulder check', to: '/scenario/mirrors-blind-spot' },
    ],
  },
  {
    id: 'zones',
    title: '30 zones, pedestrian zones and traffic calming',
    germanTerm: 'Tempo-30-Zone und Fußgängerzone',
    summary:
      'Many Mainz streets are 30 km/h zones or traffic-calmed areas. The limit often changes quickly near schools, squares and the old town.',
    points: [
      'Read the signs early and adjust your speed before the zone begins, not at the first speed bump.',
      'In a pedestrian zone, cars are generally not allowed. If access is permitted, drive at walking pace and give way to pedestrians.',
      'In a traffic-calmed area, pedestrians have priority and you must drive at walking pace.',
      'Watch for children, delivery vehicles, cyclists with “Rad frei” and people stepping out between parked cars.',
    ],
    related: [
      { label: 'Speed control', to: '/tips' },
      { label: 'Pedestrian crossings', to: '/scenario/crosswalk-pedestrians' },
      { label: 'Rules and numbers', to: '/rules' },
    ],
  },
  {
    id: 'roadworks',
    title: 'Roadworks, diversions and changing lanes',
    germanTerm: 'Baustelle und Umleitung',
    summary:
      'Mainz has frequent roadworks, especially around the city centre, the station and the Rhine bridges. Temporary signs and markings override the old layout.',
    points: [
      'Follow temporary signs and lane markings. Do not copy the car ahead without reading them yourself.',
      'Change lanes early and check the blind spot for cyclists and motorcycles.',
      'At temporary traffic lights, stop at the temporary stop line and leave junctions clear.',
      'Expect narrowed lanes, missing cycle lanes and pedestrians redirected into the road. Slow down.',
    ],
    related: [
      { label: 'Lane changes', to: '/scenario/lane-change-basic' },
      { label: 'Blocked junctions', to: '/scenario/blocked-junction' },
      { label: 'Top mistakes', to: '/mistakes' },
    ],
  },
  {
    id: 'bridges',
    title: 'Rhine bridges and the Autobahn',
    germanTerm: 'Rheinbrücken und Autobahn',
    summary:
      'Mainz is connected by Rhine bridges and the A60, A63 and A643. Practise merging, lane discipline and exits before the test.',
    points: [
      'On bridges, stay in your lane and watch for crosswind, cyclists and changing lane layouts.',
      'Use the whole acceleration lane to match Autobahn speed. Traffic already on the motorway has priority.',
      'Keep right on multi-lane roads and return right after overtaking.',
      'If traffic slows, form the Rettungsgasse immediately, before you see an emergency vehicle.',
      'Take exits from the deceleration lane. Never reverse on the hard shoulder if you miss an exit.',
    ],
    related: [
      { label: 'Autobahn merge', to: '/scenario/autobahn-merge' },
      { label: 'Autobahn exit', to: '/scenario/autobahn-exit' },
      { label: 'Rettungsgasse', to: '/scenario/rettungsgasse' },
    ],
  },
  {
    id: 'parking',
    title: 'Parking in Mainz',
    germanTerm: 'Parken in Mainz',
    summary:
      'Use parking garages and Park+Ride where possible. In the centre, time limits and resident parking are enforced.',
    points: [
      'Use a Parkscheibe where required and respect the time limit. Parking discs are not valid everywhere.',
      'Do not park within 5 m of junctions or pedestrian crossings, or within 15 m of bus and tram stops.',
      'Keep driveways, fire lanes and loading zones clear. Resident parking areas are controlled.',
      'Park inside the markings and leave enough room for doors, prams and wheelchairs.',
      'Check the car is secure: P or correct gear, parking brake, lights off, doors locked.',
    ],
    related: [
      { label: 'Parallel parking', to: '/scenario/parallel-parking' },
      { label: 'Reverse bay parking', to: '/scenario/reverse-bay-parking' },
      { label: 'Forward bay parking', to: '/scenario/forward-bay-parking' },
      { label: 'Parking on a hill', to: '/scenario/hill-parking' },
    ],
  },
  {
    id: 'environment',
    title: 'Environmental zones nearby',
    germanTerm: 'Umweltzone',
    summary:
      'Mainz lifted its low-emission zone on 1 October 2025. Nearby cities still have active zones, so check before driving across the region.',
    points: [
      'No green Umweltplakette is required for driving inside Mainz since 1 October 2025.',
      'Wiesbaden, Frankfurt and Darmstadt still have active environmental zones. Check the rules before driving there.',
      'A green sticker remains valid if you already have one; it does no harm in Mainz.',
      'Rules can change. Check the official city or Umweltbundesamt information before a longer trip.',
    ],
    related: [{ label: 'Rules and numbers', to: '/rules' }],
  },
  {
    id: 'tuv-area',
    title: 'Junctions and roads near TÜV Gonsenheim',
    germanTerm: 'Knotenpunkte an der Prüfstelle',
    summary:
      'The area around the test centre mixes multi-lane roads, bus lanes, cycle paths and tram tracks. Learn the main junctions before test day.',
    points: [
      'TÜV access: An der Krimm 23, reached from Erzbergerstraße via the An der Krimm exit. Know the entrance and exit before the test.',
      'An der Krimm / Erzbergerstraße / K18 / Obere Kreuzstraße: a large, busy junction near the test centre. Read the turn lanes, watch cyclists on the cycle path and never block the junction.',
      'An der Krimm / Weserstraße / Bürgermeister-Alexander-Straße: another busy junction. Check signs, markings and priority carefully instead of relying on memory.',
      'An der Krimm is a 50 km/h road with several lanes, bus lanes and separate cycle paths. Check mirrors and the right shoulder before turning or changing lanes.',
      'Elbestraße and the tram stop: trams 50/51, pedestrians and cyclists. Keep the tracks clear and watch passengers crossing.',
      'Am Großen Sand and the Erzbergerstraße underpass: a key cycle route towards Mombach. Expect cyclists crossing and using the underpass, especially at busy times.',
    ],
    related: [
      { label: 'Right before left', to: '/scenario/right-before-left' },
      { label: 'Right-turn cyclist check', to: '/scenario/right-turn-cyclist' },
      { label: 'Lane changes', to: '/scenario/lane-change-basic' },
      { label: 'Blocked junctions', to: '/scenario/blocked-junction' },
    ],
  },
  {
    id: 'route',
    title: 'Typical practice route areas',
    germanTerm: 'Typische Prüfungsgebiete',
    summary:
      'Many Mainz tests start at the TÜV centre in Gonsenheim and combine Gonsenheim or Mombach with a short Autobahn section and the university/Saarstraße area. Routes vary, so use this as practice context, not a fixed route.',
    points: [
      'Start: TÜV Rheinland Prüfstelle Mainz-Gonsenheim, An der Krimm 23. Do the cockpit drill and technical questions calmly before moving.',
      'Gonsenheim: residential 30 zones, right-before-left, parked cars, cyclists and trams 50/51 near Elbestraße.',
      'Mombach: wider roads, industrial traffic, tram tracks and larger junctions. Watch for cyclists and plan lane changes early.',
      'Autobahn: use the nearby A643, A60 or A63 sections to practise merging, keeping right, overtaking and leaving in good time.',
      'University / Saarstraße: multi-lane junctions, traffic lights, bus lanes, students, cyclists and pedestrians. If the route uses the A60, Mainz-Finthen and Mainz-Bretzenheim are the relevant exits.',
      'Back at the test centre: park safely, secure the car and stay calm for the debrief.',
    ],
    related: [
      { label: 'Right reverse around corner', to: '/scenario/right-reverse-corner' },
      { label: 'Reverse bay parking', to: '/scenario/reverse-bay-parking' },
      { label: 'Autobahn merge', to: '/scenario/autobahn-merge' },
      { label: 'Autobahn exit', to: '/scenario/autobahn-exit' },
    ],
  },
  {
    id: 'practice',
    title: 'Practice venues',
    germanTerm: 'Übungsplätze',
    summary:
      'Use quiet streets and the traffic practice area for manoeuvres before test day. Check opening times before you go.',
    points: [
      'TÜV Gonsenheim is the test centre. Arrive early and note the entrance, exit and parking layout.',
      'Verkehrsübungsplatz Messe Mainz, Genfer Allee 1-5, is often open on Sundays from 10:00 to 16:00 for parking, hill starts, roundabouts and junctions.',
      'Practise right-reverse and bay parking in quiet residential streets or at the Verkehrsübungsplatz, not in busy traffic.',
      'Use the A60, A63 or A643 only with your instructor or a qualified accompanying driver until you are confident.',
      'Repeat the route areas in both directions. The return leg often feels different and exposes observation gaps.',
    ],
    related: [
      { label: 'Forward bay parking', to: '/scenario/forward-bay-parking' },
      { label: 'Parking on a hill', to: '/scenario/hill-parking' },
      { label: 'Rules and numbers', to: '/rules' },
    ],
  },
  {
    id: 'test-day',
    title: 'Practical test in Mainz',
    germanTerm: 'Praktische Prüfung',
    summary:
      'The practical test normally takes about 45 minutes. The examiner asks technical questions, then checks your driving and the Grundfahraufgaben.',
    points: [
      'Bring your licence, registration documents and glasses if you need them. Arrive early and have the car clean and equipped.',
      'Expect about three technical questions before the drive: show-me and tell-me questions about the car.',
      'Practise the Grundfahraufgaben: reversing around a right corner, parallel/bay parking, emergency braking and turning around.',
      'Drive town streets, junctions and, where possible, the Autobahn. The examiner watches observation, speed, priority and confidence.',
      'If you do not understand an instruction, ask the examiner to repeat it. Do not guess in a way that could endanger anyone.',
    ],
    related: [
      { label: 'Open mock practical test', to: '/mock-test' },
      { label: 'Technical questions', to: '/technical-questions' },
      { label: 'Test-day checklist', to: '/checklists' },
    ],
  },
]
