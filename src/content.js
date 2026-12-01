/**
 * Content for Threshold: the reasons people reach for the app, a few
 * research-backed facts for each, and one tiny activity per reason.
 *
 * Full citations live in docs/research-sources.md. Facts are paraphrased
 * and kept short on purpose: they need to land in about five seconds.
 */
window.ThresholdContent = {
  reasons: [
    {
      id: 'bored',
      label: 'Bored',
      facts: [
        'In one study, people who first did a dull task (copying phone numbers) then came up with more creative ideas than people who hadn’t. Boredom can be a runway.',
        'When asked to sit alone with their thoughts for 15 minutes, many participants chose to give themselves a mild electric shock instead. Sitting with nothing is genuinely hard; it’s not just you.',
        'Researchers describe boredom as a signal, not a void: it tells you your current activity isn’t meeting your goals, and nudges you to switch.',
      ],
      activity: 'reaction',
    },
    {
      id: 'lonely',
      label: 'Lonely',
      facts: [
        'A large review of 148 studies found that people with stronger social relationships had about a 50% greater likelihood of survival over the study periods.',
        'In experiments, passively scrolling a feed lowered how good people felt, while actively talking to someone did not have that effect.',
        'Even small chats with “weak ties” (a barista, a neighbour) are linked to feeling happier and more connected that day.',
      ],
      activity: 'reachOut',
    },
    {
      id: 'avoiding',
      label: 'Avoiding something',
      facts: [
        'Psychologists increasingly see procrastination as a mood-repair move: we dodge the task to dodge the feeling it gives us.',
        'Students who forgave themselves for procrastinating before one exam procrastinated less before the next one. Kindness works better than guilt.',
        '“When X happens, I will do Y” plans (implementation intentions) reliably help people actually start.',
      ],
      activity: 'nameIt',
    },
    {
      id: 'comparing',
      label: 'Comparing myself',
      facts: [
        'Social comparison theory (1954) says we judge ourselves by looking at others. Feeds hand us an endless supply of people to compare against.',
        'Studies link frequent upward comparison on social media (looking at people who seem better off) with lower self-esteem.',
        'You’re comparing your behind-the-scenes to everyone else’s highlight reel. The feed is edited; your day isn’t.',
      ],
      activity: 'didWell',
    },
    {
      id: 'habit',
      label: 'Just habit',
      facts: [
        'Roughly 40% of what people do each day is done out of habit, often while thinking about something else.',
        'In one study, forming a new habit took a median of 66 days, with a huge range (18 to 254). Missing a day didn’t derail it.',
        'Habits are cued by context. Changing the cue (like the icon you tap) is one of the most effective ways to break the loop. That’s what you just did.',
      ],
      activity: 'stretch',
    },
  ],

  // What you collect each time you choose something else. Picked in onboarding and Settings.
  // `{pals}` is replaced with your companions' name (bunnies, foxes, heroes…).
  rewards: {
    garden: {
      name: 'Flower garden',
      blurb: 'A flower blooms',
      collection: 'Your garden',
      noun: 'flowers',
      empty: 'Nothing planted yet. Every time you choose something else, a flower grows here.',
      first: 'Your first flower. The garden starts here.',
      line: (kind) => `A ${kind} just bloomed`,
    },
    sky: {
      name: 'Night sky',
      blurb: 'A star lights up',
      collection: 'Your night sky',
      noun: 'lights',
      empty: 'The sky is dark for now. Each time you choose something else, a new light appears.',
      first: 'Your first light. The sky starts here.',
      line: (kind) => ({ star: 'A star just lit up', moon: 'A moon just rose', sparkle: 'A sparkle just appeared' }[kind]),
    },
    gems: {
      name: 'Gem jar',
      blurb: 'A gem drops in',
      collection: 'Your gem jar',
      noun: 'gems',
      empty: 'The jar is empty for now. Each time you choose something else, a gem drops in.',
      first: 'Your first gem. The jar starts here.',
      line: (kind) => `You found ${kind === 'amethyst' || kind === 'emerald' ? 'an' : 'a'} ${kind}`,
    },
    snacks: {
      name: 'Snack pantry',
      blurb: 'Your {pals} get a treat',
      collection: 'The snack pantry',
      noun: 'treats',
      empty: 'The pantry is empty. Each time you choose something else, your {pals} get a treat.',
      first: 'Their first treat. Your {pals} say thank you.',
      line: (kind) => `Your {pals} got a ${kind}`,
    },
    aquarium: {
      name: 'Aquarium',
      blurb: 'A sea friend swims in',
      collection: 'Your aquarium',
      noun: 'sea friends',
      empty: 'The tank is empty for now. Each time you choose something else, a sea friend swims in.',
      first: 'Your first sea friend. The aquarium starts here.',
      line: (kind) => `A ${kind} swam in`,
    },
    bakery: {
      name: 'Bakery',
      blurb: 'A sweet comes out of the oven',
      collection: 'Your bakery shelf',
      noun: 'sweets',
      empty: 'The shelf is empty. Each time you choose something else, something sweet comes out of the oven.',
      first: 'Your first bake. The shelf starts here.',
      line: (kind) => `Fresh ${kind}, just out of the oven`,
    },
    meadow: {
      name: 'Bug meadow',
      blurb: 'A little visitor lands',
      collection: 'Your meadow',
      noun: 'visitors',
      empty: 'The meadow is quiet. Each time you choose something else, a little visitor lands.',
      first: 'Your first visitor. The meadow starts here.',
      line: (kind) => `A ${kind} landed`,
    },
    space: {
      name: 'Space station',
      blurb: 'Something launches',
      collection: 'Your galaxy',
      noun: 'discoveries',
      empty: 'Space is empty for now. Each time you choose something else, something new appears.',
      first: 'Your first discovery. The galaxy starts here.',
      line: (kind) => ({ planet: 'You discovered a planet', rocket: 'A rocket just launched', ufo: 'A friendly UFO dropped by' }[kind]),
    },
  },

  // Levels: XP needed is 25 × L × (L − 1). Titles are cosmetic.
  levelTitles: [
    'Newcomer', 'Doorkeeper', 'Pause Apprentice', 'Habit Hacker', 'Calm Explorer',
    'Focus Ranger', 'Mindful Knight', 'Pause Master', 'Zen Legend', 'Threshold Hero',
  ],

  // Badges are worked out from your history, so they never go away.
  badges: [
    { id: 'first-pause', icon: '🚪', name: 'First pause', how: 'Pause at the door once' },
    { id: 'first-win', icon: '🌱', name: 'Chose differently', how: 'Pick something else once' },
    { id: 'high-five', icon: '✋', name: 'High five', how: 'Pick something else 5 times' },
    { id: 'quest', icon: '🎯', name: 'Quest complete', how: 'Finish a daily quest' },
    { id: 'streak-3', icon: '🔥', name: 'Three in a row', how: 'Win on 3 days in a row' },
    { id: 'explorer', icon: '🧭', name: 'Feelings explorer', how: 'Name all 5 reasons' },
    { id: 'reflexes', icon: '⚡', name: 'Lightning reflexes', how: 'Under 300 ms in the tap game' },
    { id: 'night-owl', icon: '🌙', name: 'Night owl', how: 'Win after 11 pm' },
    { id: 'all-in', icon: '💪', name: 'All in', how: 'Finish 10 activities' },
    { id: 'collector', icon: '🎒', name: 'Collector', how: 'Collect from 3 collections' },
    { id: 'streak-7', icon: '🏆', name: 'Week strong', how: 'Win on 7 days in a row' },
    { id: 'quarter', icon: '💎', name: 'Quarter century', how: 'Pick something else 25 times' },
    { id: 'level-5', icon: '⭐', name: 'Rising star', how: 'Reach level 5' },
    { id: 'century', icon: '👑', name: 'Centurion', how: 'Pick something else 100 times' },
  ],

  targets: {
    instagram: { label: 'Instagram', openUrl: 'https://www.instagram.com/', verb: 'open Instagram' },
    series: { label: 'your series', openUrl: null, verb: 'start the next episode' },
  },
};
