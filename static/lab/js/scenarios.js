const Scenarios = {
  defaults: {
    radius: 9, second: true, education: 'complete', law: 'all', method: 'screen',
    rate: 3, capacity: 42, life: 16, reach: 84, motion: 1, global: false,
    policy: 'alert', budget: 0
  },
  list: [
    {
      id: 'immune-world', title: 'An immune world', seed: 17, lead: 9,
      settings: {}, controls: ['rate', 'reach'], extra: ['capacity', 'motion'],
      injection: [35, 'near'],
      intro: 'Each candidate recognizes hues within 9° of its center. Those that match any of the 101 self identities are rejected. The survivors enter the world.',
      task: 'Inject a 35° object. Watch for a flash when a matching detector gets close.',
      why: 'All 101 self identities are tested. A detector matches 19 consecutive hues, including its center. A local alert needs both a hue match and physical contact.',
      chapter: ['2.1', '02-formal-problem', 'Objects and recognizers']
    },
    {
      id: 'structural-hole', title: 'The impossible antigen', seed: 42, lead: 7,
      settings: {radius: 15, rate: 5, capacity: 36, life: 0},
      controls: ['radius', 'capacity'], extra: ['rate'],
      injection: [270, 'near'],
      intro: 'Can any tolerant detector recognize 270°? The gap between two self intervals is only 20 identities wide.',
      task: 'Inject 270°. Raise capacity. Rebuild at 9° and inject again. What changed in the strip?',
      why: 'At 15°, a support needs 31 consecutive identities. Every support touching 270° also touches self. At 9°, centers 270° and 271° fit. A random repertoire can still omit both.',
      chapter: ['5.1', '05-coverage-learning', 'Surviving is not detecting']
    },
    {
      id: 'unseen-self', title: 'The self we never met', seed: 42, lead: 8,
      settings: {education: 'partial', rate: 5, life: 0, capacity: 40},
      controls: ['education', 'reach'], extra: ['rate'],
      injection: [290, 'near'],
      intro: 'The educator sees 180–260° only. The evaluator also knows that 281–300° belong to self.',
      task: 'Inject 290° and inspect a self alert. Rebuild with complete education and try again.',
      why: 'A survivor passes every test it was given. It may still match a withheld identity. Complete education removes every such detector in this finite world.',
      chapter: ['2.2', '02-formal-problem', 'Information and access']
    },
    {
      id: 'expensive-repertoire', title: 'The expensive repertoire', seed: 23,
      settings: {radius: 118, rate: 6, budget: 60, capacity: 6, life: 0},
      controls: ['radius', 'budget'], extra: ['rate'],
      injection: [60, 'center'],
      intro: 'A broad detector is hard to place. How many attempts will it take to obtain just one survivor?',
      task: 'Watch the draw budget run down. Compare 119° with 120° and check the expected effort.',
      why: 'The longest target arc has 239 identities. At 119° exactly one center fits. At 120° none fits. An unsuccessful finite search alone cannot certify that the valid set is empty.',
      chapter: ['4.1', '04-construction', 'Screening candidates']
    },
    {
      id: 'nobody-there', title: 'Nobody was there', seed: 27, lead: 9,
      settings: {motion: 0, reach: 38, life: 0, capacity: 16, rate: 5},
      controls: ['global', 'reach'], extra: ['motion'],
      injection: [35, 'right'],
      intro: 'A matching detector is already in the repertoire. The world starts motionless, with only short-range encounters.',
      task: 'Inject 35° on the right. Switch to global access or start movement in More settings.',
      why: 'A detector can match the hue from the start, yet be too far away to examine it. Global access gives every detector the same observation. Silence alone cannot clear an object.',
      chapter: ['6.1', '06-architecture-economics', 'Local evidence']
    },
    {
      id: 'renewal', title: 'Keeping the repertoire alive', seed: 113, lead: 6, stockRate: 10,
      settings: {life: 12, rate: 1, capacity: 36},
      controls: ['rate', 'life'], extra: ['capacity', 'reach'],
      injection: [105, 'center'],
      intro: 'An initial stock was built at 10 draws per second. Replenishment has slowed to one. Each detector has a limited lifetime.',
      task: 'Watch the first cohort expire. Raise the rate to 8 draws per second and follow coverage.',
      why: 'Expiration removes supports. Renewal has to pay the cost of failed proposals again. A gap can reopen even though the language and the observations have stayed fixed.',
      chapter: ['6.3', '06-architecture-economics', 'Change and renewal']
    },
    {
      id: 'construction', title: 'A different way to build it', seed: 7, compare: true,
      settings: {radius: 90, rate: 4, capacity: 12, budget: 48, life: 0, global: true},
      controls: ['method'], extra: ['radius', 'budget', 'rate'],
      injection: [65, 'center'],
      intro: 'Screen uniform candidates or list the valid centers and draw from that list. Both builders run together.',
      task: 'Switch the displayed builder. Compare work and completed slots in Construction costs below.',
      why: 'Both use the same sample and draw with replacement. Given completion, their ordered outputs have the same distribution. They can spend different amounts of work and finish at different times.',
      chapter: ['4.2', '04-construction', 'Construct the survivors instead']
    },
    {
      id: 'free-play', title: 'Free play', seed: 58,
      settings: {}, controls: ['radius', 'rate'], extra: ['education', 'second', 'law', 'method',
        'capacity', 'life', 'budget', 'reach', 'motion', 'global', 'policy'],
      injection: [35, 'center'],
      intro: 'Choose what the educator sees, which detectors it can propose and how survivors meet objects.',
      task: 'Restrict proposals to 0–179°. Find a target that is structurally possible but inaccessible.',
      why: 'Use the same observations in two worlds by withholding 281–300° and changing its true class. Education will be identical, though the evaluator can reach a different conclusion.',
      chapter: ['7.2', '07-conditions', 'Suitability conditions']
    }
  ]
};
