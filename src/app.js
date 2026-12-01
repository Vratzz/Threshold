/**
 * Threshold — app logic.
 *
 * Flow: onboarding → door (pick a reason) → breathe → moment (fact + activity)
 *       → outcome (you earn your chosen reward and XP, or a no-shame exit) → progress.
 *
 * Game layer: XP, levels, a daily quest and badges are all worked out from the
 * log, so they can never drift out of sync with what you actually did.
 *
 * All state lives in localStorage under one key. No network calls, no analytics.
 */
(function () {
  const { reasons, targets, rewards, levelTitles, badges } = window.ThresholdContent;
  const { companion, reward, rewardKinds, badgeIcon, COMPANIONS, ACCESSORIES } = window.Art;

  const STORAGE_KEY = 'threshold:v1';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- State ----------
  const defaultState = () => ({
    name: '',
    target: 'instagram',
    reward: 'garden', // see ThresholdContent.rewards
    companion: 'bunny', // see Art.COMPANIONS
    accessory: 'none', // see Art.ACCESSORIES; unlocks with level
    bestReaction: null, // ms, from the tap game
    onboarded: false,
    log: [], // { t, reason, outcome: 'instead' | 'opened', reward?: { set, kind }, pausedMs, bonus? }
    reminders: {
      on: false,
      items: [
        { time: '21:30', days: [1, 2, 3, 4, 5] },
        { time: '15:00', days: [0, 6] },
        { time: '23:30', days: [0, 1, 2, 3, 4, 5, 6] },
      ],
    },
  });

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
    } catch {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage can be unavailable (private mode); the app still works for this session */
    }
  }

  let state = load();
  const session = { reason: null, startedAt: 0, factIndex: 0, cleanup: null, activityDone: false };

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const target = () => targets[state.target] || targets.instagram;
  const reasonById = (id) => reasons.find((r) => r.id === id);
  const rewardSet = () => rewards[state.reward] || rewards.garden;
  // Older logs stored a bare `flower`; treat those as garden rewards.
  const rewardOf = (l) => l.reward || (l.flower ? { set: 'garden', kind: l.flower } : null);
  const earned = () => state.log.map(rewardOf).filter(Boolean);
  const pals = () => COMPANIONS[state.companion] || COMPANIONS.bunny;
  const withPals = (text) => String(text).replace(/\{pals\}/g, pals().plural);
  const escapeHTML = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => (el.hidden = true), 2400);
  }

  // ---------- Game: XP, levels, quest, badges ----------
  const XP = { instead: 10, opened: 3, activity: 5, quest: 20 };
  const QUEST_GOAL = 3; // choose something else 3 times in a day
  const dayKey = (t) => new Date(t).toDateString();
  const levelStart = (L) => 25 * L * (L - 1);
  const levelFor = (xp) => Math.max(1, Math.floor((1 + Math.sqrt(1 + (4 * xp) / 25)) / 2));
  const titleFor = (L) => levelTitles[Math.min(L, levelTitles.length) - 1];

  function progress(log = state.log) {
    let xp = 0;
    const winsByDay = {};
    let activities = 0;
    log.forEach((l) => {
      xp += l.outcome === 'instead' ? XP.instead : XP.opened;
      if (l.bonus) {
        xp += l.bonus;
        activities++;
      }
      if (l.outcome === 'instead') winsByDay[dayKey(l.t)] = (winsByDay[dayKey(l.t)] || 0) + 1;
    });
    const questDays = Object.values(winsByDay).filter((n) => n >= QUEST_GOAL).length;
    xp += questDays * XP.quest;
    const level = levelFor(xp);
    const wins = log.filter((l) => l.outcome === 'instead');
    return {
      xp,
      level,
      title: titleFor(level),
      into: xp - levelStart(level),
      span: levelStart(level + 1) - levelStart(level),
      wins: wins.length,
      pauses: log.length,
      activities,
      questDays,
      today: winsByDay[dayKey(Date.now())] || 0,
      bestStreak: bestStreak(Object.keys(winsByDay)),
      reasons: new Set(log.map((l) => l.reason).filter(Boolean)).size,
      sets: new Set(wins.map(rewardOf).filter(Boolean).map((r) => r.set)).size,
      nightOwl: wins.some((l) => {
        const h = new Date(l.t).getHours();
        return h >= 23 || h < 4;
      }),
    };
  }

  function bestStreak(dayStrings) {
    const days = dayStrings.map((d) => new Date(d).getTime()).sort((a, b) => a - b);
    let best = 0;
    let run = 0;
    days.forEach((d, i) => {
      run = i && Math.round((d - days[i - 1]) / 864e5) === 1 ? run + 1 : 1;
      best = Math.max(best, run);
    });
    return best;
  }

  const BADGE_TESTS = {
    'first-pause': (p) => p.pauses >= 1,
    'first-win': (p) => p.wins >= 1,
    'high-five': (p) => p.wins >= 5,
    quest: (p) => p.questDays >= 1,
    'streak-3': (p) => p.bestStreak >= 3,
    explorer: (p) => p.reasons >= reasons.length,
    reflexes: () => state.bestReaction != null && state.bestReaction <= 300,
    'night-owl': (p) => p.nightOwl,
    'all-in': (p) => p.activities >= 10,
    collector: (p) => p.sets >= 3,
    'streak-7': (p) => p.bestStreak >= 7,
    quarter: (p) => p.wins >= 25,
    'level-5': (p) => p.level >= 5,
    century: (p) => p.wins >= 100,
  };
  const earnedBadges = (p) => badges.filter((b) => BADGE_TESTS[b.id](p)).map((b) => b.id);

  const unlocked = (acc, level) => (ACCESSORIES[acc]?.level || 1) <= level;
  const outfit = () => (unlocked(state.accessory, progress().level) ? state.accessory : 'none');

  function renderPals() {
    const p = pals();
    $$('[data-pals]').forEach((el) => {
      el.innerHTML =
        `<div class="pal pal--left">${companion(state.companion, 'a', outfit(), { label: `Your first ${p.name.toLowerCase()} companion` })}</div>` +
        `<div class="pal pal--right">${companion(state.companion, 'b', outfit(), { label: `Your second ${p.name.toLowerCase()} companion` })}</div>`;
    });
  }

  function questDots(n) {
    return Array.from({ length: QUEST_GOAL }, (_, i) => `<span class="quest-dot${i < n ? ' is-done' : ''}"></span>`).join('');
  }

  // ---------- Navigation ----------
  function go(name) {
    if (session.cleanup) {
      session.cleanup();
      session.cleanup = null;
    }
    $$('.screen').forEach((s) => (s.hidden = s.id !== `screen-${name}`));
    // Top-level sections get the tab bar; onboarding and the pause flow stay focused without it.
    $('#topbar').hidden = !['door', 'garden', 'settings'].includes(name);
    $$('#topbar [data-go]').forEach((b) =>
      b.dataset.go === name ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')
    );
    const screen = $(`#screen-${name}`);
    screen.classList.remove('enter');
    void screen.offsetWidth; // restart entrance animation
    screen.classList.add('enter');
    const renderers = { onboarding: renderOnboarding, door: renderDoor, garden: renderGarden, settings: renderSettings };
    if (name === 'door' || name === 'onboarding') renderPals();
    if (renderers[name]) renderers[name]();
    window.scrollTo(0, 0);
    const heading = $('h1, .breath-label', screen);
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-go]');
    if (btn) go(btn.dataset.go);
  });

  // ---------- Pickers (onboarding + settings) ----------
  function tile({ name, value, checked, disabled, preview, title, blurb, previewClass = '' }) {
    return `
      <label class="tile${disabled ? ' is-locked' : ''}">
        <input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''} />
        <span class="tile-inner">
          <span class="tile-check" aria-hidden="true"><svg><use href="#${disabled ? 'i-lock' : 'i-check'}"/></svg></span>
          <span class="tile-preview ${previewClass}" aria-hidden="true">${preview}</span>
          <span class="tile-name">${title}</span>
          <span class="tile-blurb">${blurb}</span>
        </span>
      </label>`;
  }

  /** Scroll a picker row so the current choice is in view. */
  function revealChecked(el) {
    requestAnimationFrame(() => {
      const t = $('input:checked', el)?.closest('.tile');
      el.scrollLeft = t ? Math.max(0, t.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - 24) : 0;
    });
  }

  function renderRewardPicker(el, selected) {
    el.setAttribute('role', 'radiogroup');
    el.innerHTML = Object.entries(rewards)
      .map(([id, r]) =>
        tile({
          name: 'reward', value: id, checked: id === selected, title: r.name, blurb: withPals(r.blurb),
          preview: rewardKinds(id).map((k) => reward(id, k)).join(''), previewClass: `tile-preview--${id}`,
        })
      )
      .join('');
    revealChecked(el);
  }

  function renderCompanionPicker(el, selected) {
    el.setAttribute('role', 'radiogroup');
    el.innerHTML = Object.entries(COMPANIONS)
      .map(([id, c]) =>
        tile({
          name: 'companion', value: id, checked: id === selected, title: c.name, blurb: c.blurb || `Two ${c.plural}`,
          preview: companion(id, 'a') + companion(id, 'b'), previewClass: 'tile-preview--pals',
        })
      )
      .join('');
    revealChecked(el);
  }

  function renderOutfitPicker(el, species, selected) {
    const level = progress().level;
    el.setAttribute('role', 'radiogroup');
    el.innerHTML = Object.entries(ACCESSORIES)
      .map(([id, a]) => {
        const open = unlocked(id, level);
        return tile({
          name: 'accessory', value: id, checked: id === selected && open, disabled: !open, title: a.name,
          blurb: open ? (id === 'none' ? 'Just as they are' : 'Unlocked') : `Unlocks at level ${a.level}`,
          preview: companion(species, 'a', id), previewClass: 'tile-preview--outfit',
        });
      })
      .join('');
    revealChecked(el);
  }

  // ---------- Onboarding ----------
  function renderOnboarding() {
    showStep(1);
    renderCompanionPicker($('#screen-onboarding [data-companion-picker]'), state.companion);
    renderRewardPicker($('#screen-onboarding [data-reward-picker]'), state.reward);
  }

  // Changing companions updates the preview right away.
  document.addEventListener('change', (e) => {
    if (e.target.name === 'companion') {
      state.companion = e.target.value;
      renderPals();
      const outfitPicker = $('#settings-form [data-outfit-picker]');
      if (!$('#screen-settings').hidden) renderOutfitPicker(outfitPicker, state.companion, $('input[name="accessory"]:checked')?.value || state.accessory);
      $$('[data-reward-picker] .tile-blurb').forEach((b, i) => (b.textContent = withPals(Object.values(rewards)[i].blurb)));
    }
  });

  // Onboarding is three short steps instead of one long form.
  let obStep = 1;
  function showStep(n) {
    obStep = n;
    $$('#onboarding-form .ob-step').forEach((s) => (s.hidden = Number(s.dataset.step) !== n));
    $$('.ob-progress span').forEach((d, i) => d.classList.toggle('is-on', i < n));
    $('#screen-onboarding').scrollTo?.(0, 0);
    window.scrollTo(0, 0);
    $(`#onboarding-form .ob-step[data-step="${n}"] .display`)?.focus({ preventScroll: true });
  }
  $('#onboarding-form').addEventListener('click', (e) => {
    if (e.target.closest('[data-back]')) return showStep(obStep - 1);
    if (!e.target.closest('[data-next]')) return;
    if (obStep === 1) {
      const input = $('#onboarding-form input[name="name"]');
      const empty = !input.value.trim();
      $('#name-error').hidden = !empty;
      input.setAttribute('aria-invalid', String(empty));
      if (empty) return input.focus();
    }
    showStep(obStep + 1);
  });
  $('#onboarding-form input[name="name"]').addEventListener('input', (e) => {
    if (e.target.value.trim()) {
      $('#name-error').hidden = true;
      e.target.removeAttribute('aria-invalid');
    }
  });
  $('#onboarding-form').addEventListener('keydown', (e) => {
    // Enter in the name field moves on rather than submitting the whole form
    if (e.key === 'Enter' && e.target.name === 'name') {
      e.preventDefault();
      $('#onboarding-form .ob-step[data-step="1"] [data-next]').click();
    }
  });

  $('#onboarding-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    state.name = (data.get('name') || '').trim();
    state.target = data.get('target');
    state.companion = data.get('companion') || 'bunny';
    state.reward = data.get('reward') || 'garden';
    state.onboarded = true;
    save();
    go('door');
  });

  // ---------- Door ----------
  function renderDoor() {
    session.reason = null;
    $('#btn-wait').disabled = true;
    $('#wait-hint').hidden = false;
    $('#door-title').textContent = state.name ? `You're at the door, ${state.name}` : "You're at the door";
    $('#door-sub').textContent = `What's pulling you toward ${target().label} right now?`;
    $('#reason-chips').innerHTML = reasons
      .map((r) => `<button class="chip" aria-pressed="false" data-reason="${r.id}">${r.label}</button>`)
      .join('');
    const p = progress();
    $('#hud-level').textContent = p.level;
    $('#hud-title').textContent = p.title;
    $('#hud-xp').textContent = `${p.into} / ${p.span} XP`;
    $('#hud-fill').style.width = `${Math.round((p.into / p.span) * 100)}%`;
    $('#hud-quest').innerHTML = `<span class="quest-label">${p.today >= QUEST_GOAL ? 'Quest done' : 'Daily quest'}</span><span class="quest-dots">${questDots(p.today)}</span>`;
    $('#hud-quest').setAttribute('aria-label', `Daily quest: ${Math.min(p.today, QUEST_GOAL)} of ${QUEST_GOAL} done`);
    // replay the hop-in
    $$('#screen-door .pal').forEach((b) => {
      b.classList.remove('hop-in');
      void b.offsetWidth;
      b.classList.add('hop-in');
    });
  }

  $('#reason-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    $$('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    session.reason = chip.dataset.reason;
    $('#wait-hint').hidden = true;
    $('#btn-wait').disabled = false;
  });

  $('#btn-wait').addEventListener('click', () => {
    session.startedAt = Date.now();
    startBreath();
  });

  // ---------- Breathe ----------
  function startBreath() {
    go('breathe');
    const label = $('#breath-label');
    const steps = ['Breathe in…', 'Hold…', 'Breathe out…'];
    const durations = [4000, 2000, 4000];
    let i = 0;
    let cycles = 0;
    let timer;
    const tick = () => {
      label.textContent = steps[i];
      $('.breath-circle').dataset.phase = ['in', 'hold', 'out'][i];
      timer = setTimeout(() => {
        i = (i + 1) % steps.length;
        if (i === 0) cycles++;
        if (cycles >= 2) return startMoment();
        tick();
      }, reduceMotion ? 1500 : durations[i]);
    };
    tick();
    session.cleanup = () => clearTimeout(timer);
  }

  $('#btn-skip-breath').addEventListener('click', () => startMoment());

  // ---------- Moment: fact + activity ----------
  function startMoment() {
    go('moment');
    const r = reasonById(session.reason) || reasons[0];
    $('#moment-reason').textContent = `Because: ${r.label.toLowerCase()}`;
    session.factIndex = Math.floor(Math.random() * r.facts.length);
    $('#fact-text').textContent = r.facts[session.factIndex];
    $('#btn-open-anyway').textContent = `Still want to ${target().verb}`;
    session.activityDone = false;
    renderActivity(r.activity);
  }

  $('#btn-another-fact').addEventListener('click', () => {
    const r = reasonById(session.reason) || reasons[0];
    session.factIndex = (session.factIndex + 1) % r.facts.length;
    $('#fact-text').textContent = r.facts[session.factIndex];
  });

  /** A small countdown used by several activities. */
  function countdown(seconds, onTick, onDone) {
    let left = seconds;
    onTick(left);
    const id = setInterval(() => {
      left -= 1;
      onTick(left);
      if (left <= 0) {
        clearInterval(id);
        onDone();
      }
    }, 1000);
    return () => clearInterval(id);
  }

  const activities = {
    reaction(el) {
      el.innerHTML = `
        <p class="eyebrow">Quick game · 10 seconds</p>
        <h2 class="activity-title">Tap the moment it lights up</h2>
        <button class="reaction-pad" data-state="idle" aria-live="polite">Tap to start</button>`;
      const pad = $('.reaction-pad', el);
      let t0 = 0;
      let wait;
      pad.addEventListener('click', () => {
        const s = pad.dataset.state;
        if (s === 'idle' || s === 'done') {
          pad.dataset.state = 'waiting';
          pad.textContent = 'Wait for it…';
          wait = setTimeout(() => {
            pad.dataset.state = 'go';
            pad.textContent = 'Tap!';
            t0 = performance.now();
          }, 1200 + Math.random() * 2500);
        } else if (s === 'waiting') {
          clearTimeout(wait);
          pad.dataset.state = 'done';
          pad.textContent = 'Too soon! Tap to try again';
        } else if (s === 'go') {
          const ms = Math.round(performance.now() - t0);
          pad.dataset.state = 'done';
          const best = state.bestReaction == null || ms < state.bestReaction;
          if (best) {
            state.bestReaction = ms;
            save();
          }
          pad.textContent = `${ms} ms${best ? ' · new best!' : ''} Tap to go again`;
          activityDone(el);
        }
      });
      return () => clearTimeout(wait);
    },

    reachOut(el) {
      el.innerHTML = `
        <p class="eyebrow">Tiny reach-out</p>
        <h2 class="activity-title">Who could you send two lines to right now?</h2>
        <label class="field">
          <span class="visually-hidden">Draft a message</span>
          <textarea rows="3" placeholder="“Hey, saw something that reminded me of you…”"></textarea>
        </label>
        <p class="fine-print">Nothing here is saved or sent. Copy it into a real chat if you like.</p>`;
      $('textarea', el).addEventListener('input', (e) => {
        if (e.target.value.trim().length >= 8) activityDone(el);
      });
    },

    nameIt(el) {
      el.innerHTML = `
        <p class="eyebrow">10 seconds</p>
        <h2 class="activity-title">Say the task out loud. Then say its very first step.</h2>
        <button class="btn btn--soft timer-btn">Start 10 seconds</button>`;
      const btn = $('.timer-btn', el);
      let stop = () => {};
      btn.addEventListener('click', () => {
        btn.disabled = true;
        stop = countdown(10, (s) => (btn.textContent = `${s}…`), () => {
          btn.textContent = 'Named it. That’s the hardest part.';
          activityDone(el);
        });
      });
      return () => stop();
    },

    didWell(el) {
      el.innerHTML = `
        <p class="eyebrow">Your own highlight reel</p>
        <h2 class="activity-title">Write one thing you did well today</h2>
        <form class="inline-form">
          <label class="visually-hidden" for="did-well">One thing you did well</label>
          <input id="did-well" type="text" maxlength="120" placeholder="Even something small counts" />
          <button class="btn btn--soft" type="submit">Keep it</button>
        </form>
        <p class="reflect" aria-live="polite"></p>`;
      $('form', el).addEventListener('submit', (e) => {
        e.preventDefault();
        const v = $('input', el).value.trim();
        if (!v) return;
        $('.reflect', el).innerHTML = `“${escapeHTML(v)}”. That’s yours, and nobody had to like it for it to count.`;
        activityDone(el);
      });
    },

    stretch(el) {
      el.innerHTML = `
        <p class="eyebrow">10-second reset</p>
        <h2 class="activity-title">Stand up, roll your shoulders back, reach both arms up</h2>
        <button class="btn btn--soft timer-btn">Start stretch</button>`;
      const btn = $('.timer-btn', el);
      let stop = () => {};
      btn.addEventListener('click', () => {
        btn.disabled = true;
        stop = countdown(10, (s) => (btn.textContent = `Hold… ${s}`), () => {
          btn.textContent = 'Done. Notice how your neck feels.';
          activityDone(el);
        });
      });
      return () => stop();
    },
  };

  /** Finishing the activity earns a small XP bonus (once per visit). */
  function activityDone(el) {
    if (session.activityDone) return;
    session.activityDone = true;
    el.insertAdjacentHTML('beforeend', `<p class="bonus-chip" role="status">+${XP.activity} XP activity bonus</p>`);
  }

  function renderActivity(kind) {
    const el = $('#activity');
    const cleanup = activities[kind](el);
    session.cleanup = cleanup || null;
  }

  // ---------- Outcome ----------
  function record(outcome) {
    const entry = {
      t: Date.now(),
      reason: session.reason,
      outcome,
      pausedMs: Date.now() - (session.startedAt || Date.now()),
    };
    if (session.activityDone) entry.bonus = XP.activity;
    if (outcome === 'instead') {
      const set = state.reward in rewards ? state.reward : 'garden';
      const kinds = rewardKinds(set);
      const already = earned().filter((r) => r.set === set).length;
      entry.reward = { set, kind: kinds[already % kinds.length] };
    }
    state.log.push(entry);
    save();
    return entry;
  }

  /** XP gains, the level bar, level-ups and new badges, shown on the outcome screen. */
  function celebrate(before, entry) {
    const after = progress();
    const gains = [];
    if (entry.outcome === 'instead') gains.push([XP.instead, 'Chose something else']);
    else gains.push([XP.opened, 'Paused first']);
    if (entry.bonus) gains.push([entry.bonus, 'Did the activity']);
    if (after.questDays > before.questDays) gains.push([XP.quest, 'Daily quest complete!']);
    $('#xp-gains').innerHTML = gains
      .map(([n, label], i) => `<li style="--i:${i}"><span class="xp-plus">+${n} XP</span>${label}</li>`)
      .join('');

    const levelled = after.level > before.level;
    $('#xp-level').textContent = after.level;
    const fill = $('#xp-fill');
    fill.style.transition = 'none';
    fill.style.width = `${levelled ? 0 : Math.round((before.into / before.span) * 100)}%`;
    void fill.offsetWidth;
    fill.style.transition = '';
    requestAnimationFrame(() => (fill.style.width = `${Math.round((after.into / after.span) * 100)}%`));
    const left = after.span - after.into;
    const quest = after.today < QUEST_GOAL ? ` · Quest: ${after.today}/${QUEST_GOAL} today` : ' · Today’s quest is done';
    $('#xp-next').textContent = `${left} XP to level ${after.level + 1}${quest}`;

    const lu = $('#levelup');
    lu.hidden = !levelled;
    if (levelled) {
      const newOutfit = Object.entries(ACCESSORIES).find(([, a]) => a.level > before.level && a.level <= after.level);
      lu.innerHTML = `<span class="levelup-kicker">Level up!</span><span class="levelup-title">Level ${after.level} · ${after.title}</span>${
        newOutfit ? `<span class="levelup-unlock">New outfit unlocked: ${newOutfit[1].name}. Try it in Settings.</span>` : ''
      }`;
    }

    const prev = new Set(earnedBadges(before));
    const fresh = badges.filter((b) => earnedBadges(after).includes(b.id) && !prev.has(b.id));
    $('#new-badges').innerHTML = fresh
      .map((b) => `<div class="badge-pop"><span class="medal">${badgeIcon(b.id)}</span><span><strong>Badge unlocked</strong><br />${b.name}</span></div>`)
      .join('');

    if (levelled || fresh.length || entry.outcome === 'instead') confetti(levelled ? 60 : 26);
  }

  function confetti(count) {
    const box = $('#confetti');
    box.innerHTML = '';
    if (reduceMotion) return;
    const colors = ['#0099FF', '#4DB8FF', '#FFFFFF', '#8B7BFF', '#FFD54A'];
    for (let i = 0; i < count; i++) {
      const c = document.createElement('i');
      c.style.left = `${Math.random() * 100}%`;
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = `${Math.random() * 0.5}s`;
      c.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
      c.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
      c.style.setProperty('--spin', `${Math.random() * 720 - 360}deg`);
      box.appendChild(c);
    }
    clearTimeout(confetti._t);
    confetti._t = setTimeout(() => (box.innerHTML = ''), 3500);
  }

  $('#btn-instead').addEventListener('click', () => {
    const before = progress();
    const entry = record('instead');
    go('outcome');
    const { set, kind } = entry.reward;
    const r = rewards[set];
    $('#outcome-art').innerHTML = `
      <div class="reward-stage reward-stage--${set}">
        <div class="grow">${reward(set, kind, { label: `A new ${kind}` })}</div>
      </div>
      <div class="cheer cheer--left">${companion(state.companion, 'a', outfit())}</div>
      <div class="cheer cheer--right">${companion(state.companion, 'b', outfit())}</div>`;
    $('#outcome-title').textContent = withPals(r.line(kind));
    const count = earned().filter((x) => x.set === set).length;
    $('#outcome-body').textContent = withPals(
      count === 1 ? r.first : `That's ${count} ${r.noun} in ${r.collection.replace(/^Your /, 'your ').replace(/^The /, 'the ')}.`
    );
    $('#outcome-secondary').textContent = 'See my progress';
    const primary = $('#outcome-primary');
    primary.textContent = 'Back to the door';
    primary.href = '#';
    primary.removeAttribute('target');
    primary.onclick = (e) => {
      e.preventDefault();
      go('door');
    };
    celebrate(before, entry);
  });

  $('#btn-open-anyway').addEventListener('click', () => {
    const before = progress();
    const entry = record('opened');
    go('outcome');
    const secs = Math.max(1, Math.round(entry.pausedMs / 1000));
    $('#outcome-art').innerHTML = `<div class="hero-well hero-well--round"><div class="pals pals--small"><div class="pal pal--left">${companion(state.companion, 'a', outfit())}</div><div class="pal pal--right">${companion(state.companion, 'b', outfit())}</div></div></div>`;
    $('#outcome-secondary').textContent = 'See my progress';
    $('#outcome-title').textContent = 'That’s okay';
    $('#outcome-body').textContent = `You paused for ${secs} second${secs === 1 ? '' : 's'} and decided on purpose. That still counts. Go enjoy it.`;
    const primary = $('#outcome-primary');
    const t = target();
    if (t.openUrl) {
      primary.textContent = `Open ${t.label}`;
      primary.href = t.openUrl;
      primary.target = '_blank';
      primary.rel = 'noopener';
      primary.onclick = null;
    } else {
      primary.textContent = 'Back to the door';
      primary.href = '#';
      primary.onclick = (e) => {
        e.preventDefault();
        go('door');
      };
    }
    celebrate(before, entry);
  });

  // ---------- Progress ----------
  function streakDays() {
    const days = new Set(state.log.filter((l) => l.outcome === 'instead').map((l) => dayKey(l.t)));
    let streak = 0;
    const d = new Date();
    if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1); // today not counted yet is fine
    while (days.has(d.toDateString())) {
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function topReason() {
    const counts = {};
    state.log.forEach((l) => (counts[l.reason] = (counts[l.reason] || 0) + 1));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    return top ? reasonById(top[0])?.label : '—';
  }

  function renderGarden() {
    const all = earned();
    const current = rewardSet();
    const p = progress();
    const nextOutfit = Object.values(ACCESSORIES).find((a) => a.level > p.level);
    $('#level-card').innerHTML = `
      <div class="level-card-top">
        <div class="level-pals">${companion(state.companion, 'a', outfit())}</div>
        <div>
          <p class="eyebrow eyebrow--accent">Level ${p.level}</p>
          <p class="level-title">${p.title}</p>
          <p class="fine-print">${p.xp} XP total</p>
        </div>
      </div>
      <span class="xp-bar xp-bar--lg"><span class="xp-fill" style="width:${Math.round((p.into / p.span) * 100)}%"></span></span>
      <p class="fine-print">${p.span - p.into} XP to level ${p.level + 1}${nextOutfit ? ` · ${nextOutfit.name} unlocks at level ${nextOutfit.level}` : ''}</p>
      <div class="quest-row"><span>Today’s quest: choose something else ${QUEST_GOAL} times</span><span class="quest-dots">${questDots(p.today)}</span></div>`;

    $('#garden-stats').innerHTML = `
      <div class="stat"><span class="stat-num">${all.length}</span><span class="stat-label">collected</span></div>
      <div class="stat"><span class="stat-num">${state.log.length}</span><span class="stat-label">pauses</span></div>
      <div class="stat"><span class="stat-num">${streakDays()}</span><span class="stat-label">day streak</span></div>
      <div class="stat stat--wide"><span class="stat-label">Most common pull</span><span class="stat-word">${topReason() || '—'}</span></div>`;

    const got = new Set(earnedBadges(p));
    $('#badge-count').textContent = `${got.size} of ${badges.length}`;
    $('#badges').innerHTML = badges
      .map(
        (b) => `
        <div class="badge${got.has(b.id) ? ' is-earned' : ''}" title="${b.how}">
          <span class="medal" aria-hidden="true">${got.has(b.id) ? badgeIcon(b.id) : '<svg><use href="#i-lock"/></svg>'}</span>
          <span class="badge-name">${b.name}</span>
          <span class="badge-how">${got.has(b.id) ? 'Earned' : b.how}</span>
        </div>`
      )
      .join('');

    // One themed bed per reward you've earned, with your current choice first.
    const dates = state.log.filter(rewardOf).map((l) => new Date(l.t).toLocaleDateString());
    const order = [state.reward, ...Object.keys(rewards).filter((k) => k !== state.reward)];
    $('#collections').innerHTML = order
      .map((set) => {
        if (!rewards[set]) return '';
        const items = all.map((r, i) => ({ ...r, date: dates[i] })).filter((r) => r.set === set);
        if (!items.length) return '';
        return `
          <section class="bed-wrap">
            <h3 class="bed-title">${rewards[set].name} <span>${items.length}</span></h3>
            <div class="bed bed--${set}" aria-label="${rewards[set].name}">
              ${items.map((r) => `<div class="plot" title="${r.date}">${reward(set, r.kind)}</div>`).join('')}
            </div>
          </section>`;
      })
      .join('');
    const empty = !all.some((r) => r.set === state.reward);
    $('#garden-empty').textContent = withPals(current.empty);
    $('#garden-empty').hidden = !empty;
  }

  // ---------- Settings + reminders ----------
  const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function renderSettings() {
    const f = $('#settings-form');
    f.name.value = state.name;
    $$('input[name="target"]', f).forEach((r) => (r.checked = r.value === state.target));
    f.remindersOn.checked = state.reminders.on;
    renderCompanionPicker($('[data-companion-picker]', f), state.companion);
    renderOutfitPicker($('[data-outfit-picker]', f), state.companion, outfit());
    renderRewardPicker($('[data-reward-picker]', f), state.reward);
    renderReminderList();
  }

  function renderReminderList() {
    $('#reminder-list').innerHTML = state.reminders.items
      .map(
        (r, i) => `
        <div class="reminder" data-i="${i}">
          <input type="time" value="${r.time}" aria-label="Reminder time" />
          <div class="days">
            ${DAY_LABELS.map(
              (d, di) => `<button type="button" class="day" aria-pressed="${r.days.includes(di)}" data-day="${di}" aria-label="${DAY_NAMES[di]}">${d}</button>`
            ).join('')}
          </div>
          <button type="button" class="icon-btn icon-btn--small" data-remove aria-label="Remove reminder"><svg><use href="#i-close"/></svg></button>
        </div>`
      )
      .join('');
  }

  $('#reminder-list').addEventListener('click', (e) => {
    const row = e.target.closest('.reminder');
    if (!row) return;
    const item = state.reminders.items[row.dataset.i];
    if (e.target.matches('.day')) {
      const d = Number(e.target.dataset.day);
      item.days = item.days.includes(d) ? item.days.filter((x) => x !== d) : [...item.days, d].sort();
      e.target.setAttribute('aria-pressed', String(item.days.includes(d)));
      settingsChanged();
    } else if (e.target.closest('[data-remove]')) {
      state.reminders.items.splice(Number(row.dataset.i), 1);
      renderReminderList();
      settingsChanged();
    }
  });

  $('#reminder-list').addEventListener('change', (e) => {
    const row = e.target.closest('.reminder');
    if (row && e.target.type === 'time') state.reminders.items[row.dataset.i].time = e.target.value;
    settingsChanged();
  });

  $('#btn-add-reminder').addEventListener('click', () => {
    state.reminders.items.push({ time: '20:00', days: [0, 1, 2, 3, 4, 5, 6] });
    renderReminderList();
    settingsChanged();
  });

  // Settings apply and save as you change them: no Save button to forget.
  let saveTimer;
  function settingsChanged(delay = 0) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(applySettings, delay);
  }
  $('#settings-form').addEventListener('submit', (e) => e.preventDefault());
  $('#settings-form').addEventListener('change', (e) => {
    settingsChanged();
  });
  $('#settings-form input[name="name"]').addEventListener('input', () => settingsChanged(600));

  async function applySettings() {
    const f = $('#settings-form');
    state.name = f.name.value.trim() || state.name;
    state.target = $('input[name="target"]:checked', f).value;
    state.reward = $('input[name="reward"]:checked', f)?.value || state.reward;
    state.companion = $('input[name="companion"]:checked', f)?.value || state.companion;
    state.accessory = $('input[name="accessory"]:checked', f)?.value || state.accessory;
    renderPals();
    const turnedOn = f.remindersOn.checked && !state.reminders.on;
    state.reminders.on = f.remindersOn.checked;
    if (turnedOn && 'Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        /* older Safari uses a callback API; ignore */
      }
    }
    save();
    scheduleNextReminder();
    toast('Saved');
  }

  // Two-tap reset: no browser dialogs (they're blocked in many embeds and feel harsh anyway).
  let resetArmed = null;
  $('#btn-reset').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!resetArmed) {
      btn.textContent = 'Tap again to erase everything';
      resetArmed = setTimeout(() => {
        btn.textContent = 'Reset everything';
        resetArmed = null;
      }, 4000);
      return;
    }
    clearTimeout(resetArmed);
    resetArmed = null;
    btn.textContent = 'Reset everything';
    state = defaultState();
    save();
    go('onboarding');
  });

  /**
   * Best-effort reminders. A web page can't wake itself up on iOS, so this only
   * fires while Threshold is open (or kept alive in the background briefly).
   */
  let reminderTimer;
  function scheduleNextReminder() {
    clearTimeout(reminderTimer);
    if (!state.reminders.on || !('Notification' in window) || Notification.permission !== 'granted') return;
    const now = new Date();
    let next = null;
    for (let add = 0; add < 8 && !next; add++) {
      const day = new Date(now);
      day.setDate(now.getDate() + add);
      const candidates = state.reminders.items
        .filter((r) => r.days.includes(day.getDay()))
        .map((r) => {
          const [h, m] = r.time.split(':').map(Number);
          const d = new Date(day);
          d.setHours(h, m, 0, 0);
          return d;
        })
        .filter((d) => d > now)
        .sort((a, b) => a - b);
      next = candidates[0] || null;
    }
    if (!next) return;
    const delay = next - now;
    if (delay > 2 ** 31 - 1) return;
    reminderTimer = setTimeout(async () => {
      const name = state.name ? `, ${state.name}` : '';
      const opts = { body: 'Quick check-in before you scroll?', icon: 'assets/icons/icon-192.png', tag: 'threshold-reminder' };
      try {
        const reg = await navigator.serviceWorker?.getRegistration();
        if (reg) reg.showNotification(`Hey${name} ${pals().emoji}`, opts);
        else new Notification(`Hey${name} ${pals().emoji}`, opts);
      } catch {
        /* notifications blocked */
      }
      scheduleNextReminder();
    }, delay);
  }

  // ---------- Boot ----------
  if (!rewards[state.reward]) state.reward = 'garden';
  if (!COMPANIONS[state.companion]) state.companion = 'bunny';
  renderPals();
  go(state.onboarded ? 'door' : 'onboarding');
  scheduleNextReminder();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
