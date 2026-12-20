import './style.css';
import { I18N, type CanvasCategory, type Lang } from './i18n';

type SoundType = 'water' | 'doorbell' | 'breeze';
type ReactionKey = 'sparkle' | 'sound' | 'warm' | 'stroke';
type LayerMode = 'a' | 'highlight' | 'replay' | 'complete';

interface AppState {
  lang: Lang;
  activeStep: number;
  sortMode: 'smart' | 'time';
  viewerMode: 'b' | 'c';
  layerMode: LayerMode;
  selectedReaction: ReactionKey | null;
  optChoices: { a: 'yes' | 'no'; b: 'yes' | 'no' };
  canvasFilter: 'all' | CanvasCategory;
  replayTimers: number[];
  audioCtx: AudioContext | null;
}

const state: AppState = {
  lang: 'en',
  activeStep: 1,
  sortMode: 'smart',
  viewerMode: 'b',
  layerMode: 'highlight',
  selectedReaction: null,
  optChoices: { a: 'yes', b: 'yes' },
  canvasFilter: 'all',
  replayTimers: [],
  audioCtx: null,
};

function getByPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return null;
  }, obj);
}

function t(path: string): string {
  const val = getByPath(I18N[state.lang], path);
  if (typeof val === 'string') return val;
  const fallback = getByPath(I18N.en, path);
  return typeof fallback === 'string' ? fallback : '';
}

function clearReplayTimers(): void {
  state.replayTimers.forEach((id) => window.clearTimeout(id));
  state.replayTimers = [];
}

/* --------------------------------------------------------------------------
   Gentle Web Audio Preset Synthesizer
   -------------------------------------------------------------------------- */
function ensureAudioCtx(): AudioContext | null {
  if (!state.audioCtx) {
    const webkitWindow = window as unknown as { webkitAudioContext?: typeof AudioContext };
    const AudioContextCtor = window.AudioContext || webkitWindow.webkitAudioContext;
    if (!AudioContextCtor) return null;
    state.audioCtx = new AudioContextCtor();
  }
  if (state.audioCtx.state === 'suspended') {
    state.audioCtx.resume().catch(() => {});
  }
  return state.audioCtx;
}

function markPlaying(el: Element | null, durationMs: number): void {
  if (!el) return;
  el.classList.add('is-playing');
  window.setTimeout(() => {
    el.classList.remove('is-playing');
  }, durationMs);
}

function playWaterSound(ctx: AudioContext): void {
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 1.15);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.04 * white) / 1.04;
    lastOut = data[i];
    data[i] *= 2.4;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(2.6, now);
  filter.frequency.setValueAtTime(420, now);
  filter.frequency.exponentialRampToValueAtTime(860, now + 0.45);
  filter.frequency.exponentialRampToValueAtTime(520, now + 1.1);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.linearRampToValueAtTime(0.11, now + 0.2);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 1.15);

  const droplets = [
    { time: 0.14, startFreq: 660, endFreq: 980 },
    { time: 0.46, startFreq: 784, endFreq: 1175 },
    { time: 0.78, startFreq: 587, endFreq: 880 },
  ];

  droplets.forEach((drop) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(drop.startFreq, now + drop.time);
    osc.frequency.exponentialRampToValueAtTime(drop.endFreq, now + drop.time + 0.12);

    gain.gain.setValueAtTime(0.001, now + drop.time);
    gain.gain.linearRampToValueAtTime(0.085, now + drop.time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + drop.time + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + drop.time);
    osc.stop(now + drop.time + 0.24);
  });
}

function playDoorbellSound(ctx: AudioContext): void {
  const now = ctx.currentTime;
  const strikes = [
    { time: 0.02, fundamental: 659.25, duration: 0.85 },
    { time: 0.34, fundamental: 830.61, duration: 1.05 },
  ];

  strikes.forEach((strike) => {
    const start = now + strike.time;
    [1, 2.0, 2.756].forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(strike.fundamental * ratio, start);

      const peak = idx === 0 ? 0.12 : idx === 1 ? 0.045 : 0.02;
      gain.gain.setValueAtTime(0.0008, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + strike.duration / (idx + 1));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + strike.duration + 0.05);
    });
  });
}

