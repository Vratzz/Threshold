<div align="center">

<img src="assets/icons/icon-192.png" width="88" alt="Threshold app icon: a bunny standing in a doorway outlined in glowing blue light on black" />

# Threshold

**A pause before the scroll.**
Open Threshold instead of Instagram, name what's pulling you in, try something tiny, and collect a small reward each time you choose something else. Pick your companions, earn XP, level up, finish a daily quest and unlock badges and outfits along the way.

[**Try the live demo →**](https://Vratzz.github.io/Threshold/) &nbsp;·&nbsp; [Case study](#case-study) &nbsp;·&nbsp; [Run it locally](#run-it-locally)

<img src="docs/screenshots/hero.png" alt="Five Threshold screens on black with blue light: the door with a level badge, XP bar, daily quest dots and two companions in a glowing panel; a fact and a tap game with an XP bonus; a level-up as a turtle arrives in a ring of light; the progress screen with gold badges; and onboarding step 2, picking companions from a grid" />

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
| **Low stimulation, high clarity** | Black, white and one blue, with light used sparingly: a glowing stage for your companions and a ring of light when you earn a reward. Everything else is quiet. It's meant to feel like the opposite of a feed. |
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

**Futuristic, in the language of Framer.** The look borrows from Framer's site: true black, white headlines in a geometric face set tight, grey Inter body text, white pill buttons, and Framer blue used as light rather than paint. Your companions stand in a panel with a glowing blue edge, and a reward arrives inside a spinning ring of light. Colour has jobs: white is the main action, blue is selection and progress, and gold is achievement (quests and badges). It follows platform guidance too: a floating tab bar for the three top-level sections (Door, Progress, Settings) that hides during the pause so it stays focused, large left-aligned titles, 44-point minimum touch targets, iOS-style switches and segmented controls, and support for reduced motion and reduced transparency.

**Fewer decisions per screen.** A heuristic review of the build found four things to fix. Onboarding was one long form with four questions and two sideways scrollers; it is now three short steps (you, your companions, your reward) with a progress bar, Back, and an inline error instead of a silent block. Settings had a Save button, yet some choices previewed before saving and others didn't; now every change applies and saves on the spot, like the iOS Settings app. The door's main button was disabled with no explanation; it now says what to do. On long onboarding steps, Back and Continue stay pinned in thumb reach.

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
| `--bg` | `#000000` | Page |
| `--surface` / `--surface-2` / `--surface-3` | `#0E0E10` / `#17171A` / `#232327` | Cards, inputs, tracks |
| `--border` | white at 8% | Hairline card borders |
| `--text` / `--text-2` / `--muted` | `#FFFFFF` / `#C7C7CC` / `#9A9AA0` | Text (muted is 6.4:1 or better) |
| `--blue` | `#0099FF` | Framer blue: selection, progress, glow |
| `--blue-text` | `#4DB8FF` | Blue as text (9.6:1 on black) |
| `--blue-deep` | `#0071E3` | Blue behind white text (4.7:1) |
| `--gold` | `#FFD54A` | Quests, badges, level-ups |

Shape: cards have 20px corners, buttons and chips are pills, and the tab bar floats as a frosted-glass pill.

Type: **Figtree** (a geometric face close to Framer's headline font) for headings, set at −4% tracking, and **Inter** for everything else, both from Google Fonts.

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
