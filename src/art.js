/**
 * Art for Threshold: companions, accessories and rewards, drawn as smooth SVG.
 *
 * Everything is vector and built in code, so it stays sharp at any size and
 * needs no image files. Companions share one chunky, rounded body so every
 * species can wear every accessory. All characters are original.
 *
 * To add a companion, add an entry to COMPANIONS with two colour variants and
 * (optionally) a species drawing in SPECIES. To add a reward, add a function to
 * REWARDS[set] that returns SVG markup in a 64×64 box.
 */
(function () {
  // ---------- Helpers ----------
  let n = 0;
  const uid = (p) => `${p}${(++n).toString(36)}`;

  function mix(a, b, t) {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  }
  const lighten = (c, t) => mix(c, '#ffffff', t);
  const darken = (c, t) => mix(c, '#000000', t);

  const lin = (id, c1, c2) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
  const rad = (id, c1, c2) =>
    `<radialGradient id="${id}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;

  function svg(viewBox, defs, body, { className = '', label = '' } = {}) {
    const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
    return `<svg class="${className}" viewBox="${viewBox}" ${a11y} xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}</svg>`;
  }

  // ---------- Companions ----------
  // Each species has two colour variants (a, b): they appear side by side.
  const COMPANIONS = {
    bunny: {
      name: 'Bunnies', plural: 'bunnies', emoji: '🐰',
      a: { body: '#F6EEE6', belly: '#FFFFFF', inner: '#F6A9BC' },
      b: { body: '#E9A867', belly: '#FBE3C4', inner: '#F8C7BE' },
    },
    cat: {
      name: 'Cats', plural: 'cats', emoji: '🐱',
      a: { body: '#ABABBC', belly: '#E9E9F1', inner: '#F6A9BC', stripe: '#7E7E92' },
      b: { body: '#F2A55C', belly: '#FDE7CC', inner: '#F8C7BE', stripe: '#D27C34' },
    },
    fox: {
      name: 'Foxes', plural: 'foxes', emoji: '🦊',
      a: { body: '#F28A3E', belly: '#FFF4E8', inner: '#FFE0C7', tip: '#3B2A35' },
      b: { body: '#E6ECF4', belly: '#FFFFFF', inner: '#F2DDE6', tip: '#8E9AAD' },
    },
    panda: {
      name: 'Pandas', plural: 'pandas', emoji: '🐼',
      a: { body: '#F7F7F5', belly: '#FFFFFF', dark: '#2B2B33' },
      b: { body: '#FFF3E2', belly: '#FFFFFF', dark: '#3A2E2A' },
    },
    owl: {
      name: 'Owls', plural: 'owls', emoji: '🦉',
      a: { body: '#9E6C4E', belly: '#F3DFC6', face: '#F3DFC6', wing: '#7A5039' },
      b: { body: '#E9EDF3', belly: '#FFFFFF', face: '#FFFFFF', wing: '#C3CCD8' },
    },
    puppy: {
      name: 'Puppies', plural: 'puppies', emoji: '🐶',
      a: { body: '#EDBD78', belly: '#FFF1DC', ear: '#C78A46', muzzle: '#FFF1DC' },
      b: { body: '#8E5D3F', belly: '#E9CBA9', ear: '#5E3A26', muzzle: '#E9CBA9' },
    },
    hero: {
      name: 'Pause Patrol', plural: 'heroes', emoji: '🦸', blurb: 'Original superheroes',
      a: { head: '#F2C7A5', hair: '#2B2433', body: '#2F6FEB', belly: '#2F6FEB', cape: '#E8434F', mask: '#E8434F', emblem: '#FFD23F', feet: '#E8434F' },
      b: { head: '#A86E48', hair: '#1E1A1F', body: '#8E44D9', belly: '#8E44D9', cape: '#20B486', mask: '#20B486', emblem: '#FFFFFF', feet: '#20B486' },
    },
    dragon: {
      name: 'Dragons', plural: 'dragons', emoji: '🐲',
      a: { body: '#5CC48A', belly: '#E6F7C8', horn: '#F5E6C8', wing: '#3E9E6A' },
      b: { body: '#9B7BE8', belly: '#F0E6FF', horn: '#FFE7B8', wing: '#7356C9' },
    },
  };

  // Accessories unlock with levels (see app.js).
  const ACCESSORIES = {
    none: { name: 'Nothing', level: 1 },
    scarf: { name: 'Cosy scarf', level: 2 },
    partyhat: { name: 'Party hat', level: 4 },
    flowers: { name: 'Flower crown', level: 6 },
    crown: { name: 'Golden crown', level: 8 },
    halo: { name: 'Star halo', level: 10 },
  };

  const LINE = '#2A2030';
  const st = (w = 2.4) => `stroke="${LINE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  // Species-specific parts. Each returns { back, ears, marks, face, front, arms, feet }.
  const SPECIES = {
    bunny: (c) => ({
      back: `<circle cx="85" cy="113" r="7.5" fill="#FFFFFF" ${st()}/>`,
      ears: [
        [45, -10],
        [75, 10],
      ].map(([x, r]) => `<g transform="rotate(${r} ${x} 40)"><ellipse cx="${x}" cy="20" rx="9.5" ry="23" fill="${c.body}" ${st()}/><ellipse cx="${x}" cy="21" rx="4.4" ry="15.5" fill="${c.inner}"/></g>`).join(''),
    }),
    cat: (c) => ({
      back: `<path d="M80 114 Q104 112 101 88 Q100 79 94 82" fill="none" stroke="${LINE}" stroke-width="11" stroke-linecap="round"/><path d="M80 114 Q104 112 101 88 Q100 79 94 82" fill="none" stroke="${c.body}" stroke-width="6.6" stroke-linecap="round"/>`,
      ears: `<path d="M30 48 L33 14 L56 32 Z" fill="${c.body}" ${st()}/><path d="M35.5 40 L37 22 L49 32 Z" fill="${c.inner}"/><path d="M90 48 L87 14 L64 32 Z" fill="${c.body}" ${st()}/><path d="M84.5 40 L83 22 L71 32 Z" fill="${c.inner}"/>`,
      marks: `<path d="M55 30 L55.5 38 M60 28.5 L60 37 M65 30 L64.5 38" stroke="${c.stripe}" stroke-width="2.6" stroke-linecap="round"/>`,
    }),
    fox: (c) => ({
      back: `<g transform="rotate(35 95 96)"><ellipse cx="95" cy="96" rx="12.5" ry="24" fill="${c.body}" ${st()}/><ellipse cx="95" cy="78.5" rx="8" ry="7.5" fill="${c.belly}"/></g>`,
      ears: `<path d="M27 50 L29 8 L57 31 Z" fill="${c.body}" ${st()}/><path d="M33.5 41 L33.5 19 L48 31 Z" fill="${c.inner}"/><path d="M29 8 L28.3 22 L39 17 Z" fill="${c.tip}"/><path d="M93 50 L91 8 L63 31 Z" fill="${c.body}" ${st()}/><path d="M86.5 41 L86.5 19 L72 31 Z" fill="${c.inner}"/><path d="M91 8 L91.7 22 L81 17 Z" fill="${c.tip}"/>`,
      marks: `<path d="M28 64 Q38 87 60 89 Q82 87 92 64 Q78 76 60 70 Q42 76 28 64 Z" fill="${c.belly}"/>`,
      nose: LINE,
    }),
    panda: (c) => ({
      ears: `<circle cx="34" cy="32" r="11" fill="${c.dark}" ${st()}/><circle cx="86" cy="32" r="11" fill="${c.dark}" ${st()}/>`,
      marks: `<ellipse cx="46" cy="64" rx="8.6" ry="10.5" transform="rotate(32 46 64)" fill="${c.dark}"/><ellipse cx="74" cy="64" rx="8.6" ry="10.5" transform="rotate(-32 74 64)" fill="${c.dark}"/>`,
      face: `<circle cx="47" cy="64" r="3.6" fill="#FFFFFF"/><circle cx="47.6" cy="64.4" r="2.2" fill="${LINE}"/><circle cx="73" cy="64" r="3.6" fill="#FFFFFF"/><circle cx="72.4" cy="64.4" r="2.2" fill="${LINE}"/>`,
      limb: c.dark,
      nose: LINE,
    }),
    owl: (c) => ({
      ears: `<path d="M35 38 L29 13 L50 28 Z" fill="${c.body}" ${st()}/><path d="M85 38 L91 13 L70 28 Z" fill="${c.body}" ${st()}/>`,
      marks: `<circle cx="47" cy="62" r="13" fill="${c.face}"/><circle cx="73" cy="62" r="13" fill="${c.face}"/>`,
      face: `<circle cx="47" cy="62" r="7" fill="${LINE}"/><circle cx="49.6" cy="59.4" r="2.5" fill="#fff"/><circle cx="45" cy="65" r="1.1" fill="#fff"/><circle cx="73" cy="62" r="7" fill="${LINE}"/><circle cx="75.6" cy="59.4" r="2.5" fill="#fff"/><circle cx="71" cy="65" r="1.1" fill="#fff"/><path d="M55 71 L65 71 L60 80 Z" fill="#F2A93B" ${st(1.8)}/>`,
      arms: `<ellipse cx="35" cy="100" rx="9" ry="15" transform="rotate(16 35 100)" fill="${c.wing}" ${st()}/><ellipse cx="85" cy="100" rx="9" ry="15" transform="rotate(-16 85 100)" fill="${c.wing}" ${st()}/>`,
      bellyMarks: `<path d="M52 101 l3 3 l3 -3 M62 101 l3 3 l3 -3 M57 108 l3 3 l3 -3" fill="none" stroke="${darken(c.belly, 0.25)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
      feetColor: '#F2A93B',
      noMouth: true,
    }),
    puppy: (c) => ({
      back: `<path d="M82 110 Q97 102 95 87" fill="none" stroke="${LINE}" stroke-width="10.5" stroke-linecap="round"/><path d="M82 110 Q97 102 95 87" fill="none" stroke="${c.body}" stroke-width="6.2" stroke-linecap="round"/>`,
      marks: `<ellipse cx="60" cy="76" rx="13.5" ry="9.5" fill="${c.muzzle}"/>`,
      front: `<ellipse cx="29" cy="58" rx="10" ry="19" transform="rotate(18 29 58)" fill="${c.ear}" ${st()}/><ellipse cx="91" cy="58" rx="10" ry="19" transform="rotate(-18 91 58)" fill="${c.ear}" ${st()}/>`,
      nose: LINE,
      bigNose: true,
    }),
    hero: (c) => ({
      back: `<path d="M38 86 Q22 112 28 127 L92 127 Q98 112 82 86 Z" fill="${c.cape}" ${st()}/>`,
      ears: '',
      marks: `<path d="M28 52 Q27 25 60 25 Q93 25 92 52 Q86 37 73 35 Q66 42 55 37 Q40 38 28 52 Z" fill="${c.hair}" ${st()}/><path d="M29 59 Q60 51 91 59 L90 70 Q60 63 30 70 Z" fill="${c.mask}"/>`,
      face: `<ellipse cx="47" cy="63.5" rx="5.6" ry="4.3" fill="#fff"/><circle cx="48" cy="63.8" r="2.7" fill="${LINE}"/><circle cx="48.9" cy="62.7" r=".9" fill="#fff"/><ellipse cx="73" cy="63.5" rx="5.6" ry="4.3" fill="#fff"/><circle cx="72" cy="63.8" r="2.7" fill="${LINE}"/><circle cx="72.9" cy="62.7" r=".9" fill="#fff"/>`,
      bellyMarks: `<circle cx="60" cy="103" r="9.5" fill="${c.emblem}" ${st(2)}/><rect x="55.6" y="98" width="3" height="10" rx="1.2" fill="${c.body}"/><rect x="61.4" y="98" width="3" height="10" rx="1.2" fill="${c.body}"/>`,
      noNose: true,
    }),
    dragon: (c) => ({
      back: `<path d="M40 92 Q12 74 10 92 Q19 93 21 102 Q30 97 40 104 Z" fill="${c.wing}" ${st()}/><path d="M80 92 Q108 74 110 92 Q101 93 99 102 Q90 97 80 104 Z" fill="${c.wing}" ${st()}/><path d="M80 115 Q104 122 107 104 L114 99 L104 97 Q100 109 82 107 Z" fill="${c.body}" ${st()}/>`,
      ears: `<path d="M42 33 Q37 16 44 9 Q48 22 51 30 Z" fill="${c.horn}" ${st()}/><path d="M78 33 Q83 16 76 9 Q72 22 69 30 Z" fill="${c.horn}" ${st()}/>`,
      marks: `<path d="M55 29 L60 20 L65 29 Z" fill="${c.wing}" ${st(1.8)}/>`,
      bellyMarks: `<path d="M48 102 Q60 105 72 102 M50 109 Q60 112 70 109" fill="none" stroke="${darken(c.belly, 0.2)}" stroke-width="1.8" stroke-linecap="round"/>`,
      nostrils: true,
    }),
  };

  function accessoryArt(id) {
    switch (id) {
      case 'scarf':
        return `<path d="M33 87 Q60 100 87 87 L88 96 Q60 110 32 96 Z" fill="#E8434F" ${st()}/><path d="M71 98 L80 97 L83 117 L73 118 Z" fill="#E8434F" ${st()}/><path d="M73.5 107 L81.6 106.4 M74 112 L82.2 111.4" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".85"/><path d="M40 93 Q60 101 80 93" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".5" stroke-dasharray="3 4"/>`;
      case 'partyhat': {
        const g = uid('ph');
        return `<defs>${lin(g, '#FFE27A', '#F5A623')}</defs><path d="M47 32 L60 -1 L73 32 Q60 36 47 32 Z" fill="url(#${g})" ${st()}/><path d="M51.5 21 L68.5 21 L66.5 16 L53.5 16 Z" fill="#E8434F"/><path d="M55.6 10 L64.4 10 L63 6.5 L57 6.5 Z" fill="#3DAEFF"/><circle cx="60" cy="-3" r="4.6" fill="#FFFFFF" ${st(2)}/>`;
      }
      case 'flowers': {
        const cols = ['#F7A6C8', '#FFFFFF', '#C9A6FF', '#FFFFFF', '#F7A6C8'];
        return [-155, -125, -90, -55, -25]
          .map((deg, i) => {
            const a = (deg * Math.PI) / 180;
            const x = 60 + 33 * Math.cos(a);
            const y = 60 + 33 * Math.sin(a);
            const petals = [0, 72, 144, 216, 288]
              .map((p) => `<circle cx="${(x + 3.6 * Math.cos((p * Math.PI) / 180)).toFixed(1)}" cy="${(y + 3.6 * Math.sin((p * Math.PI) / 180)).toFixed(1)}" r="3.3" fill="${cols[i]}" stroke="${LINE}" stroke-width="1"/>`)
              .join('');
            const leaf = i < 4 ? `<ellipse cx="${(x + 7).toFixed(1)}" cy="${(y + 3).toFixed(1)}" rx="3.6" ry="1.8" transform="rotate(${deg + 120} ${(x + 7).toFixed(1)} ${(y + 3).toFixed(1)})" fill="#5FB06A"/>` : '';
            return leaf + petals + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.3" fill="#FFD23F"/>`;
          })
          .join('');
      }
      case 'crown': {
        const g = uid('cr');
        return `<defs>${lin(g, '#FFE98A', '#F0A92E')}</defs><path d="M44 33 L42 13 L52 22 L60 8 L68 22 L78 13 L76 33 Q60 37 44 33 Z" fill="url(#${g})" ${st()}/><circle cx="60" cy="27" r="3" fill="#E8434F"/><circle cx="50" cy="29" r="2.2" fill="#3DAEFF"/><circle cx="70" cy="29" r="2.2" fill="#3DAEFF"/><circle cx="42" cy="12" r="2.2" fill="#FFE98A" ${st(1.4)}/><circle cx="60" cy="7" r="2.2" fill="#FFE98A" ${st(1.4)}/><circle cx="78" cy="12" r="2.2" fill="#FFE98A" ${st(1.4)}/>`;
      }
      case 'halo':
        return `<ellipse cx="60" cy="13" rx="19" ry="5.5" fill="none" stroke="#FFE58A" stroke-width="8" opacity=".22"/><ellipse cx="60" cy="13" rx="19" ry="5.5" fill="none" stroke="#FFE58A" stroke-width="3.2"/><path d="M60 3 l1.6 3.4 3.6.4 -2.7 2.4.8 3.6 -3.3-1.9 -3.3 1.9.8-3.6 -2.7-2.4 3.6-.4z" fill="#FFF3B0"/>`;
      default:
        return '';
    }
  }

  /** Draw one companion. variant is 'a' or 'b'. */
  function companion(species, variant = 'a', accessory = 'none', opts) {
    const def = COMPANIONS[species] || COMPANIONS.bunny;
    const c = def[variant] || def.a;
    const sp = (SPECIES[species] || SPECIES.bunny)(c);
    const head = c.head || c.body;
    const gh = uid('h');
    const gb = uid('b');
    const defs = rad(gh, lighten(head, 0.35), head) + rad(gb, lighten(c.body, 0.25), darken(c.body, 0.04));
    const limb = sp.limb || c.body;
    const feetColor = sp.feetColor || c.feet || limb;

    const arms =
      sp.arms ??
      `<ellipse cx="37" cy="101" rx="6.5" ry="9.5" transform="rotate(22 37 101)" fill="${limb}" ${st()}/><ellipse cx="83" cy="101" rx="6.5" ry="9.5" transform="rotate(-22 83 101)" fill="${limb}" ${st()}/>`;
    const eyes =
      sp.face ??
      `<ellipse cx="47" cy="64" rx="4.6" ry="5.8" fill="${LINE}"/><circle cx="48.8" cy="61.6" r="1.8" fill="#fff"/><circle cx="45.8" cy="66.4" r=".9" fill="#fff"/><ellipse cx="73" cy="64" rx="4.6" ry="5.8" fill="${LINE}"/><circle cx="74.8" cy="61.6" r="1.8" fill="#fff"/><circle cx="71.8" cy="66.4" r=".9" fill="#fff"/>`;
    const cheeks = `<ellipse cx="37.5" cy="73.5" rx="5.6" ry="3.4" fill="#FF7E9D" opacity=".45"/><ellipse cx="82.5" cy="73.5" rx="5.6" ry="3.4" fill="#FF7E9D" opacity=".45"/>`;
    let nose = '';
    if (!sp.noNose && !sp.noMouth) {
      nose = sp.bigNose
        ? `<ellipse cx="60" cy="71.5" rx="4.6" ry="3.2" fill="${LINE}"/><ellipse cx="58.8" cy="70.6" rx="1.4" ry=".8" fill="#fff" opacity=".7"/>`
        : `<ellipse cx="60" cy="70.6" rx="2.7" ry="1.9" fill="${sp.nose || '#E9718D'}"/>`;
    }
    if (sp.nostrils) nose = `<circle cx="56.5" cy="71" r="1.2" fill="${LINE}"/><circle cx="63.5" cy="71" r="1.2" fill="${LINE}"/>`;
    const mouth = sp.noMouth
      ? ''
      : `<path d="M55 ${sp.bigNose ? 76.5 : 74} Q57.5 ${sp.bigNose ? 80 : 77.5} 60 ${sp.bigNose ? 75.5 : 73} Q62.5 ${sp.bigNose ? 80 : 77.5} 65 ${sp.bigNose ? 76.5 : 74}" fill="none" ${st(2)}/>`;

    const body =
      (sp.back || '') +
      (sp.ears || '') +
      `<ellipse cx="60" cy="101" rx="26" ry="22" fill="url(#${gb})" ${st()}/>` +
      `<ellipse cx="60" cy="106" rx="15" ry="12" fill="${c.belly}"/>` +
      (sp.bellyMarks || '') +
      `<ellipse cx="48" cy="122" rx="9" ry="5" fill="${feetColor}" ${st()}/><ellipse cx="72" cy="122" rx="9" ry="5" fill="${feetColor}" ${st()}/>` +
      arms +
      `<circle cx="60" cy="60" r="33" fill="url(#${gh})" ${st()}/>` +
      (sp.marks || '') +
      cheeks +
      eyes +
      nose +
      mouth +
      (sp.front || '') +
      accessoryArt(accessory);
    return svg('0 -10 120 140', defs, body, opts);
  }

  // ---------- Rewards ----------
  const starPath = (cx, cy, R, r, pts = 5) => {
    let d = '';
    for (let i = 0; i < pts * 2; i++) {
      const rr = i % 2 ? r : R;
      const a = (Math.PI / pts) * i - Math.PI / 2;
      d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)} `;
    }
    return d + 'Z';
  };
  const stem = (c = '#3F8A4B') => `<path d="M32 62 Q30 48 32 34" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M31 56 Q16 52 15 39 Q27 42 31 52 Z" fill="#5FB06A"/><path d="M33 59 Q46 53 48 43 Q38 46 33 55 Z" fill="#4E9C5A"/>`;
  const outline = (c) => `stroke="${c}" stroke-width="1.6" stroke-linejoin="round"`;

  function gem(cols) {
    const [l2, l1, m, d, ln] = cols;
    return `<polygon points="14,24 23,12 41,12 50,24 32,56" fill="${m}"/><polygon points="14,24 23,12 32,24" fill="${l1}"/><polygon points="23,12 41,12 32,24" fill="${l2}"/><polygon points="41,12 50,24 32,24" fill="${l1}"/><polygon points="14,24 32,24 32,56" fill="${d}"/><polygon points="32,24 50,24 32,56" fill="${m}"/><polygon points="14,24 23,12 41,12 50,24 32,56" fill="none" ${outline(ln)}/><path d="M24 16 L28 14" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`;
  }

  const REWARDS = {
    garden: {
      tulip: () => {
        const a = uid('t');
        return [lin(a, '#FFA6C6', '#D2477F'), stem() + `<path d="M19 14 Q17 34 32 36 Q47 34 45 14 L38.5 21 L32 9 L25.5 21 Z" fill="url(#${a})" ${outline('#A8336A')}/><path d="M23.5 19 Q23 28 28 31.5" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/>`];
      },
      daisy: () => {
        const a = uid('d');
        const petals = Array.from({ length: 12 }, (_, i) => `<ellipse cx="32" cy="11.5" rx="3.7" ry="8" fill="#FFFFFF" stroke="#DCD6EA" stroke-width=".9" transform="rotate(${i * 30} 32 22)"/>`).join('');
        return [rad(a, '#FFE584', '#F0A92E'), stem() + petals + `<circle cx="32" cy="22" r="6.5" fill="url(#${a})" ${outline('#D08A1E')}/>`];
      },
      rose: () => {
        const a = uid('r');
        return [rad(a, '#FF8E9F', '#C9314B'), stem() + `<path d="M23 31 Q32 39 41 31 Q37 36 32 36.5 Q27 36 23 31 Z" fill="#4E9C5A"/><circle cx="32" cy="22" r="13" fill="url(#${a})" ${outline('#9E2238')}/><path d="M32 22 m-1 -1 a3 3 0 1 1 3 3 a6 6 0 1 1 -6.5 -6 a9.5 9.5 0 0 1 10 9.5" fill="none" stroke="#9E2238" stroke-width="1.8" stroke-linecap="round"/>`];
      },
    },
    sky: {
      star: () => {
        const a = uid('s');
        return [lin(a, '#FFF2A8', '#F5B23D'), `<path d="${starPath(32, 33, 26, 11.5)}" fill="url(#${a})" ${outline('#D98C22')}/><path d="M26 22 L29 18" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>`];
      },
      moon: () => {
        const a = uid('m');
        return [lin(a, '#FFF7D4', '#F2CB62'), `<path d="M40 7 A26 26 0 1 0 58 45 A21 21 0 0 1 40 7 Z" fill="url(#${a})" ${outline('#D4A53A')}/><circle cx="21" cy="30" r="3.4" fill="#E2B44C" opacity=".55"/><circle cx="29" cy="45" r="2.4" fill="#E2B44C" opacity=".55"/><circle cx="20" cy="42" r="1.6" fill="#E2B44C" opacity=".55"/>`];
      },
      sparkle: () => {
        const a = uid('k');
        return [lin(a, '#EAF7FF', '#5DB6FF'), `<path d="M30 5 Q33 28 56 31 Q33 34 30 57 Q27 34 4 31 Q27 28 30 5 Z" fill="url(#${a})" ${outline('#3D95E0')}/><path d="M51 6 Q52 12 58 13 Q52 14 51 20 Q50 14 44 13 Q50 12 51 6 Z" fill="#BFE6FF"/>`];
      },
    },
    gems: {
      amethyst: () => ['', gem(['#EEE2FF', '#C9A6FF', '#9B6BEA', '#6E3FC2', '#4B2A8A'])],
      emerald: () => [
        '',
        `<polygon points="20,8 44,8 54,18 54,46 44,56 20,56 10,46 10,18" fill="#22A262"/><polygon points="24,15 40,15 47,22 47,42 40,49 24,49 17,42 17,22" fill="#5BD08F"/><polygon points="27,21 37,21 41,25 41,39 37,43 27,43 23,39 23,25" fill="#9BE8BB"/><path d="M20 8 L24 15 M44 8 L40 15 M54 18 L47 22 M54 46 L47 42 M44 56 L40 49 M20 56 L24 49 M10 46 L17 42 M10 18 L17 22" stroke="#137A47" stroke-width="1.3"/><polygon points="20,8 44,8 54,18 54,46 44,56 20,56 10,46 10,18" fill="none" ${outline('#0E5C35')}/><path d="M26 24 L30 22" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>`,
      ],
      topaz: () => {
        const a = uid('z');
        return [rad(a, '#FFE7AE', '#EE8F22'), `<path d="M32 5 Q51 23 51 38 A19 19 0 0 1 13 38 Q13 23 32 5 Z" fill="url(#${a})" ${outline('#B86512')}/><path d="M32 5 L25 30 L32 56 M32 5 L39 30 L32 56 M13 38 L25 30 L39 30 L51 38" fill="none" stroke="#C9741A" stroke-width="1.2" opacity=".7"/><ellipse cx="25" cy="24" rx="2.6" ry="5" fill="#fff" opacity=".6" transform="rotate(25 25 24)"/>`];
      },
    },
    snacks: {
      carrot: () => {
        const a = uid('c');
        return [lin(a, '#FFA94F', '#EE7419'), `<path d="M32 20 Q24 4 27.5 2 Q34 9 32 20 Z M32 20 Q36 1 42 5 Q39 14 32 20 Z M32 20 Q19 10 17.5 14.5 Q25 17 32 20 Z" fill="#5FB06A"/><path d="M21 22 Q32 16 43 22 L34.5 58 Q32 62 29.5 58 Z" fill="url(#${a})" ${outline('#C2561A')}/><path d="M26 31 L31 31 M33 39 L38 39 M28 47 L32 47" stroke="#C2561A" stroke-width="1.6" stroke-linecap="round"/>`];
      },
      strawberry: () => {
        const a = uid('w');
        const seeds = [[24, 30], [32, 28], [40, 30], [21, 38], [29, 37], [37, 37], [44, 38], [26, 45], [34, 46], [30, 53], [40, 45]]
          .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.1" ry="1.7" fill="#FFE08A"/>`)
          .join('');
        return [rad(a, '#FF7383', '#D2263B'), `<path d="M32 59 Q11 45 13 29 Q15 19 32 21 Q49 19 51 29 Q53 45 32 59 Z" fill="url(#${a})" ${outline('#9C1A2B')}/>${seeds}<path d="M18 23 L27 19 L25 12 L32 16.5 L39 12 L37 19 L46 23 L32 25.5 Z" fill="#4E9C5A" ${outline('#2F6E3B')}/><path d="M32 16 Q32 9 35 6" stroke="#2F6E3B" stroke-width="2" fill="none" stroke-linecap="round"/>`];
      },
      clover: () => {
        const heart = 'M32 30 C26 24 19 16 25 11 C29 8 32 12 32 14 C32 12 35 8 39 11 C45 16 38 24 32 30 Z';
        const leaves = [0, 90, 180, 270]
          .map((r, i) => `<path d="${heart}" transform="rotate(${r} 32 30)" fill="${i % 2 ? '#5FB06A' : '#4E9C5A'}" ${outline('#2F6E3B')}/>`)
          .join('');
        return ['', `<path d="M32 30 Q37 46 30 61" stroke="#3F8A4B" stroke-width="3" fill="none" stroke-linecap="round"/>${leaves}<circle cx="32" cy="30" r="2" fill="#9BD58A"/>`];
      },
    },
    aquarium: {
      fish: () => {
        const a = uid('f');
        return [lin(a, '#FFB860', '#F2762A'), `<path d="M43 32 L59 19 Q55 32 59 45 Z" fill="#F2762A" ${outline('#B4521A')}/><path d="M24 21 Q31 12 38 22 Z" fill="#F2762A" ${outline('#B4521A')}/><ellipse cx="28" cy="32" rx="17" ry="12.5" fill="url(#${a})" ${outline('#B4521A')}/><path d="M25 20.5 Q20 32 25 43.5" stroke="#fff" stroke-width="3.2" fill="none" opacity=".9"/><circle cx="17.5" cy="29.5" r="3.4" fill="${LINE}"/><circle cx="18.6" cy="28.4" r="1.1" fill="#fff"/><path d="M11.5 35 Q13.5 37 15.5 35.5" stroke="#B4521A" stroke-width="1.4" fill="none" stroke-linecap="round"/>`];
      },
      jellyfish: () => {
        const a = uid('j');
        const t = [20, 28, 36, 44].map((x, i) => `<path d="M${x} 33 Q${x - 4} 41 ${x} 47 Q${x + 4} 53 ${x - (i % 2 ? 2 : -2)} 60" stroke="#F0A2E6" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('');
        return [lin(a, '#FFD0F3', '#E27AD5'), `${t}<path d="M11 32 Q11 9 32 9 Q53 9 53 32 Q48 36.5 42.5 32 Q37 36.5 32 32 Q27 36.5 21.5 32 Q16 36.5 11 32 Z" fill="url(#${a})" ${outline('#B44FA8')}/><ellipse cx="21" cy="17" rx="5" ry="3" fill="#fff" opacity=".5" transform="rotate(-25 21 17)"/><circle cx="26" cy="24" r="1.9" fill="${LINE}"/><circle cx="38" cy="24" r="1.9" fill="${LINE}"/><path d="M29.5 27.5 Q32 30 34.5 27.5" stroke="${LINE}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`];
      },
      turtle: () => {
        const a = uid('u');
        return [rad(a, '#9FDC86', '#3E9152'), `<ellipse cx="19" cy="45" rx="5.5" ry="3.8" fill="#B7E39A" ${outline('#2E6E3D')}/><ellipse cx="44" cy="45" rx="5.5" ry="3.8" fill="#B7E39A" ${outline('#2E6E3D')}/><circle cx="54" cy="34" r="6.5" fill="#B7E39A" ${outline('#2E6E3D')}/><circle cx="56" cy="32.5" r="1.4" fill="${LINE}"/><path d="M12 41 Q11 16 32 16 Q53 16 52 41 Z" fill="url(#${a})" ${outline('#2E6E3D')}/><path d="M26 23 L38 23 L42 31 L38 38 L26 38 L22 31 Z" fill="none" stroke="#2E6E3D" stroke-width="1.5" opacity=".7"/><path d="M10 41 L54 41 Q54 45 50 45 L14 45 Q10 45 10 41 Z" fill="#2E6E3D"/>`];
      },
    },
    bakery: {
      cupcake: () => {
        const a = uid('w');
        const b = uid('f');
        const sprinkles = [[22, 30, '#3DAEFF', 20], [30, 22, '#FFD23F', -30], [39, 27, '#5BD08F', 40], [27, 33, '#FFFFFF', -10], [43, 33, '#3DAEFF', 15]]
          .map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="4.5" height="1.8" rx=".9" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`)
          .join('');
        return [lin(a, '#7CC4FF', '#3D8EE0') + lin(b, '#FFE4F0', '#F7A1C5'), `<path d="M17 35 L47 35 L42.5 59 L21.5 59 Z" fill="url(#${a})" ${outline('#2C6FB8')}/><path d="M25 35 L26.5 59 M32 35 L32 59 M39 35 L37.5 59" stroke="#2C6FB8" stroke-width="1.3"/><path d="M13 37 Q11 27 21 25 Q21 14 32 14 Q43 14 43 25 Q53 27 51 37 Z" fill="url(#${b})" ${outline('#C96B96')}/>${sprinkles}<path d="M35 9 Q37 4 41 3.5" stroke="#5B3A2A" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="34" cy="11" r="5" fill="#E23B4E" ${outline('#9C1A2B')}/><circle cx="32.5" cy="9.5" r="1.3" fill="#fff" opacity=".8"/>`];
      },
      donut: () => {
        const sprinkles = [[24, 20, '#3DAEFF', 30], [38, 19, '#FFD23F', -40], [45, 30, '#FFFFFF', 70], [40, 44, '#5BD08F', 20], [24, 45, '#FFD23F', -60], [18, 32, '#5BD08F', 80]]
          .map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="4.5" height="1.8" rx=".9" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`)
          .join('');
        return ['', `<circle cx="32" cy="33" r="15" fill="none" stroke="#B9783A" stroke-width="18.6"/><circle cx="32" cy="33" r="15" fill="none" stroke="#E3A35E" stroke-width="16"/><circle cx="32" cy="32" r="13.5" fill="none" stroke="#F58EBB" stroke-width="11"/>${sprinkles}<path d="M19 24 Q22 19 27 17.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>`];
      },
      macaron: () => {
        const a = uid('o');
        return [lin(a, '#D2F4DE', '#82D7A4'), `<path d="M13 38 L51 38 L52 40 Q52 53 32 53 Q12 53 12 40 Z" fill="url(#${a})" ${outline('#3E9E6A')}/><rect x="13" y="30" width="38" height="8" rx="4" fill="#FFF4E2" ${outline('#D9C2A0')}/><path d="M12 27 Q12 12 32 12 Q52 12 52 27 Z" fill="url(#${a})" ${outline('#3E9E6A')}/><path d="M12 27 L52 27 L50.5 31 L13.5 31 Z" fill="#9AE0B5" ${outline('#3E9E6A')}/><path d="M20 19 Q24 15 30 14.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`];
      },
    },
    meadow: {
      butterfly: () => {
        const a = uid('b');
        return [lin(a, '#8FD0FF', '#5B6CFF'), `<ellipse cx="20" cy="22" rx="13" ry="10.5" transform="rotate(-22 20 22)" fill="url(#${a})" ${outline('#3A44B8')}/><ellipse cx="44" cy="22" rx="13" ry="10.5" transform="rotate(22 44 22)" fill="url(#${a})" ${outline('#3A44B8')}/><ellipse cx="22.5" cy="41" rx="8.5" ry="9.5" transform="rotate(20 22.5 41)" fill="#B48CFF" ${outline('#6A44C2')}/><ellipse cx="41.5" cy="41" rx="8.5" ry="9.5" transform="rotate(-20 41.5 41)" fill="#B48CFF" ${outline('#6A44C2')}/><circle cx="17" cy="21" r="3" fill="#fff" opacity=".8"/><circle cx="47" cy="21" r="3" fill="#fff" opacity=".8"/><ellipse cx="32" cy="33" rx="3.2" ry="15" fill="${LINE}"/><path d="M31 19 Q27 10 23 9 M33 19 Q37 10 41 9" stroke="${LINE}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="23" cy="9" r="1.8" fill="${LINE}"/><circle cx="41" cy="9" r="1.8" fill="${LINE}"/>`];
      },
      ladybug: () => {
        const a = uid('l');
        return [rad(a, '#FF7568', '#D2302A'), `<circle cx="32" cy="18" r="9.5" fill="${LINE}"/><circle cx="28" cy="15" r="2" fill="#fff"/><circle cx="36" cy="15" r="2" fill="#fff"/><path d="M27 10 Q24 4 21 4 M37 10 Q40 4 43 4" stroke="${LINE}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="32" cy="38" r="20" fill="url(#${a})" stroke="${LINE}" stroke-width="1.8"/><path d="M32 18 L32 58" stroke="${LINE}" stroke-width="2"/><circle cx="23" cy="31" r="3.7" fill="${LINE}"/><circle cx="41" cy="31" r="3.7" fill="${LINE}"/><circle cx="21" cy="45" r="3.2" fill="${LINE}"/><circle cx="43" cy="45" r="3.2" fill="${LINE}"/><ellipse cx="23" cy="24" rx="4" ry="2" fill="#fff" opacity=".45" transform="rotate(-30 23 24)"/>`];
      },
      bee: () => {
        const a = uid('e');
        const cp = uid('cp');
        return [
          lin(a, '#FFE36E', '#F5B82E') + `<clipPath id="${cp}"><ellipse cx="32" cy="37" rx="18" ry="14"/></clipPath>`,
          `<ellipse cx="25" cy="19" rx="8" ry="11" transform="rotate(-18 25 19)" fill="#E9F6FF" opacity=".9" ${outline('#9CC6E6')}/><ellipse cx="39" cy="19" rx="8" ry="11" transform="rotate(18 39 19)" fill="#E9F6FF" opacity=".9" ${outline('#9CC6E6')}/><path d="M49 37 L57 37 L49.5 41.5 Z" fill="${LINE}"/><ellipse cx="32" cy="37" rx="18" ry="14" fill="url(#${a})"/><g clip-path="url(#${cp})"><rect x="29" y="20" width="5.5" height="34" fill="${LINE}"/><rect x="39.5" y="20" width="5.5" height="34" fill="${LINE}"/></g><ellipse cx="32" cy="37" rx="18" ry="14" fill="none" stroke="${LINE}" stroke-width="1.8"/><circle cx="20" cy="34" r="2.3" fill="${LINE}"/><circle cx="20.8" cy="33.2" r=".8" fill="#fff"/><path d="M17 40 Q19.5 42.5 22 40" stroke="${LINE}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
        ];
      },
    },
    space: {
      planet: () => {
        const a = uid('p');
        return [rad(a, '#C3B2FF', '#6A4FD8'), `<ellipse cx="32" cy="33" rx="29" ry="8.5" fill="none" stroke="#F5C26B" stroke-width="3.2" transform="rotate(-14 32 33)"/><circle cx="32" cy="32" r="16.5" fill="url(#${a})" ${outline('#4B33A8')}/><path d="M17.5 27 Q32 31 46.5 27 M16.5 36 Q32 40 47.5 36" stroke="#8E78F0" stroke-width="2.2" fill="none" opacity=".8"/><path d="M3.6 39.5 A29 8.5 -14 0 0 60.4 26.5" fill="none" stroke="#F5C26B" stroke-width="3.2"/><circle cx="25" cy="24" r="3" fill="#fff" opacity=".35"/>`];
      },
      rocket: () => {
        const a = uid('k');
        const f = uid('fl');
        return [lin(a, '#FFFFFF', '#CBD5E4') + lin(f, '#FFE36E', '#FF7A2F'), `<path d="M24 44 Q32 64 40 44 Z" fill="url(#${f})"/><path d="M20 33 L11 49 L21.5 45 Z" fill="#E8434F" ${outline('#A3222E')}/><path d="M44 33 L53 49 L42.5 45 Z" fill="#E8434F" ${outline('#A3222E')}/><path d="M32 4 Q47 16 44.5 44 L19.5 44 Q17 16 32 4 Z" fill="url(#${a})" ${outline('#6F7E99')}/><path d="M32 4 Q40 10 42.5 18 L21.5 18 Q24 10 32 4 Z" fill="#E8434F" ${outline('#A3222E')}/><circle cx="32" cy="29" r="5.8" fill="#7CC4FF" stroke="#6F7E99" stroke-width="2.2"/><circle cx="30.4" cy="27.4" r="1.6" fill="#fff" opacity=".8"/>`];
      },
      ufo: () => {
        const a = uid('d');
        const b = uid('s');
        return [lin(a, '#D8F7FF', '#7CC4FF') + lin(b, '#E1E7EF', '#8896AB'), `<path d="M24 42 L17 61 L47 61 L40 42 Z" fill="#BFF3FF" opacity=".22"/><path d="M20 31 Q20 13 32 13 Q44 13 44 31 Z" fill="url(#${a})" ${outline('#3D8EE0')}/><circle cx="32" cy="25" r="5" fill="#7BE495"/><circle cx="30.3" cy="24.4" r="1.2" fill="${LINE}"/><circle cx="33.7" cy="24.4" r="1.2" fill="${LINE}"/><ellipse cx="32" cy="35" rx="27" ry="9.5" fill="url(#${b})" ${outline('#56637A')}/><circle cx="15" cy="36" r="2.4" fill="#FFE36E"/><circle cx="25.5" cy="39.5" r="2.4" fill="#FFE36E"/><circle cx="38.5" cy="39.5" r="2.4" fill="#FFE36E"/><circle cx="49" cy="36" r="2.4" fill="#FFE36E"/>`];
      },
    },
  };

  /** Render one reward, e.g. reward('sky', 'moon'). */
  function reward(set, kind, opts) {
    const fn = (REWARDS[set] || {})[kind];
    if (!fn) return '';
    const [defs, body] = fn();
    return svg('0 0 64 64', defs, body, opts);
  }

  const rewardKinds = (set) => Object.keys(REWARDS[set] || REWARDS.garden);

  // ---------- Badge icons (line glyphs, drawn in currentColor) ----------
  const BADGE_ICONS = {
    'first-pause': 'M7 21V4h10v17M4 21h16M14 12.5h.01',
    'first-win': 'M12 20v-8m0 0c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6Zm0 0c0-3.5-2.5-6-6-6 0 3.5 2.5 6 6 6Z',
    'high-five': 'M6 12l6-4 6 4M6 17l6-4 6 4',
    quest: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 4.4h.01',
    'streak-3': 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4.5 3-6.5 1 2 2 3 3 3-1-3-1-5 0-7.5Z',
    explorer: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5Z',
    reflexes: 'M13 3 5 14h6l-1 7 8-11h-6Z',
    'night-owl': 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z',
    'all-in': 'M4 9v6M7.5 6.5v11M16.5 6.5v11M20 9v6M7.5 12h9',
    collector: 'M12 3l8 4.5v9L12 21l-8-4.5v-9ZM12 12l8-4.5M12 12v9M12 12 4 7.5',
    'streak-7': 'M8 4h8v5a4 4 0 0 1-8 0ZM8 6H5a3 3 0 0 0 3 4m8-4h3a3 3 0 0 1-3 4m-4 3v4m-4 3h8',
    quarter: 'M6.5 4h11L21 9l-9 11L3 9Zm-3.5 5h18M9.5 4 8 9l4 11 4-11-1.5-5',
    'level-5': 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z',
    century: 'M4 17 3 7l5 4 4-7 4 7 5-4-1 10ZM4 20.5h16',
  };
  const badgeIcon = (id) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${BADGE_ICONS[id] || BADGE_ICONS['level-5']}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  window.Art = { companion, reward, rewardKinds, badgeIcon, COMPANIONS, ACCESSORIES, REWARDS };
})();