function playBreezeSound(ctx: AudioContext): void {
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 1.2);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.4;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(320, now);
  filter.frequency.linearRampToValueAtTime(760, now + 0.55);
  filter.frequency.linearRampToValueAtTime(280, now + 1.15);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.06, now + 0.45);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.18);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 1.2);

  [1046.5, 1174.66, 1567.98].forEach((freq, idx) => {
    const start = now + 0.12 + idx * 0.16;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    g.gain.setValueAtTime(0.001, start);
    g.gain.linearRampToValueAtTime(0.05, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, start + 0.65);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.7);
  });
}

function playPresetSound(soundType: SoundType, triggerEl: Element | null): void {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  if (soundType === 'water') {
    playWaterSound(ctx);
    markPlaying(triggerEl, 1150);
  } else if (soundType === 'doorbell') {
    playDoorbellSound(ctx);
    markPlaying(triggerEl, 1300);
  } else if (soundType === 'breeze') {
    playBreezeSound(ctx);
    markPlaying(triggerEl, 1200);
  }
}

/* --------------------------------------------------------------------------
   Step 2: Lobby Cards
   -------------------------------------------------------------------------- */
function renderLobbyCards(): void {
  const container = document.getElementById('lobby-cards-container');
  if (!container) return;

  const bridgeItem = {
    id: 'bridge',
    img: './assets/bridge-layer-a.jpg',
    alt: 'Little Stone Bridge sketch waiting for continuation',
    sound: 'water' as SoundType,
    soundLabel: t('audio.waterShort'),
    soundChipClass: 'sound-chip--river',
    title: t('walkthrough.lobbyBridgeTitle'),
    prompt: t('walkthrough.lobbyBridgePrompt'),
    reason:
      state.sortMode === 'smart'
        ? t('walkthrough.lobbyBridgeSmartReason')
        : t('walkthrough.lobbyBridgeTimeReason'),
    statusText:
      state.viewerMode === 'b'
        ? t('walkthrough.lobbyBridgeStatusB')
        : t('walkthrough.lobbyBridgeStatusC'),
    statusClass: state.viewerMode === 'b' ? 'status-chip--active' : 'status-chip--reserved',
    isLockedForC: state.viewerMode === 'c',
    isRecommended: state.sortMode === 'smart' && state.viewerMode === 'b',
  };

  const parkItem = {
    id: 'park',
    img: './assets/park-plane.jpg',
    alt: 'Paper Airplane in a sycamore park waiting for continuation',
    sound: 'breeze' as SoundType,
    soundLabel: t('audio.breezeShort'),
    soundChipClass: 'sound-chip--sage',
    title: t('walkthrough.lobbyParkTitle'),
    prompt: t('walkthrough.lobbyParkPrompt'),
    reason:
      state.sortMode === 'smart'
        ? t('walkthrough.lobbyParkSmartReason')
        : t('walkthrough.lobbyParkTimeReason'),
    statusText: t('walkthrough.lobbyParkStatusOpen'),
    statusClass: state.viewerMode === 'c' ? 'status-chip--match' : 'status-chip--open',
    isLockedForC: false,
    isRecommended: false,
  };

  const ordered = state.sortMode === 'smart' ? [bridgeItem, parkItem] : [parkItem, bridgeItem];

  container.innerHTML = ordered
    .map((item, idx) => {
      const classes = ['lobby-card'];
      if (item.isRecommended) classes.push('is-recommended');
      if (item.isLockedForC) classes.push('is-locked-for-c');

      return `
        <article class="${classes.join(' ')}" data-card-id="${item.id}">
          <div class="lobby-thumb-wrap">
            <img src="${item.img}" alt="${item.alt}" width="1152" height="864" />
            <span class="lobby-rank">#${idx + 1}</span>
          </div>
          <div class="lobby-card-body">
            <div class="lobby-card-top">
              <h4 class="lobby-card-title">${item.title}</h4>
              <span class="status-chip ${item.statusClass}">${item.statusText}</span>
            </div>
            <p class="lobby-card-prompt">${item.prompt}</p>
            <div class="lobby-card-meta">
              <span class="lobby-reason">${item.reason}</span>
              <button
                type="button"
                class="sound-chip ${item.soundChipClass}"
                data-sound="${item.sound}"
                id="lobby-sound-${item.id}"
              >
                <span class="sound-icon" aria-hidden="true">♪</span>
                <span>${item.soundLabel}</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const roleBadge = document.getElementById('step2-role-badge');
  if (roleBadge) {
    roleBadge.textContent =
      state.viewerMode === 'b' ? t('walkthrough.step2RoleB') : t('walkthrough.step2RoleC');
  }
}

/* --------------------------------------------------------------------------
   Step 3: Layered Inspector & Reactions
   -------------------------------------------------------------------------- */
function setLayerMode(mode: LayerMode, shouldPlayAudio: boolean): void {
  clearReplayTimers();
  const inspector = document.getElementById('layer-inspector');
  if (!inspector) return;

  const btnA = document.getElementById('layer-mode-a');
  const btnB = document.getElementById('layer-mode-b');
  const btnReplay = document.getElementById('layer-mode-replay');
  [btnA, btnB, btnReplay].forEach((b) => b?.classList.remove('is-active'));

  if (mode === 'a') {
    state.layerMode = 'a';
    inspector.dataset.mode = 'a';
    btnA?.classList.add('is-active');
    if (shouldPlayAudio) playPresetSound('water', btnA);
  } else if (mode === 'highlight' || mode === 'complete') {
    state.layerMode = 'highlight';
    inspector.dataset.mode = 'highlight';
    btnB?.classList.add('is-active');
    if (shouldPlayAudio) playPresetSound('doorbell', btnB);
  } else if (mode === 'replay') {
    state.layerMode = 'replay';
    btnReplay?.classList.add('is-active');

    inspector.dataset.mode = 'replay-a';
    if (shouldPlayAudio) playPresetSound('water', btnReplay);

    const t1 = window.setTimeout(() => {
      inspector.dataset.mode = 'replay-b';
      if (shouldPlayAudio) playPresetSound('doorbell', btnReplay);
    }, 1350);

    const t2 = window.setTimeout(() => {
      inspector.dataset.mode = 'complete';
      state.layerMode = 'complete';
    }, 2800);

    state.replayTimers.push(t1, t2);
  }
}

function updateReactionUI(): void {
  const feedback = document.getElementById('reaction-feedback');
  document.querySelectorAll<HTMLButtonElement>('.reaction-btn').forEach((btn) => {
    const active = btn.dataset.reaction === state.selectedReaction;
    btn.classList.toggle('is-selected', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  if (feedback) {
    feedback.textContent = state.selectedReaction
      ? I18N[state.lang].walkthrough.reactReply[state.selectedReaction]
      : t('walkthrough.reactIdle');
  }
}

/* --------------------------------------------------------------------------
   Step 4: Mutual Opt-In
   -------------------------------------------------------------------------- */
function updateOptInUI(): void {
  const bothYes = state.optChoices.a === 'yes' && state.optChoices.b === 'yes';
  const resultEl = document.getElementById('optin-result');
  const tagEl = document.getElementById('optin-status-tag');
  const titleEl = document.getElementById('optin-result-title');
  const descEl = document.getElementById('optin-result-desc');

  document.querySelectorAll<HTMLButtonElement>('.opt-btn').forEach((btn) => {
    const child = btn.dataset.child as 'a' | 'b' | undefined;
    const choice = btn.dataset.choice as 'yes' | 'no' | undefined;
    if (!child || !choice) return;
    const isSelected = state.optChoices[child] === choice;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
  });

  if (resultEl && tagEl && titleEl && descEl) {
    resultEl.classList.toggle('is-unlocked', bothYes);
    resultEl.classList.toggle('is-closed', !bothYes);
    tagEl.textContent = bothYes ? t('walkthrough.optUnlockedTag') : t('walkthrough.optClosedTag');
    titleEl.textContent = bothYes
      ? t('walkthrough.optUnlockedTitle')
      : t('walkthrough.optClosedTitle');
    descEl.textContent = bothYes
      ? t('walkthrough.optUnlockedDesc')
      : t('walkthrough.optClosedDesc');
  }
}

/* --------------------------------------------------------------------------
   Section 6: Lean Canvas
   -------------------------------------------------------------------------- */
function renderLeanCanvas(): void {
  const grid = document.getElementById('canvas-grid');
  if (!grid) return;

  const items = I18N[state.lang].canvas.items;
  grid.innerHTML = items
    .map((item) => {
      const hidden = state.canvasFilter !== 'all' && item.cat !== state.canvasFilter ? ' hidden' : '';
      return `
        <article class="canvas-item" data-cat="${item.cat}"${hidden}>
          <div class="canvas-item-head">
            <span class="canvas-q">${item.q}</span>
            <span class="canvas-cat">${item.catLabel}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `;
    })
    .join('');
}

function setCanvasFilter(filter: 'all' | CanvasCategory): void {
  state.canvasFilter = filter;
  document.querySelectorAll<HTMLButtonElement>('.filter-btn').forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  document.querySelectorAll<HTMLElement>('.canvas-item').forEach((card) => {
    const show = filter === 'all' || card.dataset.cat === filter;
    card.hidden = !show;
  });
}

/* --------------------------------------------------------------------------
   Stepper Navigation
   -------------------------------------------------------------------------- */
function goToStep(stepNum: number): void {
  if (!stepNum || stepNum < 1 || stepNum > 4) return;
  clearReplayTimers();
  state.activeStep = stepNum;

  document.querySelectorAll<HTMLButtonElement>('.step-tab').forEach((tab) => {
    const active = Number(tab.dataset.step) === stepNum;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  document.querySelectorAll<HTMLElement>('.relay-panel').forEach((panel) => {
    const active = Number(panel.dataset.panel) === stepNum;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });

  if (stepNum === 2) renderLobbyCards();
  if (stepNum === 3) setLayerMode(state.layerMode === 'replay' ? 'highlight' : state.layerMode, false);
  if (stepNum === 4) updateOptInUI();
}

/* --------------------------------------------------------------------------
   Bilingual Apply Engine (Defaults to EN for Conrad Challenge submission)
   -------------------------------------------------------------------------- */
function applyLanguage(lang: Lang): void {
  state.lang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.title = t('meta.title');

  try {
    window.localStorage.setItem('nextturn-lang', lang);
  } catch {
    // Ignore storage errors
  }

  document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    const value = t(key);
    if (value) el.textContent = value;
  });

  renderLobbyCards();
  updateReactionUI();
  updateOptInUI();
  renderLeanCanvas();
}

function detectInitialLanguage(): Lang {
  const params = new URLSearchParams(window.location.search);
  const qLang = params.get('lang');
  if (qLang === 'en' || qLang === 'zh') return qLang;

  try {
    const saved = window.localStorage.getItem('nextturn-lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // ignore
  }
  return 'en';
}

/* --------------------------------------------------------------------------
   Events & Observers
   -------------------------------------------------------------------------- */
function bindEvents(): void {
  document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === 'en' || lang === 'zh') applyLanguage(lang);
    });
  });

  document.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    const soundBtn = target?.closest<HTMLElement>('[data-sound]');
    const sound = soundBtn?.dataset.sound as SoundType | undefined;
    if (soundBtn && sound) {
      playPresetSound(sound, soundBtn);
    }
  });

  const stepTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.step-tab'));
  stepTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => goToStep(Number(tab.dataset.step)));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = stepTabs[(idx + 1) % stepTabs.length];
        next.focus();
        goToStep(Number(next.dataset.step));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = stepTabs[(idx - 1 + stepTabs.length) % stepTabs.length];
        prev.focus();
        goToStep(Number(prev.dataset.step));
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-goto-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToStep(Number(btn.dataset.gotoStep));
      const stage = document.getElementById('how-it-works');
      if (stage && window.innerWidth < 900) {
        stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sort = btn.dataset.sort;
      if (sort !== 'smart' && sort !== 'time') return;
      state.sortMode = sort;
      document.querySelectorAll<HTMLButtonElement>('[data-sort]').forEach((b) => {
        const active = b.dataset.sort === state.sortMode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderLobbyCards();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-viewer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const viewer = btn.dataset.viewer;
      if (viewer !== 'b' && viewer !== 'c') return;
      state.viewerMode = viewer;
      document.querySelectorAll<HTMLButtonElement>('[data-viewer]').forEach((b) => {
        const active = b.dataset.viewer === state.viewerMode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderLobbyCards();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-layer-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.layerMode as LayerMode | undefined;
      if (mode) setLayerMode(mode, true);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.reaction-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.reaction as ReactionKey | undefined;
      if (!key) return;
      state.selectedReaction = key;
      updateReactionUI();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const child = btn.dataset.child as 'a' | 'b' | undefined;
      const choice = btn.dataset.choice as 'yes' | 'no' | undefined;
      if (!child || !choice) return;
      state.optChoices[child] = choice;
      updateOptInUI();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter as 'all' | CanvasCategory | undefined;
      if (filter) setCanvasFilter(filter);
    });
  });

  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      drawer.hidden = isOpen;
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
        menuBtn.focus();
      }
    });
  }
}

function setupObservers(): void {
  const reveals = document.querySelectorAll<HTMLElement>('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  const sections = document.querySelectorAll<HTMLElement>('section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spyObs.observe(sec));
  }
}

function init(): void {
  applyLanguage(detectInitialLanguage());
  bindEvents();
  setupObservers();
  goToStep(1);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
