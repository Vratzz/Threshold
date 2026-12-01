<div align="center">

<img src="assets/icons/icon-192.png" width="88" alt="Threshold app icon: a bunny standing in a rounded doorway that glows from cyan to magenta" />

# Threshold

**A pause before the scroll.**
Open Threshold instead of Instagram, name what's pulling you in, try something tiny, and collect a small reward each time you choose something else. Pick your companions, earn XP, level up, finish a daily quest and unlock badges and outfits along the way.

[**Try the live demo →**](https://Vratzz.github.io/Threshold/) &nbsp;·&nbsp; [Case study](#case-study) &nbsp;·&nbsp; [Run it locally](#run-it-locally)

<img src="docs/screenshots/hero.png" alt="Five Threshold screens styled like a soft game menu on deep navy: the door with a level badge, XP meter, daily quest dots and two companions on glowing pads; a fact and a tap game with an XP bonus; a level-up as a turtle drops into a spinning ring; the progress screen with gold badges; and settings with companion and outfit pickers" />

</div>

---

## Why this exists

I'd reach for Instagram without deciding to. My thumb knew where the icon was before I'd had a thought. Screen-time limits didn't help, because they kick in *after* the damage, and a blunt "time's up" wall just teaches you to tap "ignore."

I didn't want a blocker. I wanted a **doorway**: a few seconds of friction at the exact moment of the urge, which asks *why* instead of saying *no*.

Threshold is a personal tool and a design experiment. I designed and built it end to end.

---

## Case study

### The problem
Mindless opening of an app is a habit loop: **cue → routine → reward.** The cue is usually an emotion (boredom, loneliness, avoidance) or just context (the icon in the same spot, the same time of night). Most digital-wellbeing tools attack the *routine* with time limits. I wanted to work on the *cue*, because naming a feeling is what makes the choice conscious again.

### Design principles
| Principle | What it means in the product |
|---|---|
| **Ask, don't block** | There's always a no-shame way through. "Still want to open Instagram" is a full-width button, not a hidden link. |
| **Name the pull** | Five reason chips (*Bored, Lonely, Avoiding something, Comparing myself, Just habit*), worded the way you'd say them to a friend, not clinical labels. |
| **Under 30 seconds** | The breathing pause can be skipped, and every activity takes 15 seconds or less. If the pause takes longer than scrolling, people stop using it. |
| **Reward the choice, not the abstinence** | You earn a reward when you pick the alternative. Opening the app anyway isn't punished. The pause still counts. |
| **Game it, gently** | XP, levels, a daily quest and badges make the pause feel like progress. Nothing is ever taken away, and pausing before you open the app still earns XP. |
| **Let people pick their reward** | Not everyone is motivated by flowers. You choose what you collect, and can switch any time without losing anything. |
| **Low stimulation, high clarity** | A game-menu look with one loud moment (the reward drop) and everything else quiet: thin frame lines, a single action colour, slow motion. It's meant to feel like the opposite of a feed. |
| **Private by default** | No accounts and no analytics. Everything lives in `localStorage` on your device. |

### The flow

```
 Onboarding ──► The door ──► Breathe ──► A moment ──► Outcome ──► Progress
 (name,         (level, quest, (2 cycles,  (1 fact +    reward ✨    (level,
  target,        companions,    skippable)  1 activity,  + XP, or    badges,
  companions,    reasons)                   +5 XP bonus) no-shame    collections)
  reward)                                                exit)
```

**Reason → fact + activity pairing.** Each reason gets 2–3 short, research-backed facts ([sources](docs/research-sources.md)) and one activity that answers *that specific* need:

| Reason | Activity | Why |
|---|---|---|
| Bored | Reaction-time tap game | Boredom wants stimulation, so give it a tiny, finite hit |
| Lonely | Draft a two-line message to a real person | Replaces passive scrolling with active connection |
| Avoiding something | 10 s: say the task and its first step out loud | Naming the first step shrinks the dread |
| Comparing myself | Write one thing you did well today | Your own highlight reel, not someone else's |
| Just habit | 10 s stretch | Breaks the physical autopilot |

### Key design decisions

**Companions, not a human avatar.** An early version used a person as the guide, and it felt like being watched or judged. Two small companions that hop onto the screen feel like company instead. They take the sternness out of a "stop and think" moment. You choose who waits with you: bunnies, cats, foxes, pandas, owls, puppies, dragons, or the Pause Patrol, a pair of original superheroes with a pause symbol on their chests. They cheer when you choose something else.

**A game that only adds.** Each choice earns XP: 10 for choosing something else, 3 for pausing and opening the app anyway, 5 more for finishing the activity, and 20 for the daily quest (choose something else 3 times in a day). XP fills levels with friendly titles, from *Newcomer* to *Threshold Hero*, and levels unlock outfits for your companions: a scarf, a party hat, a flower crown, a crown and a star halo. Fourteen badges reward variety, not just volume: naming all five reasons, a fast tap-game time, a night-time win. Nothing is ever lost. XP, levels and badges are all worked out from your history, so they can't drift out of sync or be taken away.

| XP | For |
|---|---|
| +10 | Choosing something else |
| +3 | Pausing, then opening the app anyway (the pause still counts) |
| +5 | Finishing the activity |
| +20 | The daily quest: 3 wins in a day |

**A collection instead of a streak counter.** Streaks punish one bad day. A collection only grows. Each reward set rotates through three items, so it looks varied as it fills.

**You choose the reward.** During onboarding (and any time in Settings) you pick what you collect:

| Reward | You earn | It fills |
|---|---|---|
| Flower garden | Tulip, daisy, rose | A garden bed |
| Night sky | Star, moon, sparkle | A dark sky |
| Gem jar | Amethyst, emerald, topaz | A jar |
| Snack pantry | Carrot, strawberry, clover | Your companions' pantry |
| Aquarium | Fish, jellyfish, turtle | A fish tank |
| Bakery | Cupcake, donut, macaron | A bakery shelf |
| Bug meadow | Butterfly, ladybug, bee | A meadow |
| Space station | Planet, rocket, UFO | A galaxy |

Switching keeps everything you've earned. Each set gets its own themed bed on the collection screen, with your current choice first.

<img src="docs/screenshots/08-companions-outfits.png" width="320" alt="Settings: swipeable companion tiles with Foxes selected, and outfit tiles showing a fox with nothing on and with a cosy scarf" />

**A game HUD, built for a younger, tech-native audience.** Threshold is styled like a game menu so pausing feels like playing, not like being told off. Panels are soft and rounded, drawn with thin glowing frame lines instead of heavy shadows. The level sits in a rounded badge, XP fills a segmented meter, quest progress shows as dots, and faint scanlines run over the screen. Colour has jobs: cyan means "you can act here" (buttons, selection, focus), magenta means progress (XP and levels), and gold means achievement (quests and badges). The one loud moment is the reward: it drops into a spinning ring under a light beam, like loot in a game. Selected states never rely on colour alone: chips fill their dot marker, tiles get a check, and focus shows as a ring drawn inside each shape (the frame would clip an outside ring).

**Smooth vector art drawn in code.** Every companion, outfit and reward is SVG built in `src/art.js`, with soft gradients and a sticker-style outline. The companions share one chunky, rounded body, so every species can wear every outfit. It stays sharp at any size, adds no image weight, and a new animal is just a colour palette and a few shapes. Earlier versions used pixel art. Smooth shapes felt calmer and read better at small sizes.

### The constraint that shaped the roadmap
A web app **can't intercept a tap on another app's icon** on iOS. The PWA works when you swap your Instagram icon for Threshold on your home screen, but that relies on willpower at the moment of the urge.

Real interception needs Apple's **Screen Time APIs** (FamilyControls, ManagedSettings and the Shield extensions). So I planned a native iOS version where tapping Instagram shows a Threshold shield first. The full architecture is in [`docs/ios-architecture.md`](docs/ios-architecture.md).

The same constraint applies to reminders. A web page can't wake itself on iOS, so web reminders are best-effort, and the settings screen says so.

### What I'd do next
- Ship the native iOS shield (in progress, see the architecture doc)
- Seasonal quests and more companions
- A weekly reflection: *"Most of your pauses were 'Just habit' after 11 pm"*, shown as insight, not judgement
- Run a 2-week diary study with 5–8 people to test whether naming the reason actually changes the outcome

---

## Run it locally

No build step and no dependencies: it's plain HTML, CSS and JavaScript.

```bash
git clone https://github.com/Vratzz/Threshold.git
cd threshold
python3 -m http.server 8000   # or: npx serve
```

Open <http://localhost:8000>. The service worker needs `http://` or `https://`, so opening the file directly won't register it, but the app still runs.

**Install it on your phone:** see [Install on your phone](#install-on-your-phone) below.

**Run it as a real iPhone app (Xcode):** see [`docs/run-on-iphone.md`](docs/run-on-iphone.md). It wraps the web app in a small SwiftUI shell, so it installs from Xcode like any other app.

## Install on your phone

Threshold is a web app you install from the browser. It gets its own icon, opens full-screen and works offline. Your progress stays on your phone.

**iPhone**
1. Open **Safari** (it has to be Safari) and go to <https://vratzz.github.io/Threshold/>
2. Tap the **Share** button (the square with an arrow, at the bottom of the screen)
3. Scroll down and tap **Add to Home Screen**
4. Tap **Add**. Threshold appears on your home screen with the doorway icon
5. Open it from the home screen (not from Safari) and set it up

**Android**
1. Open **Chrome** and go to <https://vratzz.github.io/Threshold/>
2. Tap the **⋮** menu (top right)
3. Tap **Add to Home screen** or **Install app**, then **Install**

**Make it appear when you open Instagram (iPhone, optional)**
1. Open the **Shortcuts** app → **Automation** → **+**
2. Choose **App**, pick **Instagram**, tick **Is Opened**, choose **Run Immediately** → **Next**
3. Add the action **Open URLs** and enter `https://vratzz.github.io/Threshold/` → **Done**

Now opening Instagram brings up Threshold first. Turn the automation off for a while if it gets in the way.

**Updating:** when a new version is published, close Threshold completely and open it again (once or twice, while online).

## Project structure

```
threshold/
├── index.html              # All screens, as <section>s
├── manifest.webmanifest    # PWA metadata
├── sw.js                   # Offline cache + notification taps
├── src/
│   ├── styles.css          # Design tokens + components
│   ├── app.js              # Flow, state, activities, rewards, XP, badges, reminders
│   ├── content.js          # Reasons, facts, reward sets, level titles, badges ← edit copy here
│   └── art.js              # Vector companions, outfits and rewards
├── assets/icons/           # App icons
├── ios/                    # SwiftUI shell for running it as an iPhone app
└── docs/
    ├── ios-architecture.md # Native Screen Time version
    ├── run-on-iphone.md    # Step-by-step Xcode guide
    ├── research-sources.md # Citations for every fact
    └── screenshots/
```

## Design tokens

| Token | Hex | Use |
|---|---|---|
| `--void` | `#070A1A` | Page background (deep navy) |
| `--deck` / `--deck-2` | `#0E1430` / `#151D42` | Panels, hovered panels |
| `--line` | `#26346B` | Frame lines |
| `--cyan` | `#29F0FF` | Actions, selection, focus (14:1 with navy text on it) |
| `--magenta` | `#FF3EC8` | XP and levels (`--magenta-text` `#FF7AD9` for text, 7.8:1) |
| `--gold` | `#FFE14D` | Quests, badges, level-ups |
| `--text` / `--muted` | `#EAF0FF` / `#8E9CCB` | Body and secondary text (6.7:1 or better) |

Shape: every panel is a rounded shape. The element's background is the frame line and a `::before` layer is the fill, so one `--c` (corner size), `--frame` and `--fill` per component restyle it. Chips and buttons are full pills.

Type: **Chakra Petch** (angular, made for screens) for headings, numbers, buttons and HUD labels, and **Barlow** for body text, both from Google Fonts.

## Accessibility
- Every control is a real `<button>` or `<input>`, reachable by keyboard, with visible focus rings
- Reason chips use `aria-pressed`, and timers and game results announce through `aria-live`
- `prefers-reduced-motion` turns off the hops, blooms, confetti and breathing animation
- Text meets WCAG AA contrast on the dark background, and no state is shown by shadow alone

## Contributing
Ideas, new activities and better facts are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License
[MIT](LICENSE) © Vartika Verma

---

<sub>Designed and built by **Vartika Verma**, product designer.</sub>
