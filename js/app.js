// =========================================================================
// MOTEUR APPLICATIF — ÉTAT, PERSISTANCE, UTILITAIRES, VOCAB & QUIZLET
// =========================================================================

const STORAGE_KEY = 'major_cpge_english_v1';

function loadProgress() {
  const fallback = {
    mastered: {},
    favorites: {},
    quizBestMatch: {},
    quizStats: { answered: 0, correct: 0 },
    themeScores: {},
    themeDrafts: {},
    readingScores: {},
    summaryScores: {},
    summaryDrafts: {},
    writingDone: {},
    introDrafts: {}
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Object.assign(fallback, parsed);
  } catch (e) {
    return fallback;
  }
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    // Sandboxed storage fallback — silent in-memory mode
  }
  updateHeaderProgress();
}

// UI transient state
const ui = {
  activeTab: 'vocab',
  // Vocab filters
  vocabCat: 'all',
  vocabStatus: 'all',
  vocabQuery: '',
  vocabFiltersOpen: false,
  // Quizlet state
  quizMode: 'flashcards', // flashcards | learn | write | match
  quizCat: 'all',
  quizDir: 'fr2en', // fr2en | en2fr
  fcDeck: [],
  fcIndex: 0,
  fcFlipped: false,
  fcShowHint: false,
  fcMissed: [],
  fcKnownCount: 0,
  fcFinished: false,
  // Learn QCM
  learnDeck: [],
  learnIndex: 0,
  learnOptions: [],
  learnSelected: null,
  learnCorrectCount: 0,
  learnStreak: 0,
  learnMissed: [],
  learnFinished: false,
  // Write mode
  writeDeck: [],
  writeIndex: 0,
  writeHintLevel: 0,
  writeResult: null,
  writeCorrectCount: 0,
  writeFinished: false,
  // Match game
  matchTiles: [],
  matchSelected: null,
  matchMatchedIds: {},
  matchWrongPair: null,
  matchStartTs: null,
  matchPenaltyMs: 0,
  matchElapsedMs: 0,
  matchTimerId: null,
  matchFinished: false,
  // Translation state
  themeId: TRANSLATION_EXERCISES[0].id,
  themeMode: 'guided', // guided | exam
  themeFilterTopic: 'all',
  themeFilterConcours: 'all',
  themePickerOpen: true,
  themeSentIdx: 0,
  themeShowHints: false,
  themeAnalysis: {}, // keyed by sentId or exerciseId
  themeTimerSec: 0,
  themeTimerRunning: false,
  themeTimerInterval: null,
  // Reading state
  readingId: READING_TEXTS[0].id,
  readingFilterTopic: 'all',
  readingFilterConcours: 'all',
  readingPickerOpen: true,
  readingAnswers: {},
  readingChecked: {},
  readingHighlightPara: null,
  readingOpenDrafts: {},
  readingOpenChecked: {},
  readingOpenCriteria: {},
  readingGlossaryOpen: false,
  // Summary state (32 précis exercises)
  summaryId: SUMMARY_EXERCISES[0].id,
  summaryFilterTopic: 'all',
  summaryFilterConcours: 'all',
  summaryPickerOpen: true,
  summaryAnalysis: {},
  // Writing state
  writingSub: 'hooks', // hooks | intro | style | toolbox
  hookIdx: 0,
  hookPicked: {},
  hookDrafts: {},
  hookAnalysis: {},
  puzzleIdx: 0,
  puzzleSelection: {},
  puzzleChecked: {},
  introPromptIdx: 0,
  introShowModel: false,
  introAnalysis: null,
  stylePicked: {},
  peelPicked: {},
  phraseFilter: 'all'
};

// --- UTILITIES ---
function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function countWords(text) {
  const clean = (text || '').trim();
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

function shuffleArr(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function normalizeAnswer(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘`]/g, "'")
    .replace(/[.,!?;:"()«»—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function evaluateTypedAnswer(userInput, targetRaw) {
  const cleanUser = normalizeAnswer(userInput);
  if (!cleanUser) return { status: 'wrong', bestTarget: targetRaw, dist: 99 };
  // Split variants by / or ≠ (for faux-amis, accept primary term before ≠)
  const baseRaw = targetRaw.split('≠')[0];
  const candidates = baseRaw
    .split('/')
    .map(s => s.replace(/\([^)]*\)/g, '').replace(/\+.*$/g, '').trim())
    .filter(Boolean);

  const expanded = [];
  candidates.forEach(c => {
    const norm = normalizeAnswer(c);
    expanded.push(norm);
    if (norm.startsWith('to ')) expanded.push(norm.slice(3));
    if (norm.startsWith('a ')) expanded.push(norm.slice(2));
    if (norm.startsWith('an ')) expanded.push(norm.slice(3));
    if (norm.startsWith('the ')) expanded.push(norm.slice(4));
  });

  const userVariants = [cleanUser];
  if (cleanUser.startsWith('to ')) userVariants.push(cleanUser.slice(3));
  if (cleanUser.startsWith('a ')) userVariants.push(cleanUser.slice(2));
  if (cleanUser.startsWith('an ')) userVariants.push(cleanUser.slice(3));
  if (cleanUser.startsWith('the ')) userVariants.push(cleanUser.slice(4));

  let minDist = 99;
  let bestTarget = candidates[0] || targetRaw;
  for (const u of userVariants) {
    for (const t of expanded) {
      if (u === t) return { status: 'exact', bestTarget: candidates[0] || targetRaw, dist: 0 };
      const d = levenshtein(u, t);
      if (d < minDist) {
        minDist = d;
        bestTarget = candidates[0] || targetRaw;
      }
    }
  }
  const threshold = Math.max(1, Math.min(2, Math.floor(bestTarget.length / 5)));
  if (minDist <= threshold) return { status: 'close', bestTarget, dist: minDist };
  return { status: 'wrong', bestTarget, dist: minDist };
}

function showToast(msg, tone) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  const toneStyle = tone === 'warn'
    ? 'background: var(--ac-amber); color: #fff;'
    : tone === 'error'
      ? 'background: var(--ac-terra); color: #fff;'
      : 'background: var(--ac-emerald); color: #fff;';
  el.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium shadow-lg animate-fade pointer-events-auto';
  el.setAttribute('style', toneStyle);
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function speakEnglish(text) {
  const clean = (text || '').split('≠')[0].split('/')[0].replace(/\([^)]*\)/g, '').replace(/\+.*$/, '').trim();
  if (!clean) return;
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'en-GB';
      utter.rate = 0.94;
      window.speechSynthesis.speak(utter);
      return;
    }
  } catch (e) {}
  showToast('Synthèse vocale non disponible sur ce navigateur.', 'warn');
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Expression copiée dans le presse-papiers !')).catch(() => showToast('Copie prête : sélectionnez le texte.', 'warn'));
  } else {
    showToast('Expression sélectionnée.', 'warn');
  }
}

function getCatMeta(catId) {
  return VOCAB_CATEGORIES.find(c => c.id === catId) || VOCAB_CATEGORIES[0];
}

function highlightTermInExample(example, termRaw) {
  const safeEx = esc(example);
  const rootWord = termRaw.split('≠')[0].split('/')[0].replace(/^(to|a|an|the)\s+/i, '').replace(/\+.*$/, '').replace(/\([^)]*\)/g, '').trim();
  if (!rootWord || rootWord.length < 3) return safeEx;
  const escapedPattern = rootWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split(/\s+/).slice(0, 3).join('\\s+');
  try {
    const rx = new RegExp('(' + escapedPattern + '[a-z]*)', 'i');
    return safeEx.replace(rx, '<mark class="px-1 rounded font-semibold" style="background: var(--wash-emerald); color: var(--ac-emerald-ink);">$1</mark>');
  } catch (e) {
    return safeEx;
  }
}

const THEME_STORAGE_KEY = 'major_cpge_theme_v1';

function updateThemeToggleIcon() {
  const btn = document.getElementById('btn-theme-toggle');
  const root = document.getElementById('app-root');
  if (!btn || !root) return;
  const isDark = root.classList.contains('theme-dark');
  btn.setAttribute('aria-label', isDark ? 'Passer au mode clair' : 'Passer au mode sombre');
  btn.setAttribute('title', isDark ? 'Mode clair' : 'Mode sombre');
  btn.innerHTML = isDark
    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
}

function toggleUserTheme() {
  const root = document.getElementById('app-root');
  if (!root) return;
  const nextDark = !root.classList.contains('theme-dark');
  root.classList.toggle('theme-dark', nextDark);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
  } catch (e) {}
  updateThemeToggleIcon();
}

function syncTheme() {
  const root = document.getElementById('app-root');
  if (!root) return;
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      root.classList.toggle('theme-dark', saved === 'dark');
      updateThemeToggleIcon();
      return;
    }
  } catch (e) {}

  const htmlEl = document.documentElement;
  if (htmlEl.classList.contains('light')) {
    root.classList.remove('theme-dark');
    updateThemeToggleIcon();
    return;
  }
  if (htmlEl.classList.contains('dark')) {
    root.classList.add('theme-dark');
    updateThemeToggleIcon();
    return;
  }
  // Inspect host --background luminance if present
  const bg = getComputedStyle(htmlEl).getPropertyValue('--background').trim();
  if (bg) {
    const rgbMatch = bg.match(/\d+/g);
    if (rgbMatch && rgbMatch.length >= 3) {
      const lum = (0.299 * +rgbMatch[0] + 0.587 * +rgbMatch[1] + 0.114 * +rgbMatch[2]);
      root.classList.toggle('theme-dark', lum < 128);
      updateThemeToggleIcon();
      return;
    }
    if (bg.startsWith('#') && bg.length >= 7) {
      const r = parseInt(bg.slice(1, 3), 16);
      const g = parseInt(bg.slice(3, 5), 16);
      const b = parseInt(bg.slice(5, 7), 16);
      root.classList.toggle('theme-dark', (0.299 * r + 0.587 * g + 0.114 * b) < 128);
      updateThemeToggleIcon();
      return;
    }
  }
  // Default light editorial academic palette when standalone
  root.classList.remove('theme-dark');
  updateThemeToggleIcon();
}

function updateHeaderProgress() {
  const masteredCount = Object.keys(progress.mastered).filter(k => progress.mastered[k]).length;
  const el = document.getElementById('header-progress-text');
  if (el) el.textContent = masteredCount + '/' + VOCAB_DATA.length + ' maîtrisés';
}

// --- ANALYSEURS INTELLIGENTS (THÈME, LIFTING, ACCROCHES, INTROS) ---

function detectGallicisms(text) {
  const hits = [];
  GALLICISM_RULES.forEach(rule => {
    const m = text.match(rule.regex);
    if (m) {
      hits.push({
        id: rule.id,
        matched: m[0],
        label: rule.label,
        fix: rule.fix,
        why: rule.why
      });
    }
  });
  return hits;
}

function analyzeSentenceTranslation(userText, sentenceObj) {
  const clean = (userText || '').trim();
  const cpResults = sentenceObj.checkpoints.map(cp => ({
    label: cp.label,
    passed: clean ? cp.pattern.test(clean) : false
  }));
  const passedCount = cpResults.filter(c => c.passed).length;
  const totalCp = cpResults.length;
  const gallicisms = clean ? detectGallicisms(clean) : [];

  let score20 = 0;
  if (clean) {
    const baseRatio = totalCp > 0 ? (passedCount / totalCp) : 0;
    // Blend checkpoint accuracy + reasonable length ratio vs model
    const userWords = countWords(clean);
    const modelWords = countWords(sentenceObj.model);
    const lenRatio = Math.min(1, userWords / Math.max(1, modelWords * 0.65));
    let raw = (baseRatio * 17.5) + (lenRatio * 2.5) - (gallicisms.length * 1.8);
    score20 = Math.max(2, Math.min(20, Math.round(raw * 2) / 2));
  }

  let verdict = 'Étude du corrigé';
  let verdictTone = 'chip-navy';
  if (clean) {
    if (score20 >= 17) { verdict = 'Niveau Major · Très solide'; verdictTone = 'chip-emerald'; }
    else if (score20 >= 13.5) { verdict = 'Bon niveau · Quelques nuances à affiner'; verdictTone = 'chip-navy'; }
    else if (score20 >= 9.5) { verdict = 'Perfectible · Revoir les pièges clés'; verdictTone = 'chip-amber'; }
    else { verdict = 'À retravailler · Étudiez chaque segment'; verdictTone = 'chip-terra'; }
  }

  return {
    hasInput: Boolean(clean),
    userText: clean,
    cpResults,
    passedCount,
    totalCp,
    gallicisms,
    score20,
    verdict,
    verdictTone
  };
}

function detectLifting(userText, sourceParagraphs) {
  const userWords = normalizeAnswer(userText).split(' ').filter(Boolean);
  if (userWords.length < 5) return [];
  const sourceNorm = normalizeAnswer(sourceParagraphs.join(' '));
  const found = [];
  const N = 5; // 5 consecutive words copied verbatim
  for (let i = 0; i <= userWords.length - N; i++) {
    const phrase = userWords.slice(i, i + N).join(' ');
    if (sourceNorm.includes(phrase) && !found.some(f => f.includes(phrase) || phrase.includes(f))) {
      found.push(phrase);
    }
  }
  return found.slice(0, 4);
}

function analyzeAcademicWriting(text, mode) {
  const clean = (text || '').trim();
  const words = countWords(clean);
  const issues = [];
  const strengths = [];

  const clicheChecks = [
    { rx: /\bnowadays\b/i, msg: 'Cliché banni : « nowadays » → préférez un ancrage factuel ou « in recent years / today ».' },
    { rx: /\bsince the dawn of time\b|\bsince the beginning of (humanity|time|history)\b/i, msg: 'Cliché caricatural : « since the dawn of time » → commencez directement par un fait, chiffre ou paradoxe précis.' },
    { rx: /\bin our modern society\b|\bin today'?s (modern )?(world|society)\b/i, msg: 'Formule passe-partout : « in our modern society / today’s world » → nommez précisément le contexte (Western democracies, global markets...).' },
    { rx: /\beveryone knows\b|\bas everyone knows\b/i, msg: 'Lieu commun : « everyone knows » → remplacez par une observation factuelle ou « it is widely acknowledged that ».' },
    { rx: /\bin a first part\b|\bin a second part\b|\bi will talk about\b/i, msg: 'Gallicisme de structure : « In a first part / I will talk about » → utilisez « After examining..., this essay will contend that... ».' },
    { rx: /\b(a lot of|lots of|very big|very bad|very good|very important|more and more)\b/i, msg: 'Registre trop scolaire (a lot of / very big / good / bad / more and more) → privilégiez « substantial, acute, pivotal, increasingly, mounting ».' },
    { rx: /\b(don't|doesn't|didn't|isn't|aren't|can't|won't|wouldn't|shouldn't|it's|there's|that's)\b/i, msg: 'Contraction familière détectée → développez toujours en forme pleine (do not, cannot, it is) sur une copie de concours.' },
    { rx: /\baccording to me\b/i, msg: 'Gallicisme grave : « according to me » est incorrect → utilisez « I contend that / in my view ».' }
  ];

  clicheChecks.forEach(c => {
    if (c.rx.test(clean)) issues.push(c.msg);
  });

  const gallicisms = detectGallicisms(clean);
  gallicisms.forEach(g => {
    if (!issues.some(x => x.includes(g.matched))) {
      issues.push(g.label + ' — ' + g.fix);
    }
  });

  // Strengths detection
  const c2Signals = /\b(albeit|notwithstanding|thereby|insofar as|conversely|admittedly|paradox|dilemma|safeguards?|undermine|outweigh|exacerbate|contend|hinges? on|tantamount|paradigm|breakthrough|polarisation|polarization|decarbonis|sovereignty|slippery slope|accountability|echo chambers?)\b/gi;
  const c2Matches = Array.from(new Set((clean.match(c2Signals) || []).map(w => w.toLowerCase())));
  if (c2Matches.length > 0) {
    strengths.push('Vocabulaire C1/C2 repéré : ' + c2Matches.slice(0, 6).join(', ') + '.');
  }

  if (/[—;:]/.test(clean)) {
    strengths.push('Ponctuation analytique riche (tiret cadratin, point-virgule ou deux-points) qui rythme élégamment la phrase.');
  }
  if (/\b(while|although|whereas|yet|however|nevertheless|far from|rather than)\b/i.test(clean)) {
    strengths.push('Nuance / tension dialectique présente (connecteur d’opposition ou de concession).');
  }
  if (mode === 'intro' && /\?/.test(clean)) {
    strengths.push('Problématique clairement identifiée sous forme interrogative ou structurée.');
  }

  // Length check
  if (mode === 'hook') {
    if (words < 14) issues.push('Accroche un peu courte (' + words + ' mots) : visez 18 à 38 mots pour poser un contraste ou un fait précis.');
    else if (words > 48) issues.push('Accroche un peu longue (' + words + ' mots) : une phrase d’accroche doit frapper vite et juste (idéal : 18–38 mots).');
    else strengths.push('Calibrage idéal pour une accroche (' + words + ' mots).');
  } else {
    if (words < 55) issues.push('Introduction un peu courte (' + words + ' mots) : pour un essai CPGE de 300–400 mots, visez 70 à 110 mots.');
    else if (words > 125) issues.push('Introduction un peu longue (' + words + ' mots) : condensez pour garder l’essentiel de vos mots pour le développement (cible : 70–110 mots).');
    else strengths.push('Longueur d’introduction parfaitement calibrée (' + words + ' mots).');
  }

  if (clean && !/^[A-Z]/.test(clean)) {
    issues.push('N’oubliez pas la majuscule en début de phrase.');
  }

  let grade = 15;
  grade += Math.min(4, c2Matches.length * 1.2);
  if (/[—;:]/.test(clean)) grade += 0.5;
  if (/\b(while|although|whereas|yet|far from|rather than)\b/i.test(clean)) grade += 1;
  grade -= issues.length * 2.2;
  grade = Math.max(5, Math.min(20, Math.round(grade * 2) / 2));

  return { words, issues, strengths, grade };
}

// =========================================================================
// ONGLET 1 : VOCABULAIRE CPGE
// =========================================================================
function getFilteredVocab() {
  const q = normalizeAnswer(ui.vocabQuery);
  return VOCAB_DATA.filter(item => {
    if (ui.vocabCat !== 'all' && item.cat !== ui.vocabCat) return false;
    if (ui.vocabStatus === 'mastered' && !progress.mastered[item.id]) return false;
    if (ui.vocabStatus === 'todo' && progress.mastered[item.id]) return false;
    if (ui.vocabStatus === 'fav' && !progress.favorites[item.id]) return false;
    if (q) {
      const hay = normalizeAnswer(item.en + ' ' + item.fr + ' ' + item.example + ' ' + item.tip);
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderVocabPanel() {
  const panel = document.getElementById('panel-vocab');
  if (!panel) return;
  const list = getFilteredVocab();
  const masteredTotal = VOCAB_DATA.filter(v => progress.mastered[v.id]).length;
  const pct = Math.round((masteredTotal / VOCAB_DATA.length) * 100);

  const catPillsHtml = [
    `<button type="button" data-vcat="all" class="pill-btn ${ui.vocabCat === 'all' ? 'active' : ''} shrink-0 px-3 py-1.5 rounded-full text-xs font-medium">Toutes (${VOCAB_DATA.length})</button>`
  ].concat(VOCAB_CATEGORIES.map(c => {
    const items = VOCAB_DATA.filter(v => v.cat === c.id);
    const done = items.filter(v => progress.mastered[v.id]).length;
    return `<button type="button" data-vcat="${c.id}" class="pill-btn ${ui.vocabCat === c.id ? 'active' : ''} shrink-0 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
      <span>${esc(c.label)}</span>
      <span class="opacity-75 tabular-nums">${done}/${items.length}</span>
    </button>`;
  })).join('');

  const activeCatObj = ui.vocabCat !== 'all' ? getCatMeta(ui.vocabCat) : null;

  panel.innerHTML = `
    <div class="space-y-5">
      <!-- Top Bar: Search + Quiz Launcher + Mastery Progress -->
      <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="font-editorial text-lg sm:text-xl font-bold" style="color: var(--ink-main);">
              Lexique C1/C2 par thématiques de concours
            </h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-muted);">
              ${activeCatObj ? esc(activeCatObj.desc) : 'Chaque entrée inclut sa traduction exacte, une phrase de niveau The Economist et la nuance attendue par le jury.'}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="btn-launch-quiz-from-vocab" type="button" class="btn-primary px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>
              <span>Lancer Quizlet${activeCatObj ? ' · ' + esc(activeCatObj.label) : ''}</span>
            </button>
          </div>
        </div>

        <!-- Progress bar -->
        <div class="flex items-center gap-3 text-xs">
          <div class="flex-1 h-2 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
            <div class="progress-fill h-full rounded-full" style="width: ${pct}%;"></div>
          </div>
          <span class="tabular-nums font-medium shrink-0" style="color: var(--ac-emerald-ink);">${masteredTotal}/${VOCAB_DATA.length} maîtrisés (${pct}%)</span>
        </div>

        <!-- Search & Status Filters -->
        <div class="flex flex-col sm:flex-row gap-2.5">
          <div class="relative flex-1 min-w-0">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--ink-muted);"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input id="vocab-search-input" type="search" value="${esc(ui.vocabQuery)}" placeholder="Rechercher un mot anglais, français, piège ou exemple..." class="field-input w-full pl-9 pr-3 py-2 rounded-xl text-sm" />
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            ${[
              { id: 'all', label: 'Tous' },
              { id: 'todo', label: 'À réviser' },
              { id: 'mastered', label: 'Maîtrisés' },
              { id: 'fav', label: 'Favoris ★' }
            ].map(st => `<button type="button" data-vstatus="${st.id}" class="pill-btn ${ui.vocabStatus === st.id ? 'active' : ''} shrink-0 px-3 py-2 rounded-xl text-xs font-medium">${st.label}</button>`).join('')}
          </div>
        </div>

        <!-- Category Strip (16 thèmes) -->
        <div class="flex items-center gap-1.5 sm:gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pt-1">
          ${catPillsHtml}
        </div>
      </div>

      <!-- Results Counter -->
      <div class="flex items-center justify-between text-xs px-1" style="color: var(--ink-muted);">
        <span class="tabular-nums">${list.length} expression${list.length > 1 ? 's' : ''} affichée${list.length > 1 ? 's' : ''}</span>
        ${ui.vocabQuery || ui.vocabStatus !== 'all' || ui.vocabCat !== 'all'
          ? '<button id="btn-reset-vocab-filters" type="button" class="underline font-medium" style="color: var(--ac-emerald-ink);">Réinitialiser les filtres</button>'
          : '<span>Astuce : cliquez sur 🔊 pour écouter la prononciation britannique.</span>'}
      </div>

      <!-- Vocabulary Cards Grid -->
      ${list.length === 0 ? `
        <div class="surface-card rounded-2xl p-10 text-center space-y-2">
          <p class="font-editorial text-lg font-semibold" style="color: var(--ink-main);">Aucune expression ne correspond à ces critères.</p>
          <p class="text-sm" style="color: var(--ink-muted);">Essayez de changer de catégorie ou d’effacer votre recherche.</p>
        </div>
      ` : `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${list.map(item => {
            const cat = getCatMeta(item.cat);
            const isMastered = Boolean(progress.mastered[item.id]);
            const isFav = Boolean(progress.favorites[item.id]);
            const lvlChip = item.level === 'Piège' ? 'chip-terra' : item.level === 'C2' ? 'chip-plum' : item.level === 'Essentiel' ? 'chip-amber' : 'chip-navy';
            return `
              <article class="surface-card surface-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5" style="${isMastered ? 'border-left: 3px solid var(--ac-emerald);' : ''}">
                <div class="space-y-2.5">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span class="text-xs px-2 py-0.5 rounded-md font-medium ${cat.chip}">${esc(cat.label)}</span>
                        <span class="text-xs px-2 py-0.5 rounded-md font-medium ${lvlChip}">${esc(item.level)}</span>
                        <span class="text-xs font-mono" style="color: var(--ink-muted);">${esc(item.pos)}</span>
                      </div>
                      <h3 class="font-editorial text-lg font-bold leading-snug" style="color: var(--ink-main);">${esc(item.en)}</h3>
                      <p class="text-sm font-medium mt-0.5" style="color: var(--ac-emerald-ink);">${esc(item.fr)}</p>
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" data-speak="${esc(item.en)}" title="Écouter la prononciation (UK)" class="btn-secondary p-2 rounded-lg" aria-label="Prononcer">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                      </button>
                      <button type="button" data-fav="${item.id}" title="Ajouter aux favoris" class="btn-secondary p-2 rounded-lg" style="${isFav ? 'color: var(--ac-amber); border-color: var(--ac-amber); background: var(--wash-amber);' : ''}" aria-label="Favori">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      </button>
                    </div>
                  </div>

                  <!-- Example Block -->
                  <div class="surface-subtle rounded-xl p-3 space-y-1">
                    <p class="text-sm leading-relaxed font-editorial" style="color: var(--ink-main);">“${highlightTermInExample(item.example, item.en)}”</p>
                    <p class="text-xs leading-relaxed" style="color: var(--ink-muted);">${esc(item.exampleFr)}</p>
                  </div>

                  <!-- Jury Tip -->
                  <p class="text-xs leading-relaxed flex items-start gap-1.5" style="color: var(--ink-muted);">
                    <span class="shrink-0 font-semibold" style="color: var(--ac-amber-ink);">Note jury :</span>
                    <span>${esc(item.tip)}</span>
                  </p>
                </div>

                <!-- Footer Actions -->
                <div class="flex items-center justify-between pt-2.5 border-t" style="border-color: var(--line-subtle);">
                  <button type="button" data-master="${item.id}" class="text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${isMastered ? 'chip-emerald' : 'btn-secondary'}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>${isMastered ? 'Maîtrisé' : 'Marquer maîtrisé'}</span>
                  </button>
                  <button type="button" data-copy="${esc(item.en)}" class="text-xs font-medium px-2.5 py-1.5 rounded-lg hover:underline" style="color: var(--ink-muted);">
                    Copier
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;

  // Bind search & filter events
  const searchEl = document.getElementById('vocab-search-input');
  if (searchEl) {
    searchEl.addEventListener('input', e => {
      ui.vocabQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderVocabPanel();
      const newInput = document.getElementById('vocab-search-input');
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(pos, pos);
      }
    });
  }

  panel.querySelectorAll('[data-vcat]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.vocabCat = btn.getAttribute('data-vcat');
      renderVocabPanel();
    });
  });

  panel.querySelectorAll('[data-vstatus]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.vocabStatus = btn.getAttribute('data-vstatus');
      renderVocabPanel();
    });
  });

  const resetBtn = document.getElementById('btn-reset-vocab-filters');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      ui.vocabCat = 'all';
      ui.vocabStatus = 'all';
      ui.vocabQuery = '';
      renderVocabPanel();
    });
  }

  const launchQuizBtn = document.getElementById('btn-launch-quiz-from-vocab');
  if (launchQuizBtn) {
    launchQuizBtn.addEventListener('click', () => {
      ui.quizCat = ui.vocabCat;
      initQuizSession();
      switchTab('quiz');
    });
  }

  panel.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => speakEnglish(btn.getAttribute('data-speak')));
  });
  panel.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });
  panel.querySelectorAll('[data-master]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-master');
      progress.mastered[id] = !progress.mastered[id];
      saveProgress();
      renderVocabPanel();
    });
  });
  panel.querySelectorAll('[data-fav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-fav');
      progress.favorites[id] = !progress.favorites[id];
      saveProgress();
      renderVocabPanel();
    });
  });
}

// =========================================================================
// ONGLET 2 : QUIZLET & FLASHCARDS (4 MODES COMPLETS)
// =========================================================================
function getQuizPool() {
  let pool = VOCAB_DATA.slice();
  if (ui.quizCat === 'todo') {
    pool = VOCAB_DATA.filter(v => !progress.mastered[v.id]);
  } else if (ui.quizCat === 'fav') {
    pool = VOCAB_DATA.filter(v => progress.favorites[v.id]);
  } else if (ui.quizCat !== 'all') {
    pool = VOCAB_DATA.filter(v => v.cat === ui.quizCat);
  }
  if (pool.length < 4) return pool;
  return pool;
}

function stopMatchTimer() {
  if (ui.matchTimerId) {
    clearInterval(ui.matchTimerId);
    ui.matchTimerId = null;
  }
}

function initQuizSession(customDeck) {
  stopMatchTimer();
  const basePool = customDeck && customDeck.length ? customDeck : getQuizPool();
  const shuffled = shuffleArr(basePool);

  if (ui.quizMode === 'flashcards') {
    ui.fcDeck = shuffled;
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    ui.fcShowHint = false;
    ui.fcMissed = [];
    ui.fcKnownCount = 0;
    ui.fcFinished = shuffled.length === 0;
  } else if (ui.quizMode === 'learn') {
    ui.learnDeck = shuffled.slice(0, Math.min(12, shuffled.length));
    ui.learnIndex = 0;
    ui.learnSelected = null;
    ui.learnCorrectCount = 0;
    ui.learnStreak = 0;
    ui.learnMissed = [];
    ui.learnFinished = ui.learnDeck.length === 0;
    buildLearnOptions();
  } else if (ui.quizMode === 'write') {
    ui.writeDeck = shuffled.slice(0, Math.min(10, shuffled.length));
    ui.writeIndex = 0;
    ui.writeHintLevel = 0;
    ui.writeResult = null;
    ui.writeCorrectCount = 0;
    ui.writeFinished = ui.writeDeck.length === 0;
  } else if (ui.quizMode === 'match') {
    const pairPool = shuffled.slice(0, Math.min(6, shuffled.length));
    const tiles = [];
    pairPool.forEach(item => {
      tiles.push({ uid: item.id + '_en', id: item.id, side: 'en', text: item.en.split('≠')[0].trim() });
      tiles.push({ uid: item.id + '_fr', id: item.id, side: 'fr', text: item.fr.split('(')[0].trim() });
    });
    ui.matchTiles = shuffleArr(tiles);
    ui.matchSelected = null;
    ui.matchMatchedIds = {};
    ui.matchWrongPair = null;
    ui.matchStartTs = Date.now();
    ui.matchPenaltyMs = 0;
    ui.matchElapsedMs = 0;
    ui.matchFinished = pairPool.length === 0;
    if (!ui.matchFinished) {
      ui.matchTimerId = setInterval(() => {
        if (ui.activeTab !== 'quiz' || ui.quizMode !== 'match' || ui.matchFinished) {
          stopMatchTimer();
          return;
        }
        ui.matchElapsedMs = (Date.now() - ui.matchStartTs) + ui.matchPenaltyMs;
        const timerEl = document.getElementById('match-timer-display');
        if (timerEl) timerEl.textContent = (ui.matchElapsedMs / 1000).toFixed(1) + ' s';
      }, 100);
    }
  }
}

function buildLearnOptions() {
  const current = ui.learnDeck[ui.learnIndex];
  if (!current) { ui.learnOptions = []; return; }
  const sameCat = VOCAB_DATA.filter(v => v.id !== current.id && v.cat === current.cat);
  const others = VOCAB_DATA.filter(v => v.id !== current.id && v.cat !== current.cat);
  const distractors = shuffleArr(sameCat).slice(0, 3);
  while (distractors.length < 3) {
    const extra = shuffleArr(others).find(o => !distractors.some(d => d.id === o.id));
    if (!extra) break;
    distractors.push(extra);
  }
  ui.learnOptions = shuffleArr([current].concat(distractors));
}

function renderQuizPanel() {
  const panel = document.getElementById('panel-quiz');
  if (!panel) return;
  const pool = getQuizPool();

  const modeTabs = [
    { id: 'flashcards', label: 'Cartes 3D', desc: 'Retournement & mémorisation active' },
    { id: 'learn',      label: 'Apprendre (QCM)', desc: 'QCM adaptatif + rattrapage' },
    { id: 'write',      label: 'Écrire (Dictée)', desc: 'Rappel actif niveau thème' },
    { id: 'match',      label: 'Associer (Chrono)', desc: 'Paires rapides chronométrées' }
  ];

  let bodyHtml = '';
  if (pool.length === 0) {
    bodyHtml = `
      <div class="surface-card rounded-2xl p-10 text-center space-y-3">
        <p class="font-editorial text-lg font-bold" style="color: var(--ink-main);">Aucun mot dans cette sélection !</p>
        <p class="text-sm" style="color: var(--ink-muted);">Ajoutez des favoris dans l’onglet Vocabulaire ou sélectionnez « Toutes les catégories ».</p>
        <button id="btn-quiz-fallback-all" type="button" class="btn-primary px-4 py-2 rounded-xl text-sm font-medium">Revenir à toutes les catégories</button>
      </div>
    `;
  } else if (ui.quizMode === 'flashcards') {
    bodyHtml = renderFlashcardsMode();
  } else if (ui.quizMode === 'learn') {
    bodyHtml = renderLearnMode();
  } else if (ui.quizMode === 'write') {
    bodyHtml = renderWriteMode();
  } else if (ui.quizMode === 'match') {
    bodyHtml = renderMatchMode();
  }

  panel.innerHTML = `
    <div class="space-y-5">
      <!-- Quizlet Studio Header & Controls -->
      <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 class="font-editorial text-lg sm:text-xl font-bold" style="color: var(--ink-main);">Entraînement actif · Style Quizlet</h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-muted);">Ancrez durablement vos ${VOCAB_DATA.length} expressions C1/C2 sur ${VOCAB_CATEGORIES.length} thèmes par répétition active, écriture et vitesse.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select id="quiz-cat-select" aria-label="Catégorie du quiz" class="field-input px-3 py-2 rounded-xl text-xs sm:text-sm font-medium">
              <option value="all" ${ui.quizCat === 'all' ? 'selected' : ''}>Toutes les catégories (${VOCAB_DATA.length})</option>
              <option value="todo" ${ui.quizCat === 'todo' ? 'selected' : ''}>À réviser uniquement (${VOCAB_DATA.filter(v => !progress.mastered[v.id]).length})</option>
              <option value="fav" ${ui.quizCat === 'fav' ? 'selected' : ''}>Mes favoris ★ (${VOCAB_DATA.filter(v => progress.favorites[v.id]).length})</option>
              ${VOCAB_CATEGORIES.map(c => `<option value="${c.id}" ${ui.quizCat === c.id ? 'selected' : ''}>${esc(c.label)} (${VOCAB_DATA.filter(v => v.cat === c.id).length})</option>`).join('')}
            </select>
            ${ui.quizMode !== 'match' ? `
              <button id="quiz-dir-toggle" type="button" class="btn-secondary px-3 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-1.5">
                <span>Sens :</span>
                <strong style="color: var(--ac-emerald-ink);">${ui.quizDir === 'fr2en' ? 'FR → EN' : 'EN → FR'}</strong>
              </button>
            ` : ''}
            <button id="quiz-restart-btn" type="button" class="btn-secondary px-3 py-2 rounded-xl text-xs sm:text-sm font-medium">Mélanger</button>
          </div>
        </div>

        <!-- 4 Quizlet Mode Selector -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
          ${modeTabs.map(m => `
            <button type="button" data-qmode="${m.id}" class="text-left p-3 rounded-xl border transition ${ui.quizMode === m.id ? 'chip-emerald' : 'surface-subtle'}" style="${ui.quizMode === m.id ? '' : 'border-color: var(--line-subtle);'}">
              <div class="text-xs sm:text-sm font-semibold">${m.label}</div>
              <div class="text-xs opacity-80 mt-0.5 hidden sm:block">${m.desc}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Active Mode Workspace -->
      <div id="quiz-stage">${bodyHtml}</div>
    </div>
  `;

  bindQuizEvents(panel);
}

function renderFlashcardsMode() {
  if (ui.fcFinished || !ui.fcDeck[ui.fcIndex]) {
    const total = ui.fcDeck.length;
    const missed = ui.fcMissed.length;
    return `
      <div class="surface-card rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-4">
        <div class="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center chip-emerald">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 class="font-editorial text-2xl font-bold" style="color: var(--ink-main);">Série terminée !</h3>
        <p class="text-sm" style="color: var(--ink-muted);">
          Vous avez validé <strong style="color: var(--ac-emerald-ink);">${ui.fcKnownCount}</strong> carte${ui.fcKnownCount > 1 ? 's' : ''} sur <strong>${total}</strong>
          ${missed > 0 ? ` et mis <strong>${missed}</strong> carte${missed > 1 ? 's' : ''} de côté à retravailler.` : ' — sans aucune erreur !'}
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          ${missed > 0 ? `<button id="fc-retry-missed" type="button" class="btn-primary px-4 py-2.5 rounded-xl text-sm font-medium">Réviser les ${missed} cartes manquées</button>` : ''}
          <button id="fc-restart-all" type="button" class="btn-secondary px-4 py-2.5 rounded-xl text-sm font-medium">Recommencer la série</button>
        </div>
      </div>
    `;
  }

  const card = ui.fcDeck[ui.fcIndex];
  const cat = getCatMeta(card.cat);
  const isFrToEn = ui.quizDir === 'fr2en';
  const frontMain = isFrToEn ? card.fr : card.en;
  const backMain = isFrToEn ? card.en : card.fr;
  const pct = Math.round(((ui.fcIndex) / ui.fcDeck.length) * 100);
  const hintStr = backMain.split('≠')[0].trim().split(' ').map(w => w[0] ? w[0] + '·'.repeat(Math.max(1, Math.min(4, w.length - 1))) : '').join(' ');

  return `
    <div class="max-w-2xl mx-auto space-y-4">
      <div class="flex items-center justify-between text-xs px-1" style="color: var(--ink-muted);">
        <span class="tabular-nums font-medium">Carte ${ui.fcIndex + 1} / ${ui.fcDeck.length}</span>
        <div class="flex items-center gap-3">
          <span style="color: var(--ac-emerald-ink);">✓ Connues : ${ui.fcKnownCount}</span>
          <span style="color: var(--ac-amber-ink);">↻ À revoir : ${ui.fcMissed.length}</span>
        </div>
      </div>
      <div class="h-1.5 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
        <div class="progress-fill h-full" style="width: ${pct}%;"></div>
      </div>

      <!-- 3D Flip Card -->
      <div class="flip-scene">
        <div id="fc-card-el" class="flip-card ${ui.fcFlipped ? 'is-flipped' : ''}" role="button" tabindex="0" aria-label="Retourner la carte">
          <!-- Front -->
          <div class="flip-face">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs px-2.5 py-1 rounded-full font-medium ${cat.chip}">${esc(cat.label)} · ${isFrToEn ? 'Français' : 'English'}</span>
              <div class="flex items-center gap-1.5">
                ${!isFrToEn ? `<button type="button" id="fc-speak-front" class="btn-secondary p-1.5 rounded-lg text-xs" title="Écouter">🔊</button>` : ''}
                <button type="button" id="fc-hint-btn" class="btn-secondary px-2.5 py-1 rounded-lg text-xs font-medium">Indice</button>
              </div>
            </div>
            <div class="my-auto py-6 text-center space-y-3">
              <p class="font-editorial text-2xl sm:text-3xl font-bold leading-snug" style="color: var(--ink-main);">${esc(frontMain)}</p>
              <p class="text-xs font-mono" style="color: var(--ink-muted);">${esc(card.pos)} · ${esc(card.level)}</p>
              ${ui.fcShowHint ? `<p class="text-xs font-mono px-3 py-1.5 rounded-lg inline-block chip-amber">Indice : ${esc(hintStr)}</p>` : ''}
            </div>
            <div class="text-center text-xs" style="color: var(--ink-muted);">
              Cliquez sur la carte ou appuyez sur <kbd class="px-1.5 py-0.5 rounded surface-subtle font-mono">Espace</kbd> pour retourner
            </div>
          </div>

          <!-- Back -->
          <div class="flip-face flip-face-back">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs px-2.5 py-1 rounded-full font-medium chip-emerald">Réponse · ${isFrToEn ? 'English' : 'Français'}</span>
              <button type="button" id="fc-speak-back" class="btn-secondary px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1">
                🔊 <span>Écouter (UK)</span>
              </button>
            </div>
            <div class="my-auto py-3 space-y-3 text-center">
              <p class="font-editorial text-2xl sm:text-3xl font-bold" style="color: var(--ac-emerald-ink);">${esc(backMain)}</p>
              <div class="surface-subtle rounded-xl p-3 text-left space-y-1">
                <p class="text-sm font-editorial leading-relaxed" style="color: var(--ink-main);">“${esc(card.example)}”</p>
                <p class="text-xs" style="color: var(--ink-muted);">${esc(card.exampleFr)}</p>
              </div>
              <p class="text-xs text-left" style="color: var(--ink-muted);"><strong style="color: var(--ac-amber-ink);">Jury :</strong> ${esc(card.tip)}</p>
            </div>
            <div class="text-center text-xs" style="color: var(--ink-muted);">Évaluez votre maîtrise ci-dessous</div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="grid grid-cols-2 gap-3 pt-1">
        <button id="fc-btn-again" type="button" class="p-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 chip-terra hover:opacity-90 transition">
          <span>←</span>
          <span>Encore à revoir</span>
        </button>
        <button id="fc-btn-know" type="button" class="p-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 chip-emerald hover:opacity-90 transition">
          <span>Je maîtrise !</span>
          <span>→</span>
        </button>
      </div>
      <p class="text-center text-xs hidden sm:block" style="color: var(--ink-muted);">Raccourcis clavier : <kbd class="px-1.5 py-0.5 rounded surface-subtle font-mono">Espace</kbd> retourner · <kbd class="px-1.5 py-0.5 rounded surface-subtle font-mono">←</kbd> revoir · <kbd class="px-1.5 py-0.5 rounded surface-subtle font-mono">→</kbd> maîtrisé</p>
    </div>
  `;
}

function renderLearnMode() {
  if (ui.learnFinished || !ui.learnDeck[ui.learnIndex]) {
    const total = ui.learnDeck.length;
    const pct = total ? Math.round((ui.learnCorrectCount / total) * 100) : 0;
    return `
      <div class="surface-card rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-4">
        <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold ${pct >= 80 ? 'chip-emerald' : 'chip-amber'}">Score : ${pct}%</span>
        <h3 class="font-editorial text-2xl font-bold" style="color: var(--ink-main);">Tour QCM complété !</h3>
        <p class="text-sm" style="color: var(--ink-muted);">
          <strong>${ui.learnCorrectCount}</strong> bonnes réponses sur <strong>${total}</strong>.
          ${ui.learnMissed.length > 0 ? ` Vous avez ${ui.learnMissed.length} terme${ui.learnMissed.length > 1 ? 's' : ''} à consolider.` : ' Parfait ! Vous maîtrisez cette sélection.'}
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          ${ui.learnMissed.length > 0 ? `<button id="learn-retry-missed" type="button" class="btn-primary px-4 py-2.5 rounded-xl text-sm font-medium">Rattraper les ${ui.learnMissed.length} erreurs</button>` : ''}
          <button id="learn-restart" type="button" class="btn-secondary px-4 py-2.5 rounded-xl text-sm font-medium">Nouveau QCM</button>
        </div>
      </div>
    `;
  }

  const item = ui.learnDeck[ui.learnIndex];
  const cat = getCatMeta(item.cat);
  const isFrToEn = ui.quizDir === 'fr2en';
  const promptText = isFrToEn ? item.fr : item.en;
  const answered = ui.learnSelected !== null;

  return `
    <div class="max-w-2xl mx-auto space-y-4">
      <div class="flex items-center justify-between text-xs px-1" style="color: var(--ink-muted);">
        <span class="tabular-nums font-medium">Question ${ui.learnIndex + 1} / ${ui.learnDeck.length}</span>
        <span class="tabular-nums font-medium" style="color: var(--ac-amber-ink);">Série en cours : ${ui.learnStreak}</span>
      </div>
      <div class="h-1.5 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
        <div class="progress-fill h-full" style="width: ${Math.round((ui.learnIndex / ui.learnDeck.length) * 100)}%;"></div>
      </div>

      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs px-2.5 py-1 rounded-full font-medium ${cat.chip}">${esc(cat.label)}</span>
          <span class="text-xs font-mono" style="color: var(--ink-muted);">${isFrToEn ? 'Choisissez l’équivalent anglais' : 'Choisissez la traduction française'}</span>
        </div>

        <div class="py-2">
          <p class="font-editorial text-xl sm:text-2xl font-bold leading-snug" style="color: var(--ink-main);">${esc(promptText)}</p>
          <p class="text-xs mt-1" style="color: var(--ink-muted);">${esc(item.pos)} · ${esc(item.level)}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${ui.learnOptions.map((opt, idx) => {
            const label = isFrToEn ? opt.en : opt.fr;
            let stateClass = 'btn-secondary';
            if (answered) {
              if (opt.id === item.id) stateClass = 'chip-emerald font-semibold';
              else if (opt.id === ui.learnSelected) stateClass = 'chip-terra';
              else stateClass = 'surface-subtle opacity-60';
            }
            return `
              <button type="button" data-learn-opt="${opt.id}" ${answered ? 'disabled' : ''} class="${stateClass} p-3.5 rounded-xl text-left text-sm flex items-start gap-2.5 transition">
                <span class="w-5 h-5 rounded-md text-xs font-mono flex items-center justify-center shrink-0 mt-0.5 surface-subtle" style="color: var(--ink-muted);">${idx + 1}</span>
                <span class="leading-snug">${esc(label)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${answered ? `
          <div class="surface-subtle rounded-xl p-4 space-y-2 animate-fade">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full ${ui.learnSelected === item.id ? 'chip-emerald' : 'chip-terra'}">
                ${ui.learnSelected === item.id ? 'Exact !' : 'À retenir : ' + esc(isFrToEn ? item.en : item.fr)}
              </span>
              <button type="button" data-speak="${esc(item.en)}" class="btn-secondary px-2 py-1 rounded-lg text-xs">🔊 Écouter</button>
            </div>
            <p class="text-sm font-editorial" style="color: var(--ink-main);">“${esc(item.example)}”</p>
            <p class="text-xs" style="color: var(--ink-muted);"><strong style="color: var(--ac-amber-ink);">Note :</strong> ${esc(item.tip)}</p>
            <div class="pt-1 flex justify-end">
              <button id="learn-next-btn" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Question suivante →</button>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderWriteMode() {
  if (ui.writeFinished || !ui.writeDeck[ui.writeIndex]) {
    const total = ui.writeDeck.length;
    const pct = total ? Math.round((ui.writeCorrectCount / total) * 100) : 0;
    return `
      <div class="surface-card rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-4">
        <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold ${pct >= 75 ? 'chip-emerald' : 'chip-amber'}">Rappel actif : ${ui.writeCorrectCount}/${total} (${pct}%)</span>
        <h3 class="font-editorial text-2xl font-bold" style="color: var(--ink-main);">Session d’écriture terminée !</h3>
        <p class="text-sm" style="color: var(--ink-muted);">Le rappel actif par saisie clavier est la méthode la plus efficace pour retenir l’orthographe exacte le jour du concours.</p>
        <button id="write-restart" type="button" class="btn-primary px-4 py-2.5 rounded-xl text-sm font-medium">Nouvelle série de 10 mots</button>
      </div>
    `;
  }

  const item = ui.writeDeck[ui.writeIndex];
  const isFrToEn = ui.quizDir === 'fr2en';
  const prompt = isFrToEn ? item.fr : item.en;
  const target = isFrToEn ? item.en : item.fr;
  const cleanTarget = target.split('≠')[0].split('/')[0].trim();

  let hintText = '';
  if (ui.writeHintLevel === 1) {
    hintText = cleanTarget.split(' ').map(w => w[0] + '_'.repeat(Math.max(1, w.length - 1))).join('  ') + ' (' + cleanTarget.split(' ').length + ' mot' + (cleanTarget.split(' ').length > 1 ? 's' : '') + ')';
  } else if (ui.writeHintLevel >= 2) {
    hintText = cleanTarget.split(' ').map(w => w.slice(0, Math.ceil(w.length / 2)) + '_'.repeat(Math.floor(w.length / 2))).join('  ');
  }

  return `
    <div class="max-w-2xl mx-auto space-y-4">
      <div class="flex items-center justify-between text-xs px-1" style="color: var(--ink-muted);">
        <span class="tabular-nums font-medium">Terme ${ui.writeIndex + 1} / ${ui.writeDeck.length}</span>
        <span class="tabular-nums font-medium" style="color: var(--ac-emerald-ink);">Réussis : ${ui.writeCorrectCount}</span>
      </div>
      <div class="h-1.5 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
        <div class="progress-fill h-full" style="width: ${Math.round((ui.writeIndex / ui.writeDeck.length) * 100)}%;"></div>
      </div>

      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-xs px-2.5 py-1 rounded-full font-medium ${getCatMeta(item.cat).chip}">${esc(getCatMeta(item.cat).label)}</span>
          <span class="text-xs font-mono" style="color: var(--ink-muted);">${esc(item.pos)} · ${isFrToEn ? 'Traduire en anglais' : 'Traduire en français'}</span>
        </div>

        <p class="font-editorial text-xl sm:text-2xl font-bold" style="color: var(--ink-main);">${esc(prompt)}</p>

        ${hintText ? `<div class="text-xs font-mono px-3 py-2 rounded-xl chip-amber">Indice : ${esc(hintText)}</div>` : ''}

        ${!ui.writeResult ? `
          <form id="write-answer-form" class="space-y-3">
            <input id="write-answer-input" type="text" autocomplete="off" spellcheck="false" placeholder="${isFrToEn ? 'Tapez l’expression anglaise exacte...' : 'Tapez la traduction française...'}" class="field-input w-full px-4 py-3 rounded-xl text-base" />
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <button id="write-hint-btn" type="button" class="btn-secondary px-3 py-2 rounded-xl text-xs font-medium">Indice (${ui.writeHintLevel}/2)</button>
                <button id="write-skip-btn" type="button" class="btn-secondary px-3 py-2 rounded-xl text-xs font-medium">Je ne sais pas</button>
              </div>
              <button type="submit" class="btn-primary px-5 py-2 rounded-xl text-sm font-medium">Vérifier ↵</button>
            </div>
          </form>
        ` : `
          <div class="rounded-xl p-4 space-y-3 animate-fade ${ui.writeResult.status === 'exact' ? 'chip-emerald' : ui.writeResult.status === 'close' ? 'chip-amber' : 'chip-terra'}">
            <div class="flex items-center justify-between gap-2">
              <strong class="text-sm">
                ${ui.writeResult.status === 'exact' ? '✓ Parfait ! Orthographe exacte.' : ui.writeResult.status === 'close' ? '≈ Presque ! Petite faute de frappe détectée.' : '✗ À retravailler'}
              </strong>
              <button type="button" data-speak="${esc(item.en)}" class="btn-secondary px-2 py-1 rounded-lg text-xs">🔊 Écouter</button>
            </div>
            ${ui.writeResult.userInput ? `<div class="text-xs">Votre saisie : <span class="font-mono font-semibold">${esc(ui.writeResult.userInput)}</span></div>` : ''}
            <div class="text-sm">Réponse attendue : <strong class="font-editorial text-base">${esc(target)}</strong></div>
            <p class="text-xs opacity-90 font-editorial">“${esc(item.example)}”</p>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
              ${ui.writeResult.status !== 'exact' ? `<button id="write-override-btn" type="button" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium">J’avais la bonne idée (accepter)</button>` : '<span></span>'}
              <button id="write-next-btn" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Suivant →</button>
            </div>
          </div>
        `}
      </div>
    </div>
  `;
}

function renderMatchMode() {
  const catKey = ui.quizCat;
  const bestMs = progress.quizBestMatch[catKey];
  if (ui.matchFinished) {
    const sec = (ui.matchElapsedMs / 1000).toFixed(1);
    return `
      <div class="surface-card rounded-2xl p-6 sm:p-8 max-w-xl mx-auto text-center space-y-4">
        <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold chip-emerald">Toutes les paires associées !</span>
        <h3 class="font-editorial text-3xl font-bold tabular-nums" style="color: var(--ink-main);">${sec} secondes</h3>
        <p class="text-sm" style="color: var(--ink-muted);">
          ${bestMs ? 'Record personnel sur cette catégorie : ' + (bestMs / 1000).toFixed(1) + ' s.' : 'Premier record enregistré !'}
        </p>
        <button id="match-replay-btn" type="button" class="btn-primary px-5 py-2.5 rounded-xl text-sm font-medium">Rejouer (6 nouvelles paires)</button>
      </div>
    `;
  }

  return `
    <div class="max-w-4xl mx-auto space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 px-1">
        <div class="flex items-center gap-3">
          <span class="text-xs font-medium px-3 py-1.5 rounded-full chip-navy tabular-nums">
            Chrono : <strong id="match-timer-display">${(ui.matchElapsedMs / 1000).toFixed(1)} s</strong>
          </span>
          ${bestMs ? `<span class="text-xs tabular-nums" style="color: var(--ink-muted);">Record : ${(bestMs / 1000).toFixed(1)} s</span>` : ''}
        </div>
        <span class="text-xs" style="color: var(--ink-muted);">Associez chaque expression anglaise à sa traduction (+1.5 s par erreur)</span>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        ${ui.matchTiles.map(tile => {
          const isMatched = Boolean(ui.matchMatchedIds[tile.id]);
          const isSelected = ui.matchSelected && ui.matchSelected.uid === tile.uid;
          const isWrong = ui.matchWrongPair && (ui.matchWrongPair[0] === tile.uid || ui.matchWrongPair[1] === tile.uid);
          return `
            <button type="button" data-match-uid="${tile.uid}" ${isMatched ? 'disabled' : ''} class="match-tile ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''} ${isWrong ? 'wrong' : ''} p-3.5 rounded-xl min-h-[86px] flex flex-col items-center justify-center text-center gap-1">
              <span class="text-xs uppercase tracking-wider opacity-60 font-mono">${tile.side === 'en' ? 'EN' : 'FR'}</span>
              <span class="text-xs sm:text-sm font-medium leading-snug" style="color: var(--ink-main);">${esc(tile.text)}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function bindQuizEvents(panel) {
  const catSel = document.getElementById('quiz-cat-select');
  if (catSel) {
    catSel.addEventListener('change', e => {
      ui.quizCat = e.target.value;
      initQuizSession();
      renderQuizPanel();
    });
  }
  const dirBtn = document.getElementById('quiz-dir-toggle');
  if (dirBtn) {
    dirBtn.addEventListener('click', () => {
      ui.quizDir = ui.quizDir === 'fr2en' ? 'en2fr' : 'fr2en';
      initQuizSession();
      renderQuizPanel();
    });
  }
  const restartBtn = document.getElementById('quiz-restart-btn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      initQuizSession();
      renderQuizPanel();
    });
  }
  const fallbackAll = document.getElementById('btn-quiz-fallback-all');
  if (fallbackAll) {
    fallbackAll.addEventListener('click', () => {
      ui.quizCat = 'all';
      initQuizSession();
      renderQuizPanel();
    });
  }
  panel.querySelectorAll('[data-qmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.quizMode = btn.getAttribute('data-qmode');
      initQuizSession();
      renderQuizPanel();
    });
  });

  // Speak inside quiz
  panel.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      speakEnglish(btn.getAttribute('data-speak'));
    });
  });

  // Flashcards events
  const fcCard = document.getElementById('fc-card-el');
  if (fcCard) {
    fcCard.addEventListener('click', () => {
      ui.fcFlipped = !ui.fcFlipped;
      fcCard.classList.toggle('is-flipped', ui.fcFlipped);
    });
  }
  const fcHint = document.getElementById('fc-hint-btn');
  if (fcHint) {
    fcHint.addEventListener('click', e => {
      e.stopPropagation();
      ui.fcShowHint = !ui.fcShowHint;
      renderQuizPanel();
    });
  }
  const fcSpeakFront = document.getElementById('fc-speak-front');
  if (fcSpeakFront) {
    fcSpeakFront.addEventListener('click', e => {
      e.stopPropagation();
      const c = ui.fcDeck[ui.fcIndex];
      if (c) speakEnglish(c.en);
    });
  }
  const fcSpeakBack = document.getElementById('fc-speak-back');
  if (fcSpeakBack) {
    fcSpeakBack.addEventListener('click', e => {
      e.stopPropagation();
      const c = ui.fcDeck[ui.fcIndex];
      if (c) speakEnglish(c.en);
    });
  }
  const fcKnow = document.getElementById('fc-btn-know');
  if (fcKnow) fcKnow.addEventListener('click', () => advanceFlashcard(true));
  const fcAgain = document.getElementById('fc-btn-again');
  if (fcAgain) fcAgain.addEventListener('click', () => advanceFlashcard(false));

  const fcRetryMissed = document.getElementById('fc-retry-missed');
  if (fcRetryMissed) {
    fcRetryMissed.addEventListener('click', () => {
      const missed = ui.fcMissed.slice();
      initQuizSession(missed);
      renderQuizPanel();
    });
  }
  const fcRestartAll = document.getElementById('fc-restart-all');
  if (fcRestartAll) {
    fcRestartAll.addEventListener('click', () => {
      initQuizSession();
      renderQuizPanel();
    });
  }

  // Learn QCM events
  panel.querySelectorAll('[data-learn-opt]').forEach(btn => {
    btn.addEventListener('click', () => handleLearnPick(btn.getAttribute('data-learn-opt')));
  });
  const learnNext = document.getElementById('learn-next-btn');
  if (learnNext) learnNext.addEventListener('click', advanceLearn);
  const learnRetry = document.getElementById('learn-retry-missed');
  if (learnRetry) {
    learnRetry.addEventListener('click', () => {
      const missed = ui.learnMissed.slice();
      initQuizSession(missed);
      renderQuizPanel();
    });
  }
  const learnRestart = document.getElementById('learn-restart');
  if (learnRestart) {
    learnRestart.addEventListener('click', () => {
      initQuizSession();
      renderQuizPanel();
    });
  }

  // Write mode events
  const writeForm = document.getElementById('write-answer-form');
  if (writeForm) {
    const inp = document.getElementById('write-answer-input');
    if (inp) setTimeout(() => inp.focus(), 20);
    writeForm.addEventListener('submit', e => {
      e.preventDefault();
      const item = ui.writeDeck[ui.writeIndex];
      if (!item) return;
      const val = inp ? inp.value : '';
      const target = ui.quizDir === 'fr2en' ? item.en : item.fr;
      const res = evaluateTypedAnswer(val, target);
      ui.writeResult = Object.assign({ userInput: val }, res);
      progress.quizStats.answered += 1;
      if (res.status === 'exact') {
        ui.writeCorrectCount += 1;
        progress.quizStats.correct += 1;
        progress.mastered[item.id] = true;
      }
      saveProgress();
      renderQuizPanel();
    });
  }
  const writeHintBtn = document.getElementById('write-hint-btn');
  if (writeHintBtn) {
    writeHintBtn.addEventListener('click', () => {
      ui.writeHintLevel = Math.min(2, ui.writeHintLevel + 1);
      renderQuizPanel();
    });
  }
  const writeSkipBtn = document.getElementById('write-skip-btn');
  if (writeSkipBtn) {
    writeSkipBtn.addEventListener('click', () => {
      ui.writeResult = { status: 'wrong', userInput: '' };
      renderQuizPanel();
    });
  }
  const writeOverrideBtn = document.getElementById('write-override-btn');
  if (writeOverrideBtn) {
    writeOverrideBtn.addEventListener('click', () => {
      const item = ui.writeDeck[ui.writeIndex];
      ui.writeResult.status = 'exact';
      ui.writeCorrectCount += 1;
      progress.quizStats.correct += 1;
      if (item) progress.mastered[item.id] = true;
      saveProgress();
      renderQuizPanel();
    });
  }
  const writeNextBtn = document.getElementById('write-next-btn');
  if (writeNextBtn) {
    writeNextBtn.addEventListener('click', () => {
      ui.writeIndex += 1;
      ui.writeHintLevel = 0;
      ui.writeResult = null;
      if (ui.writeIndex >= ui.writeDeck.length) ui.writeFinished = true;
      renderQuizPanel();
    });
  }
  const writeRestartBtn = document.getElementById('write-restart');
  if (writeRestartBtn) {
    writeRestartBtn.addEventListener('click', () => {
      initQuizSession();
      renderQuizPanel();
    });
  }

  // Match game events
  panel.querySelectorAll('[data-match-uid]').forEach(btn => {
    btn.addEventListener('click', () => handleMatchClick(btn.getAttribute('data-match-uid')));
  });
  const matchReplay = document.getElementById('match-replay-btn');
  if (matchReplay) {
    matchReplay.addEventListener('click', () => {
      initQuizSession();
      renderQuizPanel();
    });
  }
}

function advanceFlashcard(known) {
  const card = ui.fcDeck[ui.fcIndex];
  if (!card) return;
  if (known) {
    ui.fcKnownCount += 1;
    progress.mastered[card.id] = true;
    saveProgress();
  } else {
    ui.fcMissed.push(card);
  }
  ui.fcIndex += 1;
  ui.fcFlipped = false;
  ui.fcShowHint = false;
  if (ui.fcIndex >= ui.fcDeck.length) ui.fcFinished = true;
  renderQuizPanel();
}

function handleLearnPick(optId) {
  if (ui.learnSelected !== null) return;
  const item = ui.learnDeck[ui.learnIndex];
  if (!item) return;
  ui.learnSelected = optId;
  progress.quizStats.answered += 1;
  if (optId === item.id) {
    ui.learnCorrectCount += 1;
    ui.learnStreak += 1;
    progress.quizStats.correct += 1;
    progress.mastered[item.id] = true;
  } else {
    ui.learnStreak = 0;
    ui.learnMissed.push(item);
  }
  saveProgress();
  renderQuizPanel();
}

function advanceLearn() {
  ui.learnIndex += 1;
  ui.learnSelected = null;
  if (ui.learnIndex >= ui.learnDeck.length) {
    ui.learnFinished = true;
  } else {
    buildLearnOptions();
  }
  renderQuizPanel();
}

function handleMatchClick(uid) {
  const tile = ui.matchTiles.find(t => t.uid === uid);
  if (!tile || ui.matchMatchedIds[tile.id] || ui.matchWrongPair) return;

  if (!ui.matchSelected) {
    ui.matchSelected = tile;
    renderQuizPanel();
    return;
  }
  if (ui.matchSelected.uid === tile.uid) {
    ui.matchSelected = null;
    renderQuizPanel();
    return;
  }

  if (ui.matchSelected.id === tile.id && ui.matchSelected.side !== tile.side) {
    ui.matchMatchedIds[tile.id] = true;
    ui.matchSelected = null;
    const totalPairs = ui.matchTiles.length / 2;
    if (Object.keys(ui.matchMatchedIds).length >= totalPairs) {
      stopMatchTimer();
      ui.matchElapsedMs = (Date.now() - ui.matchStartTs) + ui.matchPenaltyMs;
      ui.matchFinished = true;
      const prev = progress.quizBestMatch[ui.quizCat];
      if (!prev || ui.matchElapsedMs < prev) {
        progress.quizBestMatch[ui.quizCat] = ui.matchElapsedMs;
        saveProgress();
      }
    }
    renderQuizPanel();
  } else {
    ui.matchPenaltyMs += 1500;
    ui.matchWrongPair = [ui.matchSelected.uid, tile.uid];
    ui.matchSelected = null;
    renderQuizPanel();
    setTimeout(() => {
      ui.matchWrongPair = null;
      renderQuizPanel();
    }, 420);
  }
}

// =========================================================================
// ONGLET 3 : THÈME FR → EN AVEC CORRECTION CHIRURGICALE DÉTAILLÉE
// =========================================================================
function getActiveTheme() {
  return TRANSLATION_EXERCISES.find(t => t.id === ui.themeId) || TRANSLATION_EXERCISES[0];
}

function stopThemeTimer() {
  if (ui.themeTimerInterval) {
    clearInterval(ui.themeTimerInterval);
    ui.themeTimerInterval = null;
  }
  ui.themeTimerRunning = false;
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function renderSentenceCorrectionHtml(sent, analysis, indexLabel) {
  return `
    <div class="surface-card rounded-2xl p-4 sm:p-6 space-y-5 animate-fade" style="border-top: 3px solid var(--ac-emerald);">
      <!-- Header Score & Verdict -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b" style="border-color: var(--line-subtle);">
        <div>
          <span class="text-xs font-semibold uppercase tracking-wide" style="color: var(--ac-emerald-ink);">Correction détaillée${indexLabel ? ' · ' + esc(indexLabel) : ''}</span>
          <p class="text-sm font-editorial mt-1" style="color: var(--ink-main);">« ${esc(sent.fr)} »</p>
        </div>
        ${analysis.hasInput ? `
          <div class="flex items-center gap-2.5 shrink-0">
            <span class="px-3 py-1.5 rounded-xl text-sm font-bold tabular-nums ${analysis.verdictTone}">${analysis.score20.toFixed(1).replace('.0', '')} / 20</span>
            <span class="text-xs px-2.5 py-1 rounded-full font-medium ${analysis.verdictTone}">${esc(analysis.verdict)}</span>
          </div>
        ` : `
          <span class="text-xs px-3 py-1.5 rounded-full font-medium chip-navy shrink-0">Mode étude du corrigé</span>
        `}
      </div>

      <!-- Live Gallicism Alerts on Student's Draft -->
      ${analysis.gallicisms.length > 0 ? `
        <div class="rounded-xl p-4 space-y-2.5 chip-terra">
          <div class="flex items-center gap-2 text-sm font-bold">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span>${analysis.gallicisms.length} piège${analysis.gallicisms.length > 1 ? 's' : ''} / gallicisme${analysis.gallicisms.length > 1 ? 's' : ''} détecté${analysis.gallicisms.length > 1 ? 's' : ''} dans votre traduction</span>
          </div>
          <ul class="space-y-2 text-xs leading-relaxed">
            ${analysis.gallicisms.map(g => `
              <li class="p-2.5 rounded-lg" style="background: var(--bg-surface); color: var(--ink-main);">
                <div class="font-semibold" style="color: var(--ac-terra-ink);">« ${esc(g.matched)} » — ${esc(g.label)}</div>
                <div class="mt-0.5"><strong>Correction :</strong> ${esc(g.fix)}</div>
                <div class="mt-0.5 opacity-80">${esc(g.why)}</div>
              </li>
            `).join('')}
          </ul>
        </div>
      ` : (analysis.hasInput ? `
        <div class="rounded-xl px-4 py-2.5 text-xs font-medium chip-emerald flex items-center gap-2">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="20 6 9 17 4 12"/></svg>
          <span>Aucun gallicisme majeur ni faute de préposition classique détecté sur votre phrase !</span>
        </div>
      ` : '')}

      <!-- Reference Translations Comparison -->
      <div class="grid grid-cols-1 ${analysis.hasInput ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-3">
        ${analysis.hasInput ? `
          <div class="surface-subtle rounded-xl p-3.5 space-y-1.5">
            <div class="text-xs font-semibold uppercase tracking-wide" style="color: var(--ink-muted);">Votre proposition</div>
            <p class="text-sm leading-relaxed" style="color: var(--ink-main);">${esc(analysis.userText)}</p>
          </div>
        ` : ''}
        <div class="rounded-xl p-3.5 space-y-1.5 chip-emerald">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold uppercase tracking-wide">Traduction de référence · 20/20</span>
            <button type="button" data-speak="${esc(sent.model)}" class="btn-secondary px-2 py-0.5 rounded text-xs" title="Écouter">🔊</button>
          </div>
          <p class="text-sm font-editorial font-medium leading-relaxed" style="color: var(--ink-main);">${esc(sent.model)}</p>
        </div>
        <div class="rounded-xl p-3.5 space-y-1.5 chip-navy">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold uppercase tracking-wide">Variante brillante · Style The Economist</span>
            <button type="button" data-speak="${esc(sent.modelC2)}" class="btn-secondary px-2 py-0.5 rounded text-xs" title="Écouter">🔊</button>
          </div>
          <p class="text-sm font-editorial font-medium leading-relaxed" style="color: var(--ink-main);">${esc(sent.modelC2)}</p>
        </div>
      </div>

      <!-- Key Checkpoints Audit -->
      ${analysis.hasInput ? `
        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs font-semibold" style="color: var(--ink-main);">
            <span>Points clés évalués par le barème (${analysis.passedCount}/${analysis.totalCp} validés)</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${analysis.cpResults.map(cp => `
              <div class="px-3 py-2 rounded-xl text-xs flex items-start gap-2 ${cp.passed ? 'chip-emerald' : 'surface-subtle'}">
                <span class="font-bold shrink-0">${cp.passed ? '✓' : '○'}</span>
                <span>${esc(cp.label)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Segment-by-Segment Surgical Dissection -->
      <div class="space-y-3 pt-1">
        <h4 class="text-sm font-bold flex items-center gap-2" style="color: var(--ink-main);">
          <span class="w-2 h-2 rounded-full" style="background: var(--ac-amber);"></span>
          <span>Dissection segment par segment — chaque détail expliqué</span>
        </h4>
        <div class="space-y-2.5">
          ${sent.segments.map((seg, idx) => `
            <div class="surface-subtle rounded-xl p-3.5 sm:p-4 space-y-2">
              <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div class="flex flex-wrap items-baseline gap-2">
                  <span class="text-xs font-mono px-1.5 py-0.5 rounded surface-card" style="color: var(--ink-muted);">#${idx + 1}</span>
                  <span class="text-sm font-medium" style="color: var(--ink-main);">« ${esc(seg.fr)} »</span>
                  <span style="color: var(--ink-muted);">→</span>
                  <strong class="font-editorial text-sm sm:text-base" style="color: var(--ac-emerald-ink);">${esc(seg.en)}</strong>
                </div>
                <button type="button" data-copy="${esc(seg.en)}" class="text-xs self-start sm:self-auto px-2 py-1 rounded-lg btn-secondary shrink-0">Copier</button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs leading-relaxed">
                <div class="p-2.5 rounded-lg" style="background: var(--bg-surface);">
                  <span class="font-semibold" style="color: var(--ac-navy-ink);">Variantes acceptées :</span>
                  <span style="color: var(--ink-main);"> ${esc(seg.variants)}</span>
                </div>
                <div class="p-2.5 rounded-lg" style="background: var(--wash-terra);">
                  <span class="font-semibold" style="color: var(--ac-terra-ink);">Piège à éviter :</span>
                  <span style="color: var(--ink-main);"> ${esc(seg.trap)}</span>
                </div>
              </div>
              <p class="text-xs leading-relaxed" style="color: var(--ink-muted);">
                <strong style="color: var(--ink-main);">Règle &amp; nuance :</strong> ${esc(seg.rule)}
              </p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function getFilteredThemes() {
  return TRANSLATION_EXERCISES.filter(t => {
    if (ui.themeFilterTopic !== 'all' && t.topic !== ui.themeFilterTopic) return false;
    if (ui.themeFilterConcours !== 'all' && !t.concours.toLowerCase().includes(ui.themeFilterConcours.toLowerCase())) return false;
    return true;
  });
}

function renderThemePanel() {
  const panel = document.getElementById('panel-theme');
  if (!panel) return;
  const ex = getActiveTheme();
  const sent = ex.sentences[ui.themeSentIdx] || ex.sentences[0];
  const draftKey = sent.id;
  const savedDraft = progress.themeDrafts[draftKey] || '';
  const activeAnalysis = ui.themeAnalysis[draftKey] || null;
  const examAnalyses = ui.themeAnalysis[ex.id + '_exam'] || null;

  const allTopics = Array.from(new Set(TRANSLATION_EXERCISES.map(t => t.topic)));
  const filteredThemes = getFilteredThemes();

  panel.innerHTML = `
    <div class="space-y-5">
      <!-- Passage Selector Strip (20 sujets filtrables) -->
      <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="font-editorial text-lg sm:text-xl font-bold" style="color: var(--ink-main);">Thème journalistique &amp; scientifique (FR → EN) · ${TRANSLATION_EXERCISES.length} sujets</h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-muted);">Traduisez en contexte puis obtenez un diagnostic personnalisé (32 détecteurs de pièges) et une dissection segment par segment.</p>
          </div>
          <!-- Mode Toggle -->
          <div class="flex items-center gap-1.5 p-1 rounded-xl surface-subtle shrink-0 self-start">
            <button type="button" data-tmode="guided" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${ui.themeMode === 'guided' ? 'btn-primary' : ''}" style="${ui.themeMode === 'guided' ? '' : 'color: var(--ink-muted);'}">Mode Guidé (phrase/phrase)</button>
            <button type="button" data-tmode="exam" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${ui.themeMode === 'exam' ? 'btn-primary' : ''}" style="${ui.themeMode === 'exam' ? '' : 'color: var(--ink-muted);'}">Mode Examen (texte entier)</button>
          </div>
        </div>

        <!-- Filter Bar: Concours + Random + Collapse Toggle -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div class="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar">
            <button type="button" data-ttopic="all" class="pill-btn ${ui.themeFilterTopic === 'all' ? 'active' : ''} shrink-0 px-2.5 py-1.5 rounded-full text-xs font-medium">Tous (${TRANSLATION_EXERCISES.length})</button>
            ${allTopics.map(tp => {
              const cnt = TRANSLATION_EXERCISES.filter(t => t.topic === tp).length;
              return `<button type="button" data-ttopic="${esc(tp)}" class="pill-btn ${ui.themeFilterTopic === tp ? 'active' : ''} shrink-0 px-2.5 py-1.5 rounded-full text-xs font-medium">${esc(tp)} (${cnt})</button>`;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <select id="theme-concours-select" aria-label="Filtrer par concours" class="field-input px-2.5 py-1.5 rounded-xl text-xs font-medium">
              <option value="all" ${ui.themeFilterConcours === 'all' ? 'selected' : ''}>Tous concours</option>
              <option value="X-ENS" ${ui.themeFilterConcours === 'X-ENS' ? 'selected' : ''}>X-ENS</option>
              <option value="Mines-Ponts" ${ui.themeFilterConcours === 'Mines-Ponts' ? 'selected' : ''}>Mines-Ponts</option>
              <option value="Centrale" ${ui.themeFilterConcours === 'Centrale' ? 'selected' : ''}>Centrale-Supélec</option>
              <option value="CCINP" ${ui.themeFilterConcours === 'CCINP' ? 'selected' : ''}>CCINP</option>
              <option value="BCPST" ${ui.themeFilterConcours === 'BCPST' ? 'selected' : ''}>BCPST</option>
            </select>
            <button id="theme-random-btn" type="button" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium">Aléatoire 🎲</button>
            <button id="theme-toggle-picker" type="button" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium">
              ${ui.themePickerOpen ? 'Réduire la liste ▴' : 'Choisir un thème (' + filteredThemes.length + ') ▾'}
            </button>
          </div>
        </div>

        ${ui.themePickerOpen ? `
          <!-- Filtered Exercises Selector Grid -->
          ${filteredThemes.length === 0 ? `
            <div class="surface-subtle rounded-xl p-4 text-center text-xs" style="color: var(--ink-muted);">
              Aucun thème ne combine ce domaine et ce concours. Essayez « Tous concours ».
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 max-h-[270px] overflow-y-auto pr-1">
              ${filteredThemes.map((t, idx) => {
                const isSel = t.id === ex.id;
                const sc = progress.themeScores[t.id];
                const globalNum = TRANSLATION_EXERCISES.findIndex(x => x.id === t.id) + 1;
                return `
                  <button type="button" data-theme-id="${t.id}" class="text-left p-2.5 rounded-xl border transition ${isSel ? 'chip-emerald' : 'surface-subtle hover:opacity-95'}" style="${isSel ? '' : 'border-color: var(--line-subtle);'}">
                    <div class="flex items-center justify-between gap-1.5 text-xs">
                      <span class="font-semibold opacity-90 truncate">#${globalNum} · ${esc(t.concours)}</span>
                      ${sc != null ? `<span class="px-1.5 py-0.5 rounded font-mono font-semibold chip-navy shrink-0">${sc}/20</span>` : `<span class="opacity-70 shrink-0">${esc(t.difficulty)}</span>`}
                    </div>
                    <div class="text-xs sm:text-sm font-semibold mt-1 leading-snug line-clamp-2" style="color: var(--ink-main);">${esc(t.title)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        ` : `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl chip-emerald text-xs">
            <span><strong>Thème actif :</strong> ${esc(ex.title)} (${esc(ex.concours)} · ${esc(ex.topic)})</span>
            <span class="opacity-80">${TRANSLATION_EXERCISES.findIndex(x => x.id === ex.id) + 1} / ${TRANSLATION_EXERCISES.length}</span>
          </div>
        `}
      </div>

      ${ui.themeMode === 'guided' ? `
        <!-- GUIDED SENTENCE-BY-SENTENCE MODE -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <!-- Left: Full Passage Context -->
          <div class="lg:col-span-5 surface-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full chip-navy">${esc(ex.concours)} · ${esc(ex.topic)}</span>
              <span class="text-xs tabular-nums" style="color: var(--ink-muted);">Phrase ${ui.themeSentIdx + 1} / ${ex.sentences.length}</span>
            </div>
            <h3 class="font-editorial text-lg font-bold" style="color: var(--ink-main);">${esc(ex.title)}</h3>
            <div class="space-y-2">
              ${ex.sentences.map((s, idx) => {
                const isCur = idx === ui.themeSentIdx;
                const done = Boolean(ui.themeAnalysis[s.id]);
                return `
                  <button type="button" data-tsent="${idx}" class="w-full text-left p-3 rounded-xl text-sm leading-relaxed transition border ${isCur ? 'chip-emerald font-medium' : 'surface-subtle'}" style="${isCur ? '' : 'border-color: transparent; color: var(--ink-muted);'}">
                    <span class="text-xs font-mono mr-1.5 opacity-75">[${idx + 1}]</span>
                    <span>${esc(s.fr)}</span>
                    ${done ? '<span class="ml-1.5 text-xs font-semibold" style="color: var(--ac-emerald-ink);">✓</span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>

            <!-- Grammar Summary for This Text -->
            <div class="pt-3 border-t space-y-2" style="border-color: var(--line-subtle);">
              <div class="text-xs font-semibold uppercase tracking-wide" style="color: var(--ac-amber-ink);">Enjeux grammaticaux du texte</div>
              <ul class="space-y-1.5 text-xs leading-relaxed" style="color: var(--ink-muted);">
                ${ex.grammarSummary.map(g => `<li class="flex items-start gap-1.5"><span style="color: var(--ac-emerald);">•</span><span>${esc(g)}</span></li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- Right: Active Sentence Translation Editor + Correction -->
          <div class="lg:col-span-7 space-y-4">
            <div class="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold uppercase tracking-wide" style="color: var(--ac-emerald-ink);">Phrase ${ui.themeSentIdx + 1} sur ${ex.sentences.length} à traduire</span>
                <button id="theme-toggle-hints" type="button" class="btn-secondary px-2.5 py-1 rounded-lg text-xs font-medium">
                  ${ui.themeShowHints ? 'Masquer les indices' : 'Coup de pouce lexical'}
                </button>
              </div>

              <p class="font-editorial text-base sm:text-lg leading-relaxed p-3.5 rounded-xl surface-subtle" style="color: var(--ink-main);">
                ${esc(sent.fr)}
              </p>

              ${ui.themeShowHints ? `
                <div class="flex flex-wrap items-center gap-1.5 animate-fade">
                  <span class="text-xs font-semibold mr-1" style="color: var(--ac-amber-ink);">Pistes utiles :</span>
                  ${sent.hints.map(h => `<span class="text-xs px-2.5 py-1 rounded-full chip-amber font-medium">${esc(h)}</span>`).join('')}
                </div>
              ` : ''}

              <div class="space-y-2">
                <div class="flex items-center justify-between text-xs" style="color: var(--ink-muted);">
                  <label for="theme-guided-input" class="font-medium">Votre traduction en anglais soutenu :</label>
                  <span id="theme-word-count" class="tabular-nums">${countWords(savedDraft)} mots</span>
                </div>
                <textarea id="theme-guided-input" rows="4" spellcheck="true" placeholder="Rédigez votre traduction anglaise ici (évitez les contractions familières)..." class="field-input w-full p-3.5 rounded-xl text-sm sm:text-base leading-relaxed resize-y">${esc(savedDraft)}</textarea>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div class="flex items-center gap-2">
                  <button id="theme-prev-sent" type="button" ${ui.themeSentIdx === 0 ? 'disabled' : ''} class="btn-secondary px-3 py-2 rounded-xl text-xs font-medium disabled:opacity-40">← Précédente</button>
                  <button id="theme-next-sent" type="button" ${ui.themeSentIdx >= ex.sentences.length - 1 ? 'disabled' : ''} class="btn-secondary px-3 py-2 rounded-xl text-xs font-medium disabled:opacity-40">Suivante →</button>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button id="theme-study-model" type="button" class="btn-secondary px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium">Voir la correction complète</button>
                  <button id="theme-check-btn" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Corriger &amp; analyser en détail</button>
                </div>
              </div>
            </div>

            ${activeAnalysis ? renderSentenceCorrectionHtml(sent, activeAnalysis, 'Phrase ' + (ui.themeSentIdx + 1)) : ''}
          </div>
        </div>
      ` : `
        <!-- EXAM FULL PARAGRAPH MODE -->
        <div class="space-y-5">
          <div class="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span class="text-xs font-semibold px-2.5 py-1 rounded-full chip-navy">${esc(ex.concours)} · Conditions d’épreuve</span>
                <h3 class="font-editorial text-xl font-bold mt-2" style="color: var(--ink-main);">${esc(ex.title)}</h3>
              </div>
              <div class="flex items-center gap-2">
                <span id="theme-exam-clock" class="px-3 py-1.5 rounded-xl surface-subtle text-sm font-mono font-semibold tabular-nums">${formatClock(ui.themeTimerSec)}</span>
                <button id="theme-timer-toggle" type="button" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium">${ui.themeTimerRunning ? 'Pause' : 'Lancer chrono'}</button>
                <button id="theme-timer-reset" type="button" class="btn-secondary px-2.5 py-1.5 rounded-xl text-xs">↺</button>
              </div>
            </div>

            <div class="surface-subtle rounded-xl p-4 font-editorial text-base leading-relaxed space-y-2" style="color: var(--ink-main);">
              ${ex.sentences.map((s, i) => `<p><span class="text-xs font-mono mr-1.5" style="color: var(--ac-emerald-ink);">[${i + 1}]</span>${esc(s.fr)}</p>`).join('')}
            </div>

            <div class="space-y-3">
              ${ex.sentences.map((s, i) => `
                <div class="space-y-1">
                  <label for="exam-sent-${s.id}" class="text-xs font-semibold flex items-center justify-between" style="color: var(--ink-muted);">
                    <span>Traduction phrase [${i + 1}]</span>
                    <span class="font-normal opacity-80">${esc(s.fr.slice(0, 62))}…</span>
                  </label>
                  <textarea id="exam-sent-${s.id}" data-exam-sent="${s.id}" rows="2" placeholder="Traduisez la phrase [${i + 1}]..." class="field-input w-full p-3 rounded-xl text-sm leading-relaxed">${esc(progress.themeDrafts[s.id] || '')}</textarea>
                </div>
              `).join('')}
            </div>

            <div class="flex justify-end gap-2 pt-2">
              <button id="theme-exam-submit" type="button" class="btn-primary px-5 py-2.5 rounded-xl text-sm font-medium">Corriger toute la copie &amp; noter sur 20</button>
            </div>
          </div>

          ${examAnalyses ? `
            <div class="space-y-4">
              <div class="surface-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4" style="border-left: 4px solid var(--ac-emerald);">
                <div>
                  <span class="text-xs font-semibold uppercase tracking-wide" style="color: var(--ac-emerald-ink);">Bilan global de votre thème</span>
                  <h4 class="font-editorial text-xl font-bold mt-0.5" style="color: var(--ink-main);">Note estimée : ${examAnalyses.avgScore} / 20</h4>
                  <p class="text-xs sm:text-sm mt-1" style="color: var(--ink-muted);">
                    ${examAnalyses.totalPassed}/${examAnalyses.totalCp} points clés validés · ${examAnalyses.totalGallicisms} alerte${examAnalyses.totalGallicisms > 1 ? 's' : ''} gallicisme/grammaire.
                  </p>
                </div>
                <button id="theme-copy-full-model" type="button" class="btn-secondary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium shrink-0">Copier le corrigé intégral</button>
              </div>
              ${ex.sentences.map((s, i) => renderSentenceCorrectionHtml(s, examAnalyses.perSentence[i], 'Phrase ' + (i + 1))).join('')}
            </div>
          ` : ''}
        </div>
      `}
    </div>
  `;

  bindThemeEvents(panel, ex, sent);
}

function bindThemeEvents(panel, ex, sent) {
  panel.querySelectorAll('[data-theme-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.themeId = btn.getAttribute('data-theme-id');
      ui.themeSentIdx = 0;
      ui.themeShowHints = false;
      renderThemePanel();
    });
  });

  panel.querySelectorAll('[data-ttopic]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.themeFilterTopic = btn.getAttribute('data-ttopic');
      ui.themePickerOpen = true;
      renderThemePanel();
    });
  });

  const concSel = document.getElementById('theme-concours-select');
  if (concSel) {
    concSel.addEventListener('change', e => {
      ui.themeFilterConcours = e.target.value;
      ui.themePickerOpen = true;
      renderThemePanel();
    });
  }

  const randBtn = document.getElementById('theme-random-btn');
  if (randBtn) {
    randBtn.addEventListener('click', () => {
      const pool = getFilteredThemes();
      const list = pool.length ? pool : TRANSLATION_EXERCISES;
      const candidates = list.length > 1 ? list.filter(t => t.id !== ui.themeId) : list;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      if (pick) {
        ui.themeId = pick.id;
        ui.themeSentIdx = 0;
        ui.themeShowHints = false;
        showToast('Thème tiré au sort : ' + pick.title);
        renderThemePanel();
      }
    });
  }

  const togglePickerBtn = document.getElementById('theme-toggle-picker');
  if (togglePickerBtn) {
    togglePickerBtn.addEventListener('click', () => {
      ui.themePickerOpen = !ui.themePickerOpen;
      renderThemePanel();
    });
  }

  panel.querySelectorAll('[data-tmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.themeMode = btn.getAttribute('data-tmode');
      renderThemePanel();
    });
  });

  panel.querySelectorAll('[data-tsent]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.themeSentIdx = parseInt(btn.getAttribute('data-tsent'), 10);
      ui.themeShowHints = false;
      renderThemePanel();
    });
  });

  const hintsBtn = document.getElementById('theme-toggle-hints');
  if (hintsBtn) {
    hintsBtn.addEventListener('click', () => {
      ui.themeShowHints = !ui.themeShowHints;
      renderThemePanel();
    });
  }

  const guidedInput = document.getElementById('theme-guided-input');
  if (guidedInput) {
    guidedInput.addEventListener('input', e => {
      progress.themeDrafts[sent.id] = e.target.value;
      const wc = document.getElementById('theme-word-count');
      if (wc) wc.textContent = countWords(e.target.value) + ' mots';
      saveProgress();
    });
  }

  const prevBtn = document.getElementById('theme-prev-sent');
  if (prevBtn) prevBtn.addEventListener('click', () => { if (ui.themeSentIdx > 0) { ui.themeSentIdx -= 1; ui.themeShowHints = false; renderThemePanel(); } });
  const nextBtn = document.getElementById('theme-next-sent');
  if (nextBtn) nextBtn.addEventListener('click', () => { if (ui.themeSentIdx < ex.sentences.length - 1) { ui.themeSentIdx += 1; ui.themeShowHints = false; renderThemePanel(); } });

  const checkBtn = document.getElementById('theme-check-btn');
  if (checkBtn) {
    checkBtn.addEventListener('click', () => {
      const val = (document.getElementById('theme-guided-input')?.value || '').trim();
      if (!val) {
        showToast('Écrivez votre traduction ou cliquez sur « Voir la correction complète ».', 'warn');
        return;
      }
      progress.themeDrafts[sent.id] = val;
      const res = analyzeSentenceTranslation(val, sent);
      ui.themeAnalysis[sent.id] = res;
      // Update best exercise score if all sentences analyzed or update average
      const scoredSents = ex.sentences.map(s => ui.themeAnalysis[s.id]).filter(a => a && a.hasInput);
      if (scoredSents.length > 0) {
        const avg = Math.round((scoredSents.reduce((acc, a) => acc + a.score20, 0) / scoredSents.length) * 2) / 2;
        progress.themeScores[ex.id] = avg;
      }
      saveProgress();
      renderThemePanel();
    });
  }

  const studyBtn = document.getElementById('theme-study-model');
  if (studyBtn) {
    studyBtn.addEventListener('click', () => {
      const val = (document.getElementById('theme-guided-input')?.value || '').trim();
      ui.themeAnalysis[sent.id] = analyzeSentenceTranslation(val, sent);
      renderThemePanel();
    });
  }

  // Exam mode listeners
  panel.querySelectorAll('[data-exam-sent]').forEach(ta => {
    ta.addEventListener('input', e => {
      progress.themeDrafts[ta.getAttribute('data-exam-sent')] = e.target.value;
      saveProgress();
    });
  });

  const timerToggle = document.getElementById('theme-timer-toggle');
  if (timerToggle) {
    timerToggle.addEventListener('click', () => {
      if (ui.themeTimerRunning) {
        stopThemeTimer();
      } else {
        ui.themeTimerRunning = true;
        ui.themeTimerInterval = setInterval(() => {
          ui.themeTimerSec += 1;
          const clk = document.getElementById('theme-exam-clock');
          if (clk) clk.textContent = formatClock(ui.themeTimerSec);
        }, 1000);
      }
      renderThemePanel();
    });
  }

  const timerReset = document.getElementById('theme-timer-reset');
  if (timerReset) {
    timerReset.addEventListener('click', () => {
      stopThemeTimer();
      ui.themeTimerSec = 0;
      renderThemePanel();
    });
  }

  const examSubmit = document.getElementById('theme-exam-submit');
  if (examSubmit) {
    examSubmit.addEventListener('click', () => {
      stopThemeTimer();
      const perSentence = ex.sentences.map(s => analyzeSentenceTranslation(progress.themeDrafts[s.id] || '', s));
      const answeredSents = perSentence.filter(a => a.hasInput);
      const avgScore = answeredSents.length > 0
        ? (Math.round((answeredSents.reduce((acc, a) => acc + a.score20, 0) / ex.sentences.length) * 2) / 2).toFixed(1).replace('.0', '')
        : '0';
      const totalPassed = perSentence.reduce((acc, a) => acc + a.passedCount, 0);
      const totalCp = perSentence.reduce((acc, a) => acc + a.totalCp, 0);
      const totalGallicisms = perSentence.reduce((acc, a) => acc + a.gallicisms.length, 0);
      ui.themeAnalysis[ex.id + '_exam'] = { avgScore, totalPassed, totalCp, totalGallicisms, perSentence };
      if (answeredSents.length > 0) {
        progress.themeScores[ex.id] = parseFloat(avgScore);
        saveProgress();
      }
      renderThemePanel();
    });
  }

  const copyFullBtn = document.getElementById('theme-copy-full-model');
  if (copyFullBtn) {
    copyFullBtn.addEventListener('click', () => {
      copyText(ex.sentences.map(s => s.model).join(' '));
    });
  }

  panel.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => speakEnglish(btn.getAttribute('data-speak')));
  });
  panel.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });
}

// =========================================================================
// ONGLET 4 : COMPRÉHENSION ÉCRITE (PRESSE ANGLO-SAXONNE & SYNTHÈSE)
// =========================================================================
function getReadingTopic(r) {
  if (r.topic) return r.topic;
  if (r.id === 'read-ai-energy') return 'Sciences & IA';
  if (r.id === 'read-15min-city') return 'Société & Villes';
  if (r.id === 'read-crispr') return 'Santé & Bioéthique';
  return 'Économie & Travail';
}

function getFilteredReadings() {
  return READING_TEXTS.filter(r => {
    if (ui.readingFilterTopic !== 'all' && getReadingTopic(r) !== ui.readingFilterTopic) return false;
    if (ui.readingFilterConcours !== 'all' && !r.concours.toLowerCase().includes(ui.readingFilterConcours.toLowerCase())) return false;
    return true;
  });
}

function getActiveReading() {
  return READING_TEXTS.find(r => r.id === ui.readingId) || READING_TEXTS[0];
}

function renderReadingPanel() {
  const panel = document.getElementById('panel-reading');
  if (!panel) return;
  const art = getActiveReading();
  const answers = ui.readingAnswers[art.id] || {};
  const isChecked = Boolean(ui.readingChecked[art.id]);
  const openDraft = ui.readingOpenDrafts[art.id] || '';
  const openChecked = Boolean(ui.readingOpenChecked[art.id]);
  const openWc = countWords(openDraft);
  const liftingHits = openChecked ? detectLifting(openDraft, art.paragraphs) : [];
  const openCrit = ui.readingOpenCriteria[art.id] || {};

  let scoreObj = 0;
  if (isChecked) {
    art.questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) scoreObj += 1;
    });
  }

  const wcTone = openWc === 0 ? 'surface-subtle' : (openWc >= art.openQuestion.minWords && openWc <= art.openQuestion.maxWords ? 'chip-emerald' : (openWc < art.openQuestion.minWords ? 'chip-amber' : 'chip-terra'));
  const allReadTopics = Array.from(new Set(READING_TEXTS.map(getReadingTopic)));
  const filteredReadings = getFilteredReadings();

  panel.innerHTML = `
    <div class="space-y-5">
      <!-- Article Selector Header (20 articles filtrables) -->
      <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="font-editorial text-lg sm:text-xl font-bold" style="color: var(--ink-main);">Compréhension écrite &amp; Presse anglo-saxonne · ${READING_TEXTS.length} articles</h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-muted);">Articles niveau The Economist / Nature / FT / Guardian avec QCM d’inférence, Vrai/Faux/Non mentionné, preuves [§X] et synthèse anti-copier-coller.</p>
          </div>
          <button id="read-goto-summaries" type="button" class="btn-secondary px-3.5 py-2 rounded-xl text-xs font-medium shrink-0 self-start flex items-center gap-1.5">
            <span>S’entraîner aux 32 Résumés</span>
            <span>→</span>
          </button>
        </div>

        <!-- Filter Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div class="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar">
            <button type="button" data-rtopic="all" class="pill-btn ${ui.readingFilterTopic === 'all' ? 'active' : ''} shrink-0 px-2.5 py-1.5 rounded-full text-xs font-medium">Tous (${READING_TEXTS.length})</button>
            ${allReadTopics.map(tp => {
              const cnt = READING_TEXTS.filter(r => getReadingTopic(r) === tp).length;
              return `<button type="button" data-rtopic="${esc(tp)}" class="pill-btn ${ui.readingFilterTopic === tp ? 'active' : ''} shrink-0 px-2.5 py-1.5 rounded-full text-xs font-medium">${esc(tp)} (${cnt})</button>`;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <select id="read-concours-select" aria-label="Filtrer par concours" class="field-input px-2.5 py-1.5 rounded-xl text-xs font-medium">
              <option value="all" ${ui.readingFilterConcours === 'all' ? 'selected' : ''}>Tous concours</option>
              <option value="X-ENS" ${ui.readingFilterConcours === 'X-ENS' ? 'selected' : ''}>X-ENS</option>
              <option value="Mines-Ponts" ${ui.readingFilterConcours === 'Mines-Ponts' ? 'selected' : ''}>Mines-Ponts</option>
              <option value="Centrale" ${ui.readingFilterConcours === 'Centrale' ? 'selected' : ''}>Centrale-Supélec</option>
              <option value="CCINP" ${ui.readingFilterConcours === 'CCINP' ? 'selected' : ''}>CCINP</option>
              <option value="BCPST" ${ui.readingFilterConcours === 'BCPST' ? 'selected' : ''}>BCPST</option>
            </select>
            <button id="read-random-btn" type="button" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium">Aléatoire 🎲</button>
            <button id="read-toggle-picker" type="button" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium">
              ${ui.readingPickerOpen ? 'Réduire la liste ▴' : 'Choisir un article (' + filteredReadings.length + ') ▾'}
            </button>
          </div>
        </div>

        ${ui.readingPickerOpen ? `
          ${filteredReadings.length === 0 ? `
            <div class="surface-subtle rounded-xl p-4 text-center text-xs" style="color: var(--ink-muted);">Aucun article ne correspond à cette combinaison. Essayez « Tous concours ».</div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 max-h-[260px] overflow-y-auto pr-1">
              ${filteredReadings.map(r => {
                const active = r.id === art.id;
                const best = progress.readingScores[r.id];
                const num = READING_TEXTS.findIndex(x => x.id === r.id) + 1;
                return `
                  <button type="button" data-read-id="${r.id}" class="text-left p-2.5 rounded-xl border transition ${active ? 'chip-emerald' : 'surface-subtle hover:opacity-95'}" style="${active ? '' : 'border-color: var(--line-subtle);'}">
                    <div class="flex items-center justify-between gap-1.5 text-xs">
                      <span class="font-semibold opacity-85 truncate">#${num} · ${esc(r.concours.split('/')[0].trim())}</span>
                      ${best != null ? `<span class="px-1.5 py-0.5 rounded font-mono font-semibold chip-navy shrink-0">${best}/5</span>` : `<span class="opacity-70 shrink-0">${esc(r.readTime)}</span>`}
                    </div>
                    <div class="text-xs sm:text-sm font-semibold mt-1 leading-snug font-editorial line-clamp-2" style="color: var(--ink-main);">${esc(r.title)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        ` : `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl chip-emerald text-xs">
            <span><strong>Article actif :</strong> ${esc(art.title)} (${esc(getReadingTopic(art))})</span>
            <span class="opacity-80">${READING_TEXTS.findIndex(x => x.id === art.id) + 1} / ${READING_TEXTS.length}</span>
          </div>
        `}
      </div>

      <!-- Split Workspace: Article Left | Questions Right -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Article Column -->
        <article class="lg:col-span-7 surface-card rounded-2xl p-5 sm:p-7 space-y-5 lg:sticky lg:top-20">
          <div class="space-y-2 pb-4 border-b" style="border-color: var(--line-subtle);">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="px-2.5 py-1 rounded-full font-medium chip-navy">${esc(art.source)}</span>
              <span style="color: var(--ink-muted);">Cible : ${esc(art.concours)}</span>
            </div>
            <h3 class="font-editorial text-2xl sm:text-3xl font-bold leading-tight" style="color: var(--ink-main);">${esc(art.title)}</h3>
            <p class="font-editorial text-sm sm:text-base italic leading-relaxed" style="color: var(--ink-muted);">${esc(art.subtitle)}</p>
          </div>

          <div class="space-y-4">
            ${art.paragraphs.map((p, idx) => {
              const isHl = ui.readingHighlightPara === idx;
              return `
                <div id="read-para-${idx}" class="para-box ${isHl ? 'evidence-active' : ''} pl-3.5 py-1.5 rounded-r-xl">
                  <p class="article-prose">
                    <span class="font-mono text-xs font-bold mr-1.5 px-1.5 py-0.5 rounded surface-subtle align-middle" style="color: var(--ac-emerald-ink);">§${idx + 1}</span>
                    ${esc(p)}
                  </p>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Collapsible Glossary -->
          <div class="pt-3 border-t" style="border-color: var(--line-subtle);">
            <button id="read-glossary-toggle" type="button" class="text-xs font-semibold flex items-center gap-1.5" style="color: var(--ac-emerald-ink);">
              <span>${ui.readingGlossaryOpen ? '▾ Masquer' : '▸ Afficher'} le lexique clé de l’article (${art.glossary.length} termes)</span>
            </button>
            ${ui.readingGlossaryOpen ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 animate-fade">
                ${art.glossary.map(g => `
                  <div class="surface-subtle rounded-lg px-3 py-2 text-xs">
                    <strong style="color: var(--ink-main);">${esc(g.term)}</strong>
                    <span style="color: var(--ink-muted);"> — ${esc(g.fr)}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </article>

        <!-- Questions Column -->
        <div class="lg:col-span-5 space-y-4">
          <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-editorial text-base sm:text-lg font-bold" style="color: var(--ink-main);">Questions d’analyse (1–5)</h4>
              ${isChecked ? `<span class="px-2.5 py-1 rounded-full text-xs font-bold tabular-nums ${scoreObj >= 4 ? 'chip-emerald' : 'chip-amber'}">${scoreObj} / ${art.questions.length}</span>` : ''}
            </div>

            <div class="space-y-4">
              ${art.questions.map((q, qIdx) => {
                const picked = answers[qIdx];
                return `
                  <div class="surface-subtle rounded-xl p-3.5 space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-semibold px-2 py-0.5 rounded chip-navy">Q${qIdx + 1} · ${esc(q.badge)}</span>
                      ${isChecked ? `
                        <button type="button" data-hl-para="${q.paraRef}" class="text-xs font-medium underline" style="color: var(--ac-amber-ink);">
                          Surligner preuve [§${q.paraRef + 1}]
                        </button>
                      ` : ''}
                    </div>
                    <p class="text-sm font-medium leading-snug" style="color: var(--ink-main);">${esc(q.prompt)}</p>
                    <div class="space-y-1.5">
                      ${q.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        let cls = 'surface-card hover:opacity-95';
                        if (isChecked) {
                          if (oIdx === q.correct) cls = 'chip-emerald font-medium';
                          else if (isPicked && oIdx !== q.correct) cls = 'chip-terra';
                          else cls = 'surface-card opacity-60';
                        } else if (isPicked) {
                          cls = 'chip-navy font-medium';
                        }
                        return `
                          <button type="button" data-rq="${qIdx}" data-ro="${oIdx}" ${isChecked ? 'disabled' : ''} class="w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm leading-snug transition ${cls}">
                            <span class="font-mono opacity-70 mr-1.5">${String.fromCharCode(65 + oIdx)}.</span>${esc(opt)}
                          </button>
                        `;
                      }).join('')}
                    </div>
                    ${isChecked ? `
                      <div class="text-xs leading-relaxed p-2.5 rounded-lg animate-fade" style="background: var(--bg-surface); color: var(--ink-muted);">
                        <strong style="color: ${picked === q.correct ? 'var(--ac-emerald-ink)' : 'var(--ac-terra-ink)'};">
                          ${picked === q.correct ? '✓ Exact — ' : '✗ Correction — '}
                        </strong>
                        ${esc(q.explanation)}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
              ${isChecked ? `
                <button id="read-reset-q" type="button" class="btn-secondary px-3.5 py-2 rounded-xl text-xs font-medium">Refaire les questions</button>
              ` : `
                <span class="text-xs" style="color: var(--ink-muted);">${Object.keys(answers).length}/${art.questions.length} répondues</span>
                <button id="read-check-all" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Corriger les 5 questions</button>
              `}
            </div>
          </div>

          <!-- Q6: Open Synthesis Question with Word Counter & Anti-Lifting -->
          <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full chip-plum">Q6 · Synthèse en vos propres mots</span>
              <span id="read-open-wc" class="text-xs font-mono font-semibold px-2.5 py-1 rounded-full tabular-nums ${wcTone}">
                ${openWc} / ${art.openQuestion.minWords}–${art.openQuestion.maxWords} mots
              </span>
            </div>
            <p class="text-sm font-medium leading-snug" style="color: var(--ink-main);">${esc(art.openQuestion.prompt)}</p>
            <textarea id="read-open-input" rows="4" placeholder="Reformulez sans recopier de segments entiers du texte (visez 35 à 55 mots)..." class="field-input w-full p-3 rounded-xl text-sm leading-relaxed">${esc(openDraft)}</textarea>

            <div class="flex items-center justify-end gap-2">
              <button id="read-open-eval" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Vérifier &amp; voir la réponse 20/20</button>
            </div>

            ${openChecked ? `
              <div class="space-y-3 pt-2 border-t animate-fade" style="border-color: var(--line-subtle);">
                ${liftingHits.length > 0 ? `
                  <div class="p-3 rounded-xl text-xs chip-terra space-y-1">
                    <strong>⚠ Alerte copier-coller (« lifting ») détectée :</strong>
                    <p>Vous avez repris mot pour mot : ${liftingHits.map(h => '« ' + esc(h) + ' »').join(', ')}. Les jurys Centrale et X-ENS sanctionnent fortement le recopiage : reformulez avec des synonymes !</p>
                  </div>
                ` : (openWc > 0 ? `
                  <div class="p-2.5 rounded-xl text-xs chip-emerald">✓ Zéro copier-coller détecté : excellente discipline de reformulation !</div>
                ` : '')}

                ${openWc > 0 && (openWc < art.openQuestion.minWords || openWc > art.openQuestion.maxWords) ? `
                  <div class="p-2.5 rounded-xl text-xs chip-amber">
                    ⚠ Respect strict des mots : vous êtes à <strong>${openWc} mots</strong> (consigne : ${art.openQuestion.minWords}–${art.openQuestion.maxWords} mots).
                  </div>
                ` : ''}

                <!-- Self-check rubric -->
                <div class="space-y-1.5">
                  <div class="text-xs font-semibold" style="color: var(--ink-main);">Auto-évaluation · Idées attendues :</div>
                  ${art.openQuestion.criteria.map((c, idx) => `
                    <label class="flex items-start gap-2 text-xs p-2 rounded-lg surface-subtle cursor-pointer">
                      <input type="checkbox" data-read-crit="${idx}" ${openCrit[idx] ? 'checked' : ''} class="mt-0.5 accent-emerald-700" />
                      <span style="color: var(--ink-main);">${esc(c)}</span>
                    </label>
                  `).join('')}
                </div>

                <!-- Model Answer -->
                <div class="p-3.5 rounded-xl chip-emerald space-y-1.5">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold uppercase tracking-wide">Réponse Modèle · 20/20</span>
                    <button type="button" data-speak="${esc(art.openQuestion.modelAnswer)}" class="btn-secondary px-2 py-0.5 rounded text-xs">🔊</button>
                  </div>
                  <p class="text-sm font-editorial leading-relaxed" style="color: var(--ink-main);">${esc(art.openQuestion.modelAnswer)}</p>
                  <p class="text-xs opacity-85">${esc(art.openQuestion.modelNote)}</p>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind Reading Events
  panel.querySelectorAll('[data-read-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.readingId = btn.getAttribute('data-read-id');
      ui.readingHighlightPara = null;
      renderReadingPanel();
    });
  });

  panel.querySelectorAll('[data-rtopic]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.readingFilterTopic = btn.getAttribute('data-rtopic');
      ui.readingPickerOpen = true;
      renderReadingPanel();
    });
  });

  const rConcSel = document.getElementById('read-concours-select');
  if (rConcSel) {
    rConcSel.addEventListener('change', e => {
      ui.readingFilterConcours = e.target.value;
      ui.readingPickerOpen = true;
      renderReadingPanel();
    });
  }

  const rRandBtn = document.getElementById('read-random-btn');
  if (rRandBtn) {
    rRandBtn.addEventListener('click', () => {
      const pool = getFilteredReadings();
      const list = pool.length ? pool : READING_TEXTS;
      const candidates = list.length > 1 ? list.filter(r => r.id !== ui.readingId) : list;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      if (pick) {
        ui.readingId = pick.id;
        ui.readingHighlightPara = null;
        showToast('Article tiré au sort : ' + pick.title);
        renderReadingPanel();
      }
    });
  }

  const rTogglePicker = document.getElementById('read-toggle-picker');
  if (rTogglePicker) {
    rTogglePicker.addEventListener('click', () => {
      ui.readingPickerOpen = !ui.readingPickerOpen;
      renderReadingPanel();
    });
  }

  const rGotoSum = document.getElementById('read-goto-summaries');
  if (rGotoSum) {
    rGotoSum.addEventListener('click', () => switchTab('summary'));
  }

  const glossBtn = document.getElementById('read-glossary-toggle');
  if (glossBtn) {
    glossBtn.addEventListener('click', () => {
      ui.readingGlossaryOpen = !ui.readingGlossaryOpen;
      renderReadingPanel();
    });
  }

  panel.querySelectorAll('[data-rq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qi = parseInt(btn.getAttribute('data-rq'), 10);
      const oi = parseInt(btn.getAttribute('data-ro'), 10);
      if (!ui.readingAnswers[art.id]) ui.readingAnswers[art.id] = {};
      ui.readingAnswers[art.id][qi] = oi;
      renderReadingPanel();
    });
  });

  const checkAllBtn = document.getElementById('read-check-all');
  if (checkAllBtn) {
    checkAllBtn.addEventListener('click', () => {
      ui.readingChecked[art.id] = true;
      const ans = ui.readingAnswers[art.id] || {};
      let sc = 0;
      art.questions.forEach((q, idx) => { if (ans[idx] === q.correct) sc += 1; });
      const prev = progress.readingScores[art.id] || 0;
      if (sc >= prev) {
        progress.readingScores[art.id] = sc;
        saveProgress();
      }
      renderReadingPanel();
    });
  }

  const resetQBtn = document.getElementById('read-reset-q');
  if (resetQBtn) {
    resetQBtn.addEventListener('click', () => {
      ui.readingAnswers[art.id] = {};
      ui.readingChecked[art.id] = false;
      ui.readingHighlightPara = null;
      renderReadingPanel();
    });
  }

  panel.querySelectorAll('[data-hl-para]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pIdx = parseInt(btn.getAttribute('data-hl-para'), 10);
      ui.readingHighlightPara = pIdx;
      renderReadingPanel();
      const el = document.getElementById('read-para-' + pIdx);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  const openInput = document.getElementById('read-open-input');
  if (openInput) {
    openInput.addEventListener('input', e => {
      ui.readingOpenDrafts[art.id] = e.target.value;
      const wc = countWords(e.target.value);
      const badge = document.getElementById('read-open-wc');
      if (badge) {
        badge.textContent = wc + ' / ' + art.openQuestion.minWords + '–' + art.openQuestion.maxWords + ' mots';
        badge.className = 'text-xs font-mono font-semibold px-2.5 py-1 rounded-full tabular-nums ' +
          (wc === 0 ? 'surface-subtle' : (wc >= art.openQuestion.minWords && wc <= art.openQuestion.maxWords ? 'chip-emerald' : (wc < art.openQuestion.minWords ? 'chip-amber' : 'chip-terra')));
      }
    });
  }

  const openEvalBtn = document.getElementById('read-open-eval');
  if (openEvalBtn) {
    openEvalBtn.addEventListener('click', () => {
      ui.readingOpenChecked[art.id] = true;
      renderReadingPanel();
    });
  }

  panel.querySelectorAll('[data-read-crit]').forEach(cb => {
    cb.addEventListener('change', e => {
      const idx = cb.getAttribute('data-read-crit');
      if (!ui.readingOpenCriteria[art.id]) ui.readingOpenCriteria[art.id] = {};
      ui.readingOpenCriteria[art.id][idx] = e.target.checked;
    });
  });

  panel.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => speakEnglish(btn.getAttribute('data-speak')));
  });
}

// =========================================================================
// ONGLET 5 : RÉSUMÉS & PRÉCIS CPGE (32 EXERCICES CALIBRÉS & ANTI-LIFTING)
// =========================================================================
function getActiveSummary() {
  return SUMMARY_EXERCISES.find(s => s.id === ui.summaryId) || SUMMARY_EXERCISES[0];
}

function getFilteredSummaries() {
  return SUMMARY_EXERCISES.filter(s => {
    if (ui.summaryFilterTopic !== 'all' && s.topic !== ui.summaryFilterTopic) return false;
    if (ui.summaryFilterConcours !== 'all' && !s.concours.toLowerCase().includes(ui.summaryFilterConcours.toLowerCase())) return false;
    return true;
  });
}

function analyzeSummary(userText, sumObj) {
  const clean = (userText || '').trim();
  const wc = countWords(clean);
  const hasInput = Boolean(clean);
  const inRange = wc >= sumObj.minWords && wc <= sumObj.maxWords;
  const lifting = hasInput ? detectLifting(clean, sumObj.paragraphs) : [];
  const gallicisms = hasInput ? detectGallicisms(clean) : [];

  // Check for forbidden personal opinion / first-person commentary in CPGE summary
  const personalHits = [];
  if (hasInput) {
    if (/\b(i\s+think|i\s+believe|in\s+my\s+opinion|in\s+my\s+view|according\s+to\s+me|personally|i\s+agree|i\s+disagree)\b/i.test(clean)) {
      personalHits.push('Intrusion d’opinion personnelle (« I think / in my opinion... ») : un résumé ou une synthèse CPGE doit rester 100% neutre et fidèle au texte !');
    }
    if (/\b(this\s+text\s+talks\s+about|the\s+author\s+talks\s+about)\b/i.test(clean)) {
      personalHits.push('Formule scolaire (« talks about ») : reformulez directement les idées ou utilisez « argues / contends / warns / highlights ».');
    }
  }

  const kpResults = sumObj.keyPoints.map(kp => ({
    label: kp.label,
    covered: hasInput ? kp.pattern.test(clean) : false
  }));
  const coveredCount = kpResults.filter(k => k.covered).length;
  const totalKp = kpResults.length;

  let score20 = 0;
  if (hasInput) {
    const kpRatio = totalKp ? coveredCount / totalKp : 0;
    let raw = kpRatio * 14 + (inRange ? 4.5 : (wc >= sumObj.minWords - 8 && wc <= sumObj.maxWords + 8 ? 2.5 : 0.5)) + 1.5;
    raw -= lifting.length * 2.5;
    raw -= personalHits.length * 2.5;
    raw -= gallicisms.length * 1.5;
    score20 = Math.max(3, Math.min(20, Math.round(raw * 2) / 2));
  }

  let verdict = 'Étude du corrigé';
  let tone = 'chip-navy';
  if (hasInput) {
    if (score20 >= 17) { verdict = 'Niveau Major · Précis irréprochable'; tone = 'chip-emerald'; }
    else if (score20 >= 13.5) { verdict = 'Solide · Quelques reformulations à affiner'; tone = 'chip-navy'; }
    else if (score20 >= 10) { verdict = 'Moyen · Surveillez mots, idées clés et lifting'; tone = 'chip-amber'; }
    else { verdict = 'À reprendre · Comparez avec le modèle 20/20'; tone = 'chip-terra'; }
  }

  return { hasInput, wc, inRange, lifting, gallicisms, personalHits, kpResults, coveredCount, totalKp, score20, verdict, tone };
}

function renderSummaryPanel() {
  const panel = document.getElementById('panel-summary');
  if (!panel) return;
  const sum = getActiveSummary();
  const allTopics = Array.from(new Set(SUMMARY_EXERCISES.map(s => s.topic)));
  const filtered = getFilteredSummaries();
  const draft = (progress.summaryDrafts && progress.summaryDrafts[sum.id]) || '';
  const wc = countWords(draft);
  const sourceWc = countWords(sum.paragraphs.join(' '));
  const analysis = ui.summaryAnalysis[sum.id] || null;
  const wcTone = wc === 0 ? 'surface-subtle' : (wc >= sum.minWords && wc <= sum.maxWords ? 'chip-emerald' : (wc < sum.minWords ? 'chip-amber' : 'chip-terra'));
  const modelWc = countWords(sum.modelSummary);

  panel.innerHTML = `
    <div class="space-y-5">
      <!-- Header & 32-Exercise Filterable Picker -->
      <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="font-editorial text-lg sm:text-xl font-bold" style="color: var(--ink-main);">Atelier Résumés &amp; Précis CPGE · ${SUMMARY_EXERCISES.length} exercices</h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-muted);">Entraînez l’esprit de synthèse exigé à Centrale, Mines-Ponts et X-ENS : respect strict du nombre de mots, zéro copier-coller (lifting), neutralité absolue et reformulation C2.</p>
          </div>
          <span class="text-xs px-3 py-1.5 rounded-full chip-plum font-medium shrink-0 self-start">
            ${Object.keys(progress.summaryScores || {}).length} / ${SUMMARY_EXERCISES.length} validés
          </span>
        </div>

        <!-- Filter Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div class="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar">
            <button type="button" data-stopic="all" class="pill-btn ${ui.summaryFilterTopic === 'all' ? 'active' : ''} shrink-0 px-2.5 py-1.5 rounded-full text-xs font-medium">Tous (${SUMMARY_EXERCISES.length})</button>
            ${allTopics.map(tp => {
              const cnt = SUMMARY_EXERCISES.filter(s => s.topic === tp).length;
              return `<button type="button" data-stopic="${esc(tp)}" class="pill-btn ${ui.summaryFilterTopic === tp ? 'active' : ''} shrink-0 px-2.5 py-1.5 rounded-full text-xs font-medium">${esc(tp)} (${cnt})</button>`;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <select id="sum-concours-select" aria-label="Filtrer par concours" class="field-input px-2.5 py-1.5 rounded-xl text-xs font-medium">
              <option value="all" ${ui.summaryFilterConcours === 'all' ? 'selected' : ''}>Tous concours</option>
              <option value="X-ENS" ${ui.summaryFilterConcours === 'X-ENS' ? 'selected' : ''}>X-ENS</option>
              <option value="Mines-Ponts" ${ui.summaryFilterConcours === 'Mines-Ponts' ? 'selected' : ''}>Mines-Ponts</option>
              <option value="Centrale" ${ui.summaryFilterConcours === 'Centrale' ? 'selected' : ''}>Centrale-Supélec</option>
              <option value="CCINP" ${ui.summaryFilterConcours === 'CCINP' ? 'selected' : ''}>CCINP</option>
              <option value="BCPST" ${ui.summaryFilterConcours === 'BCPST' ? 'selected' : ''}>BCPST</option>
            </select>
            <button id="sum-random-btn" type="button" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium">Aléatoire 🎲</button>
            <button id="sum-toggle-picker" type="button" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium">
              ${ui.summaryPickerOpen ? 'Réduire la liste ▴' : 'Choisir un résumé (' + filtered.length + ') ▾'}
            </button>
          </div>
        </div>

        ${ui.summaryPickerOpen ? `
          ${filtered.length === 0 ? `
            <div class="surface-subtle rounded-xl p-4 text-center text-xs" style="color: var(--ink-muted);">Aucun exercice pour cette combinaison. Essayez « Tous concours ».</div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 max-h-[260px] overflow-y-auto pr-1">
              ${filtered.map(s => {
                const active = s.id === sum.id;
                const best = progress.summaryScores && progress.summaryScores[s.id];
                const num = SUMMARY_EXERCISES.findIndex(x => x.id === s.id) + 1;
                return `
                  <button type="button" data-sum-id="${s.id}" class="text-left p-2.5 rounded-xl border transition ${active ? 'chip-emerald' : 'surface-subtle hover:opacity-95'}" style="${active ? '' : 'border-color: var(--line-subtle);'}">
                    <div class="flex items-center justify-between gap-1.5 text-xs">
                      <span class="font-semibold opacity-85 truncate">#${num} · ${esc(s.concours)}</span>
                      ${best != null ? `<span class="px-1.5 py-0.5 rounded font-mono font-semibold chip-navy shrink-0">${best}/20</span>` : `<span class="opacity-70 font-mono shrink-0">${s.minWords}–${s.maxWords}m</span>`}
                    </div>
                    <div class="text-xs sm:text-sm font-semibold mt-1 leading-snug font-editorial line-clamp-2" style="color: var(--ink-main);">${esc(s.title)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        ` : `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl chip-emerald text-xs">
            <span><strong>Résumé actif :</strong> ${esc(sum.title)} (${esc(sum.concours)} · cible ${sum.minWords}–${sum.maxWords} mots)</span>
            <span class="opacity-80">${SUMMARY_EXERCISES.findIndex(x => x.id === sum.id) + 1} / ${SUMMARY_EXERCISES.length}</span>
          </div>
        `}
      </div>

      <!-- Split Workspace: Source Passage Left | Summary Editor & Analysis Right -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Left: Source Article -->
        <article class="lg:col-span-6 surface-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style="border-color: var(--line-subtle);">
            <span class="text-xs px-2.5 py-1 rounded-full font-medium chip-navy">${esc(sum.source)}</span>
            <div class="flex items-center gap-2 text-xs tabular-nums" style="color: var(--ink-muted);">
              <span>Texte source : <strong>${sourceWc} mots</strong></span>
              <span>·</span>
              <span style="color: var(--ac-emerald-ink);">Cible : <strong>${sum.minWords}–${sum.maxWords} mots</strong></span>
            </div>
          </div>
          <h3 class="font-editorial text-xl sm:text-2xl font-bold leading-snug" style="color: var(--ink-main);">${esc(sum.title)}</h3>
          <div class="space-y-3.5">
            ${sum.paragraphs.map((p, idx) => `
              <p class="article-prose">
                <span class="font-mono text-xs font-bold mr-1.5 px-1.5 py-0.5 rounded surface-subtle align-middle" style="color: var(--ac-emerald-ink);">§${idx + 1}</span>
                ${esc(p)}
              </p>
            `).join('')}
          </div>

          <!-- Method Reminder -->
          <div class="surface-subtle rounded-xl p-3.5 text-xs space-y-1" style="color: var(--ink-muted);">
            <div class="font-semibold" style="color: var(--ac-amber-ink);">Règles d’or du Précis / Résumé CPGE :</div>
            <p>1. Respectez impérativement la fourchette de mots (${sum.minWords}–${sum.maxWords} mots). · 2. Reformulez intégralement (aucune suite de 5 mots recopiés). · 3. Restez strictement neutre (pas d’avis personnel ni de « I think »).</p>
          </div>
        </article>

        <!-- Right: Editor + Full Correction -->
        <div class="lg:col-span-6 space-y-4">
          <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label for="sum-draft-input" class="text-sm font-bold" style="color: var(--ink-main);">Votre résumé en anglais (${sum.minWords}–${sum.maxWords} mots)</label>
              <span id="sum-wc-badge" class="text-xs font-mono font-semibold px-3 py-1 rounded-full tabular-nums ${wcTone}">
                ${wc} / ${sum.minWords}–${sum.maxWords} mots
              </span>
            </div>

            <textarea id="sum-draft-input" rows="6" placeholder="Résumez l’essentiel du texte avec vos propres mots, en respectant la limite de ${sum.minWords} à ${sum.maxWords} mots et sans donner votre opinion personnelle..." class="field-input w-full p-3.5 rounded-xl text-sm sm:text-base leading-relaxed resize-y">${esc(draft)}</textarea>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <button id="sum-prev-btn" type="button" class="btn-secondary px-3 py-2 rounded-xl text-xs font-medium">← Précédent</button>
                <button id="sum-next-btn" type="button" class="btn-secondary px-3 py-2 rounded-xl text-xs font-medium">Suivant →</button>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button id="sum-study-btn" type="button" class="btn-secondary px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium">Étudier le corrigé 20/20</button>
                <button id="sum-check-btn" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Corriger &amp; analyser</button>
              </div>
            </div>
          </div>

          ${analysis ? `
            <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4 animate-fade" style="border-top: 3px solid var(--ac-emerald);">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style="border-color: var(--line-subtle);">
                <span class="text-xs font-bold uppercase tracking-wide" style="color: var(--ac-emerald-ink);">Rapport de correction · Résumé</span>
                ${analysis.hasInput ? `
                  <div class="flex items-center gap-2">
                    <span class="px-3 py-1 rounded-xl text-sm font-bold tabular-nums ${analysis.tone}">${analysis.score20.toFixed(1).replace('.0', '')} / 20</span>
                    <span class="text-xs px-2.5 py-1 rounded-full font-medium ${analysis.tone}">${esc(analysis.verdict)}</span>
                  </div>
                ` : `<span class="text-xs px-2.5 py-1 rounded-full chip-navy">Mode étude du modèle</span>`}
              </div>

              ${analysis.hasInput ? `
                <!-- Diagnostics Grid -->
                <div class="space-y-2.5 text-xs">
                  <div class="p-3 rounded-xl ${analysis.inRange ? 'chip-emerald' : 'chip-amber'}">
                    <strong>Calibrage des mots :</strong> ${analysis.wc} mots ${analysis.inRange ? '— Parfaitement dans la fourchette imposée (' + sum.minWords + '–' + sum.maxWords + ' mots) !' : '— Hors fourchette (' + sum.minWords + '–' + sum.maxWords + ' mots exigés). En concours, dépasser la limite coûte des points !'}
                  </div>

                  ${analysis.lifting.length > 0 ? `
                    <div class="p-3 rounded-xl chip-terra space-y-1">
                      <strong>⚠ Alerte copier-coller (« lifting ») :</strong>
                      <p>Segments repris mot pour mot : ${analysis.lifting.map(h => '« ' + esc(h) + ' »').join(', ')}. Reformulez systématiquement avec des synonymes !</p>
                    </div>
                  ` : `<div class="p-2.5 rounded-xl chip-emerald">✓ Zéro copier-coller détecté : excellente reformulation personnelle !</div>`}

                  ${analysis.personalHits.length > 0 ? `
                    <div class="p-3 rounded-xl chip-terra space-y-1">
                      <strong>⚠ Erreur de méthode (neutralité / registre) :</strong>
                      <ul class="space-y-0.5">${analysis.personalHits.map(m => '<li>• ' + esc(m) + '</li>').join('')}</ul>
                    </div>
                  ` : ''}

                  ${analysis.gallicisms.length > 0 ? `
                    <div class="p-3 rounded-xl chip-terra space-y-1">
                      <strong>⚠ Langue / gallicismes détectés (${analysis.gallicisms.length}) :</strong>
                      <ul class="space-y-1">
                        ${analysis.gallicisms.map(g => `<li>• <strong>« ${esc(g.matched)} »</strong> (${esc(g.label)}) → ${esc(g.fix)}</li>`).join('')}
                      </ul>
                    </div>
                  ` : ''}
                </div>

                <!-- Key Ideas Audit -->
                <div class="space-y-2">
                  <div class="text-xs font-bold" style="color: var(--ink-main);">Couverture des idées essentielles (${analysis.coveredCount}/${analysis.totalKp} repérées) :</div>
                  <div class="space-y-1.5">
                    ${analysis.kpResults.map(kp => `
                      <div class="p-2.5 rounded-xl text-xs flex items-start gap-2 ${kp.covered ? 'chip-emerald' : 'surface-subtle'}">
                        <span class="font-bold shrink-0">${kp.covered ? '✓' : '○'}</span>
                        <span>${esc(kp.label)}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Model Summary 20/20 -->
              <div class="p-4 rounded-xl chip-emerald space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold uppercase tracking-wide">Résumé Modèle 20/20 · ${modelWc} mots</span>
                  <div class="flex items-center gap-1.5">
                    <button type="button" data-speak="${esc(sum.modelSummary)}" class="btn-secondary px-2 py-0.5 rounded text-xs" title="Écouter">🔊</button>
                    <button type="button" data-copy="${esc(sum.modelSummary)}" class="btn-secondary px-2 py-0.5 rounded text-xs">Copier</button>
                  </div>
                </div>
                <p class="font-editorial text-sm sm:text-base leading-relaxed" style="color: var(--ink-main);">${esc(sum.modelSummary)}</p>
              </div>

              <!-- Key C2 Reformulations -->
              <div class="surface-subtle rounded-xl p-3.5 space-y-2">
                <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--ac-navy-ink);">3 Reformulations C2 à retenir (anti-lifting)</div>
                <ul class="space-y-1.5 text-xs leading-relaxed" style="color: var(--ink-main);">
                  ${sum.reformulations.map(r => `<li class="flex items-start gap-1.5"><span style="color: var(--ac-emerald);">▸</span><span>${esc(r)}</span></li>`).join('')}
                </ul>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  bindSummaryEvents(panel, sum);
}

function bindSummaryEvents(panel, sum) {
  panel.querySelectorAll('[data-sum-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.summaryId = btn.getAttribute('data-sum-id');
      renderSummaryPanel();
    });
  });

  panel.querySelectorAll('[data-stopic]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.summaryFilterTopic = btn.getAttribute('data-stopic');
      ui.summaryPickerOpen = true;
      renderSummaryPanel();
    });
  });

  const sConcSel = document.getElementById('sum-concours-select');
  if (sConcSel) {
    sConcSel.addEventListener('change', e => {
      ui.summaryFilterConcours = e.target.value;
      ui.summaryPickerOpen = true;
      renderSummaryPanel();
    });
  }

  const sRandBtn = document.getElementById('sum-random-btn');
  if (sRandBtn) {
    sRandBtn.addEventListener('click', () => {
      const pool = getFilteredSummaries();
      const list = pool.length ? pool : SUMMARY_EXERCISES;
      const candidates = list.length > 1 ? list.filter(s => s.id !== ui.summaryId) : list;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      if (pick) {
        ui.summaryId = pick.id;
        showToast('Résumé tiré au sort : ' + pick.title);
        renderSummaryPanel();
      }
    });
  }

  const sTogglePicker = document.getElementById('sum-toggle-picker');
  if (sTogglePicker) {
    sTogglePicker.addEventListener('click', () => {
      ui.summaryPickerOpen = !ui.summaryPickerOpen;
      renderSummaryPanel();
    });
  }

  const draftInput = document.getElementById('sum-draft-input');
  if (draftInput) {
    draftInput.addEventListener('input', e => {
      if (!progress.summaryDrafts) progress.summaryDrafts = {};
      progress.summaryDrafts[sum.id] = e.target.value;
      const wc = countWords(e.target.value);
      const badge = document.getElementById('sum-wc-badge');
      if (badge) {
        badge.textContent = wc + ' / ' + sum.minWords + '–' + sum.maxWords + ' mots';
        badge.className = 'text-xs font-mono font-semibold px-3 py-1 rounded-full tabular-nums ' +
          (wc === 0 ? 'surface-subtle' : (wc >= sum.minWords && wc <= sum.maxWords ? 'chip-emerald' : (wc < sum.minWords ? 'chip-amber' : 'chip-terra')));
      }
      saveProgress();
    });
  }

  const prevBtn = document.getElementById('sum-prev-btn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const idx = SUMMARY_EXERCISES.findIndex(x => x.id === sum.id);
      const nextIdx = (idx - 1 + SUMMARY_EXERCISES.length) % SUMMARY_EXERCISES.length;
      ui.summaryId = SUMMARY_EXERCISES[nextIdx].id;
      renderSummaryPanel();
    });
  }

  const nextBtn = document.getElementById('sum-next-btn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const idx = SUMMARY_EXERCISES.findIndex(x => x.id === sum.id);
      const nextIdx = (idx + 1) % SUMMARY_EXERCISES.length;
      ui.summaryId = SUMMARY_EXERCISES[nextIdx].id;
      renderSummaryPanel();
    });
  }

  const checkBtn = document.getElementById('sum-check-btn');
  if (checkBtn) {
    checkBtn.addEventListener('click', () => {
      const val = (document.getElementById('sum-draft-input')?.value || '').trim();
      if (!val) {
        showToast('Rédigez votre résumé ou cliquez sur « Étudier le corrigé 20/20 ».', 'warn');
        return;
      }
      if (!progress.summaryDrafts) progress.summaryDrafts = {};
      if (!progress.summaryScores) progress.summaryScores = {};
      progress.summaryDrafts[sum.id] = val;
      const res = analyzeSummary(val, sum);
      ui.summaryAnalysis[sum.id] = res;
      const prev = progress.summaryScores[sum.id] || 0;
      if (res.score20 >= prev) progress.summaryScores[sum.id] = res.score20;
      saveProgress();
      renderSummaryPanel();
    });
  }

  const studyBtn = document.getElementById('sum-study-btn');
  if (studyBtn) {
    studyBtn.addEventListener('click', () => {
      const val = (document.getElementById('sum-draft-input')?.value || '').trim();
      ui.summaryAnalysis[sum.id] = analyzeSummary(val, sum);
      renderSummaryPanel();
    });
  }

  panel.querySelectorAll('[data-speak]').forEach(btn => {
    btn.addEventListener('click', () => speakEnglish(btn.getAttribute('data-speak')));
  });
  panel.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });
}

// =========================================================================
// ONGLET 6 : ATELIER RÉDACTION & ESSAI (ACCROCHES · INTROS · PEEL · OUTILS)
// =========================================================================
function renderWritingPanel() {
  const panel = document.getElementById('panel-writing');
  if (!panel) return;

  const subTabs = [
    { id: 'hooks',   label: 'Phrases d’accroche', desc: 'Hooks 19/20 & labo live' },
    { id: 'intro',   label: 'Introduction A-C-P-A', desc: 'Puzzle + Studio guidé' },
    { id: 'style',   label: 'Transitions & PEEL', desc: 'Bannir le franglais de copie' },
    { id: 'toolbox', label: 'Boîte à outils C2', desc: '34 phrases + guide concours' }
  ];

  let contentHtml = '';
  if (ui.writingSub === 'hooks') contentHtml = renderHooksWorkshop();
  else if (ui.writingSub === 'intro') contentHtml = renderIntroWorkshop();
  else if (ui.writingSub === 'style') contentHtml = renderStyleWorkshop();
  else contentHtml = renderToolboxWorkshop();

  panel.innerHTML = `
    <div class="space-y-5">
      <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div>
          <h2 class="font-editorial text-lg sm:text-xl font-bold" style="color: var(--ink-main);">Atelier de Rédaction &amp; Méthodologie d’Essai</h2>
          <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-muted);">Les 5 premières lignes de votre copie décident si le jury vous place dans le paquet 16–20/20. Entraînez chaque brique avec analyse en direct.</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
          ${subTabs.map(t => `
            <button type="button" data-wsub="${t.id}" class="text-left p-3 rounded-xl border transition ${ui.writingSub === t.id ? 'chip-emerald' : 'surface-subtle'}" style="${ui.writingSub === t.id ? '' : 'border-color: var(--line-subtle);'}">
              <div class="text-xs sm:text-sm font-semibold">${t.label}</div>
              <div class="text-xs opacity-80 mt-0.5 hidden sm:block">${t.desc}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <div id="writing-stage">${contentHtml}</div>
    </div>
  `;

  bindWritingEvents(panel);
}

function renderHooksWorkshop() {
  const ch = WRITING_DATA.hookChallenges[ui.hookIdx] || WRITING_DATA.hookChallenges[0];
  const picked = ui.hookPicked[ch.id];
  const draft = ui.hookDrafts[ch.id] || '';
  const analysis = ui.hookAnalysis[ch.id] || null;

  return `
    <div class="space-y-5">
      <!-- Golden Rule Strip -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="surface-card rounded-2xl p-4 space-y-2" style="border-left: 3px solid var(--ac-emerald);">
          <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--ac-emerald-ink);">5 Accroches qui rapportent 18–20/20</div>
          <ul class="text-xs space-y-1 leading-relaxed" style="color: var(--ink-muted);">
            <li><strong style="color: var(--ink-main);">1. Le Paradoxe</strong> — opposer deux faits réels qui créent une tension immédiate.</li>
            <li><strong style="color: var(--ink-main);">2. Le Fait d’actualité daté</strong> — ex: fermeture nucléaire allemande (2023), EU AI Act.</li>
            <li><strong style="color: var(--ink-main);">3. La Référence anglo-saxonne</strong> — Keynes (1930), Mary Shelley, Neil Postman, Popper.</li>
            <li><strong style="color: var(--ink-main);">4. Le Chiffre frappant</strong> — ordre de grandeur précis qui prouve votre culture.</li>
            <li><strong style="color: var(--ink-main);">5. Le Contraste chronologique</strong> — hier célébré, aujourd’hui contesté.</li>
          </ul>
        </div>
        <div class="surface-card rounded-2xl p-4 space-y-2" style="border-left: 3px solid var(--ac-terra);">
          <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--ac-terra-ink);">5 Clichés éliminatoires (à bannir !)</div>
          <ul class="text-xs space-y-1 leading-relaxed" style="color: var(--ink-muted);">
            <li>✗ <em>« Nowadays, ... is a very big problem in our modern society. »</em></li>
            <li>✗ <em>« Since the dawn of time / Since the beginning of humanity... »</em></li>
            <li>✗ <em>« Everyone knows that... »</em> (lieu commun anti-académique)</li>
            <li>✗ <em>« More and more people talk about... »</em> (vague et scolaire)</li>
            <li>✗ Recopier la question du sujet mot pour mot dès la première phrase.</li>
          </ul>
        </div>
      </div>

      <!-- Subject Selector Pills -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
        ${WRITING_DATA.hookChallenges.map((item, idx) => `
          <button type="button" data-hk-idx="${idx}" class="pill-btn ${idx === ui.hookIdx ? 'active' : ''} shrink-0 px-3.5 py-2 rounded-xl text-xs font-medium">
            Sujet ${idx + 1} · ${esc(item.concours)}
          </button>
        `).join('')}
      </div>

      <!-- Exercise 1: Spot the 19/20 Hook -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="space-y-1">
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full chip-navy">Défi 1 · Identifier l’accroche niveau Major</span>
          <h3 class="font-editorial text-lg sm:text-xl font-bold pt-1" style="color: var(--ink-main);">Sujet : “${esc(ch.topic)}”</h3>
          <p class="text-xs" style="color: var(--ink-muted);">Comparez ces 3 accroches et sélectionnez celle que le jury placerait immédiatement en tête de pile :</p>
        </div>

        <div class="space-y-3">
          ${ch.choices.map((opt, idx) => {
            const isRevealed = picked !== undefined;
            const isUserPick = picked === idx;
            let boxCls = 'surface-subtle hover:opacity-95';
            if (isRevealed) {
              if (opt.isBest) boxCls = 'chip-emerald';
              else if (isUserPick) boxCls = 'chip-terra';
              else boxCls = 'surface-subtle opacity-80';
            }
            return `
              <button type="button" data-hk-pick="${idx}" ${isRevealed ? 'disabled' : ''} class="w-full text-left p-4 rounded-xl border transition space-y-2 ${boxCls}" style="${isRevealed ? '' : 'border-color: var(--line-subtle);'}">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-mono font-semibold opacity-75">Proposition ${String.fromCharCode(65 + idx)}</span>
                  ${isRevealed ? `<span class="text-xs font-bold px-2 py-0.5 rounded-md ${opt.isBest ? 'chip-emerald' : 'chip-amber'}">${esc(opt.tier)}</span>` : ''}
                </div>
                <p class="font-editorial text-sm sm:text-base leading-relaxed" style="color: var(--ink-main);">“${esc(opt.text)}”</p>
                ${isRevealed ? `<p class="text-xs leading-relaxed pt-1 border-t" style="border-color: var(--line-subtle); color: var(--ink-main);"><strong>Verdict jury :</strong> ${esc(opt.verdict)}</p>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Exercise 2: Live Hook Forge -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full chip-plum">Défi 2 · Forgez votre propre phrase d’accroche</span>
            <p class="text-xs mt-1.5" style="color: var(--ink-muted);">Rédigez une accroche de 18 à 38 mots sur ce sujet (en anglais), puis lancez notre analyseur anti-clichés &amp; niveau C2.</p>
          </div>
          <span id="hook-wc" class="text-xs font-mono font-semibold px-2.5 py-1 rounded-full surface-subtle tabular-nums self-start">${countWords(draft)} mots</span>
        </div>

        <textarea id="hook-draft-input" rows="3" placeholder="Ex: Rarely in the history of... / When in 2023... / In 1930, Keynes famously predicted..." class="field-input w-full p-3.5 rounded-xl text-sm sm:text-base leading-relaxed">${esc(draft)}</textarea>

        <div class="flex flex-wrap items-center justify-end gap-2">
          <button id="hook-analyze-btn" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Analyser mon accroche &amp; voir 3 modèles 20/20</button>
        </div>

        ${analysis ? `
          <div class="space-y-4 pt-3 border-t animate-fade" style="border-color: var(--line-subtle);">
            ${draft.trim() ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div class="rounded-xl p-3.5 space-y-2 chip-emerald">
                  <div class="flex items-center justify-between">
                    <strong class="text-xs uppercase tracking-wide">Points forts détectés</strong>
                    <span class="text-xs font-bold font-mono px-2 py-0.5 rounded surface-card" style="color: var(--ac-emerald-ink);">Style ~${analysis.grade}/20</span>
                  </div>
                  ${analysis.strengths.length > 0
                    ? `<ul class="text-xs space-y-1">${analysis.strengths.map(s => `<li>✓ ${esc(s)}</li>`).join('')}</ul>`
                    : `<p class="text-xs opacity-80">Ajoutez un contraste (while/yet), un fait précis ou un terme C2 pour muscler votre phrase.</p>`}
                </div>
                <div class="rounded-xl p-3.5 space-y-2 ${analysis.issues.length > 0 ? 'chip-terra' : 'surface-subtle'}">
                  <strong class="text-xs uppercase tracking-wide">Points à corriger / affiner</strong>
                  ${analysis.issues.length > 0
                    ? `<ul class="text-xs space-y-1">${analysis.issues.map(i => `<li>⚠ ${esc(i)}</li>`).join('')}</ul>`
                    : `<p class="text-xs" style="color: var(--ac-emerald-ink);">✓ Aucun cliché scolaire ni contraction détecté !</p>`}
                </div>
              </div>
            ` : ''}

            <div class="space-y-2.5">
              <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--ac-navy-ink);">3 Accroches Modèles 20/20 sur ce sujet</div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                ${ch.models.map(m => `
                  <div class="surface-subtle rounded-xl p-3.5 space-y-1.5 flex flex-col justify-between">
                    <div class="space-y-1.5">
                      <span class="text-xs font-semibold px-2 py-0.5 rounded chip-navy">${esc(m.strategy)}</span>
                      <p class="font-editorial text-sm leading-relaxed" style="color: var(--ink-main);">“${esc(m.text)}”</p>
                    </div>
                    <button type="button" data-copy="${esc(m.text)}" class="text-xs self-end underline mt-2" style="color: var(--ac-emerald-ink);">Copier</button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderIntroWorkshop() {
  const pz = WRITING_DATA.introPuzzles[ui.puzzleIdx] || WRITING_DATA.introPuzzles[0];
  const pzSel = ui.puzzleSelection[pz.id] || {};
  const pzChecked = Boolean(ui.puzzleChecked[pz.id]);
  // Deterministic display shuffle per puzzle so order isn't 1-2-3-4-0
  const pzOrderMap = [2, 4, 0, 3, 1];
  const displayBlocks = pzOrderMap.map(i => pz.blocks[i]);

  const prompt = WRITING_DATA.introPrompts[ui.introPromptIdx] || WRITING_DATA.introPrompts[0];
  const draftObj = progress.introDrafts[prompt.id] || { hook: '', stakes: '', thesis: '', plan: '' };
  const assembled = [draftObj.hook, draftObj.stakes, draftObj.thesis, draftObj.plan].map(s => (s || '').trim()).filter(Boolean).join(' ');
  const totalWc = countWords(assembled);
  const wcCls = totalWc === 0 ? 'surface-subtle' : (totalWc >= 70 && totalWc <= 115 ? 'chip-emerald' : 'chip-amber');

  return `
    <div class="space-y-6">
      <!-- PART A: INTERACTIVE A-C-P-A INTRO PUZZLE -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full chip-amber">Exercice 1 · Puzzle d’Introduction (Méthode A-C-P-A)</span>
            <h3 class="font-editorial text-lg font-bold mt-1.5" style="color: var(--ink-main);">Sujet : “${esc(pz.topic)}”</h3>
            <p class="text-xs mt-0.5" style="color: var(--ink-muted);">Attribuez à chaque phrase son rôle exact (1. Accroche · 2. Enjeux · 3. Problématique · 4. Annonce de plan) et repérez l’intrus à éliminer.</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${WRITING_DATA.introPuzzles.map((p, i) => `
              <button type="button" data-pz-idx="${i}" class="pill-btn ${i === ui.puzzleIdx ? 'active' : ''} px-2.5 py-1.5 rounded-lg text-xs font-medium">Puzzle ${i + 1}</button>
            `).join('')}
          </div>
        </div>

        <div class="space-y-2.5">
          ${displayBlocks.map(b => {
            const chosen = pzSel[b.id] != null ? String(pzSel[b.id]) : '';
            const isCorrect = pzChecked && String(b.order) === chosen;
            const isWrong = pzChecked && String(b.order) !== chosen;
            return `
              <div class="p-3.5 rounded-xl border space-y-2 ${isCorrect ? 'chip-emerald' : isWrong ? 'chip-terra' : 'surface-subtle'}" style="${isCorrect || isWrong ? '' : 'border-color: var(--line-subtle);'}">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p class="font-editorial text-sm leading-relaxed flex-1" style="color: var(--ink-main);">“${esc(b.text)}”</p>
                  <select data-pz-block="${b.id}" ${pzChecked ? 'disabled' : ''} class="field-input px-2.5 py-1.5 rounded-lg text-xs font-medium shrink-0">
                    <option value="">— Choisir le rôle —</option>
                    <option value="1" ${chosen === '1' ? 'selected' : ''}>1. Accroche (Hook)</option>
                    <option value="2" ${chosen === '2' ? 'selected' : ''}>2. Enjeux &amp; Contexte</option>
                    <option value="3" ${chosen === '3' ? 'selected' : ''}>3. Problématique</option>
                    <option value="4" ${chosen === '4' ? 'selected' : ''}>4. Annonce de plan</option>
                    <option value="0" ${chosen === '0' ? 'selected' : ''}>✗ INTRUS (à éliminer)</option>
                  </select>
                </div>
                ${pzChecked ? `
                  <div class="text-xs font-medium">
                    ${isCorrect ? '✓ Exact : ' : '✗ Rôle exact : '}<strong>${esc(b.role)}</strong>
                    ${b.flaw ? `<span class="block mt-0.5 font-normal opacity-90">Pourquoi l’éliminer : ${esc(b.flaw)}</span>` : ''}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex justify-end gap-2">
          ${pzChecked
            ? `<button id="pz-reset-btn" type="button" class="btn-secondary px-4 py-2 rounded-xl text-xs font-medium">Réessayer ce puzzle</button>`
            : `<button id="pz-check-btn" type="button" class="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">Vérifier mon assemblage</button>`}
        </div>
      </div>

      <!-- PART B: GUIDED FULL A-C-P-A INTRODUCTION STUDIO -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full chip-emerald">Exercice 2 · Studio guidé d’Introduction complète</span>
            <h3 class="font-editorial text-lg sm:text-xl font-bold mt-1.5" style="color: var(--ink-main);">Rédigez une introduction 18–20/20 étape par étape</h3>
          </div>
          <span id="intro-total-wc" class="text-xs font-mono font-semibold px-3 py-1.5 rounded-full tabular-nums self-start ${wcCls}">${totalWc} mots (cible 70–110)</span>
        </div>

        <!-- 5 Annales Topics -->
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
          ${WRITING_DATA.introPrompts.map((ip, idx) => `
            <button type="button" data-ip-idx="${idx}" class="pill-btn ${idx === ui.introPromptIdx ? 'active' : ''} shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium">
              Annale ${idx + 1} · ${esc(ip.concours)}
            </button>
          `).join('')}
        </div>

        <div class="p-3.5 rounded-xl surface-subtle font-editorial text-base font-semibold" style="color: var(--ink-main);">
          Sujet (${esc(prompt.concours)}) : “${esc(prompt.topic)}”
        </div>

        <!-- 4 Structured Fields -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${[
            { key: 'hook',   title: '1. Accroche (Hook)',               chip: 'chip-emerald', hint: 'Fait daté, paradoxe ou référence précise (18–35 mots).' },
            { key: 'stakes', title: '2. Contextualisation & Enjeux',    chip: 'chip-navy',    hint: 'Montrez pourquoi le débat divise aujourd’hui (20–35 mots).' },
            { key: 'thesis', title: '3. Problématique',                 chip: 'chip-amber',   hint: 'Question ciselée ou tension centrale (« To what extent... »).' },
            { key: 'plan',   title: '4. Annonce de plan & Thèse',       chip: 'chip-plum',    hint: 'Fluide et problématisée — bannissez « In a first part » !' }
          ].map(step => `
            <div class="surface-subtle rounded-xl p-3.5 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold px-2 py-0.5 rounded ${step.chip}">${step.title}</span>
                <span class="text-xs tabular-nums" style="color: var(--ink-muted);" id="wc-${step.key}">${countWords(draftObj[step.key])} mots</span>
              </div>
              <p class="text-xs" style="color: var(--ink-muted);">${step.hint}</p>
              <textarea id="intro-field-${step.key}" data-intro-field="${step.key}" rows="3" placeholder="Rédigez cette étape ou cliquez sur une amorce ci-dessous..." class="field-input w-full p-2.5 rounded-lg text-sm leading-relaxed">${esc(draftObj[step.key] || '')}</textarea>
              <div class="flex flex-wrap gap-1.5 pt-0.5">
                ${prompt.starters[step.key].map(st => `
                  <button type="button" data-insert-field="${step.key}" data-insert-text="${esc(st)}" class="text-xs px-2 py-1 rounded-md btn-secondary hover:opacity-90 text-left truncate max-w-full" title="Cliquer pour insérer cette amorce">
                    + ${esc(st.slice(0, 44))}${st.length > 44 ? '…' : ''}
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Live Assembled Preview -->
        <div class="rounded-xl p-4 space-y-2" style="background: var(--bg-subtle); border: 1px dashed var(--line-strong);">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold uppercase tracking-wide" style="color: var(--ink-muted);">Aperçu fluide de votre introduction sur copie</span>
            ${assembled ? `<button id="intro-copy-draft" type="button" class="text-xs underline font-medium" style="color: var(--ac-emerald-ink);">Copier mon intro</button>` : ''}
          </div>
          <p id="intro-live-preview" class="font-editorial text-sm sm:text-base leading-relaxed" style="color: var(--ink-main);">
            ${assembled ? esc(assembled) : '<span style="color: var(--ink-muted); font-style: italic;">Votre paragraphe d’introduction s’assemblera ici en temps réel au fil de votre rédaction...</span>'}
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <button id="intro-toggle-model" type="button" class="btn-secondary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">
            ${ui.introShowModel ? 'Masquer l’intro modèle 20/20' : 'Voir l’introduction modèle 20/20 annotée'}
          </button>
          <button id="intro-analyze-btn" type="button" class="btn-primary px-5 py-2 rounded-xl text-xs sm:text-sm font-medium">Analyser mon introduction</button>
        </div>

        ${ui.introAnalysis ? `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 animate-fade">
            <div class="p-4 rounded-xl chip-emerald space-y-2">
              <div class="flex items-center justify-between">
                <strong class="text-xs uppercase tracking-wide">Points forts de votre copie</strong>
                <span class="text-xs font-mono font-bold px-2 py-0.5 rounded surface-card" style="color: var(--ac-emerald-ink);">~${ui.introAnalysis.grade}/20</span>
              </div>
              ${ui.introAnalysis.strengths.length > 0
                ? `<ul class="text-xs space-y-1">${ui.introAnalysis.strengths.map(s => `<li>✓ ${esc(s)}</li>`).join('')}</ul>`
                : `<p class="text-xs opacity-85">Complétez les 4 briques en intégrant des connecteurs de nuance et un lexique C1/C2.</p>`}
            </div>
            <div class="p-4 rounded-xl ${ui.introAnalysis.issues.length > 0 ? 'chip-terra' : 'surface-subtle'} space-y-2">
              <strong class="text-xs uppercase tracking-wide">Diagnostics &amp; pistes d’amélioration</strong>
              ${ui.introAnalysis.issues.length > 0
                ? `<ul class="text-xs space-y-1">${ui.introAnalysis.issues.map(i => `<li>⚠ ${esc(i)}</li>`).join('')}</ul>`
                : `<p class="text-xs" style="color: var(--ac-emerald-ink);">✓ Introduction rigoureuse : aucun cliché, aucune contraction ni gallicisme détecté !</p>`}
            </div>
          </div>
        ` : ''}

        ${ui.introShowModel ? `
          <div class="surface-subtle rounded-2xl p-4 sm:p-5 space-y-3 animate-fade">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wide" style="color: var(--ac-emerald-ink);">Introduction Modèle 20/20 — Anatomie colorée</span>
              <div class="flex flex-wrap items-center gap-1.5 text-xs">
                <span class="seg-hook">Accroche</span>
                <span class="seg-stakes">Enjeux</span>
                <span class="seg-thesis">Problématique</span>
                <span class="seg-plan">Annonce</span>
              </div>
            </div>
            <p class="font-editorial text-sm sm:text-base leading-loose">
              <span class="seg-hook">${esc(prompt.model.hook)}</span>
              <span class="seg-stakes">${esc(prompt.model.stakes)}</span>
              <span class="seg-thesis">${esc(prompt.model.thesis)}</span>
              <span class="seg-plan">${esc(prompt.model.plan)}</span>
            </p>
            <p class="text-xs leading-relaxed" style="color: var(--ink-muted);">
              <strong style="color: var(--ink-main);">Commentaire du correcteur :</strong> ${esc(prompt.model.commentary)}
            </p>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderStyleWorkshop() {
  return `
    <div class="space-y-6">
      <!-- Upgrade Franglais to C2 Drills -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full chip-terra">Défi Anti-Franglais · 8 transformations 10/20 → 19/20</span>
          <h3 class="font-editorial text-lg sm:text-xl font-bold mt-1.5" style="color: var(--ink-main);">Remplacez les tournures scolaires par un style de major</h3>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          ${WRITING_DATA.styleUpgrades.map(up => {
            const picked = ui.stylePicked[up.id];
            const revealed = picked !== undefined;
            return `
              <div class="surface-subtle rounded-xl p-4 space-y-3 flex flex-col justify-between">
                <div class="space-y-2.5">
                  <span class="text-xs font-semibold px-2 py-0.5 rounded chip-navy">${esc(up.category)}</span>
                  <div class="p-2.5 rounded-lg chip-terra text-xs sm:text-sm">
                    <div class="font-semibold mb-0.5">✗ Copie moyenne (10/20) :</div>
                    <p class="italic">“${esc(up.weak)}”</p>
                  </div>
                  <div class="space-y-1.5">
                    ${up.options.map((opt, oIdx) => {
                      let cls = 'surface-card hover:opacity-95';
                      if (revealed) {
                        if (oIdx === up.correct) cls = 'chip-emerald font-medium';
                        else if (picked === oIdx) cls = 'chip-terra';
                        else cls = 'surface-card opacity-55';
                      }
                      return `
                        <button type="button" data-up-id="${up.id}" data-up-opt="${oIdx}" ${revealed ? 'disabled' : ''} class="w-full text-left p-2.5 rounded-lg text-xs sm:text-sm leading-snug transition ${cls}">
                          ${esc(opt)}
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
                ${revealed ? `
                  <div class="text-xs space-y-1.5 pt-2 border-t animate-fade" style="border-color: var(--line-subtle);">
                    <p style="color: var(--ink-muted);"><strong style="color: var(--ac-terra-ink);">Pourquoi la phrase initiale plombe la note :</strong> ${esc(up.flaw)}</p>
                    <div class="p-2.5 rounded-lg" style="background: var(--bg-surface);">
                      <div class="font-semibold mb-1" style="color: var(--ac-emerald-ink);">Autres variantes C2 prêtes à l’emploi :</div>
                      <ul class="space-y-1 font-editorial" style="color: var(--ink-main);">
                        ${up.alternatives.map(a => `<li>• ${esc(a)}</li>`).join('')}
                      </ul>
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- PEEL Paragraph Workshop -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full chip-plum">Méthode PEEL · Point · Explanation · Example · Link</span>
          <h3 class="font-editorial text-lg sm:text-xl font-bold mt-1.5" style="color: var(--ink-main);">Musclez vos paragraphes argumentatifs avec des exemples précis</h3>
          <p class="text-xs mt-0.5" style="color: var(--ink-muted);">Un paragraphe de major n’affirme jamais dans le vide : il ancre chaque idée dans un fait précis du monde anglophone ou européen.</p>
        </div>

        <div class="space-y-4">
          ${WRITING_DATA.peelDrills.map((dr, idx) => {
            const picked = ui.peelPicked[dr.id];
            const revealed = picked !== undefined;
            return `
              <div class="surface-subtle rounded-xl p-4 sm:p-5 space-y-3">
                <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--ac-navy-ink);">Atelier PEEL #${idx + 1} · ${esc(dr.topic)}</div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                  <div class="p-3 rounded-lg surface-card"><strong class="text-xs block mb-1" style="color: var(--ac-emerald-ink);">P — Point (Idée directrice)</strong><span class="font-editorial">${esc(dr.point)}</span></div>
                  <div class="p-3 rounded-lg surface-card"><strong class="text-xs block mb-1" style="color: var(--ac-navy-ink);">E — Explanation (Mécanisme)</strong><span class="font-editorial">${esc(dr.explanation)}</span></div>
                </div>
                <div class="space-y-2">
                  <div class="text-xs font-semibold" style="color: var(--ac-amber-ink);">${esc(dr.exampleQuestion)}</div>
                  ${dr.exampleOptions.map((opt, oIdx) => {
                    let cls = 'surface-card hover:opacity-95';
                    if (revealed) {
                      if (oIdx === dr.correctExample) cls = 'chip-emerald font-medium';
                      else if (picked === oIdx) cls = 'chip-terra';
                      else cls = 'surface-card opacity-55';
                    }
                    return `
                      <button type="button" data-peel-id="${dr.id}" data-peel-opt="${oIdx}" ${revealed ? 'disabled' : ''} class="w-full text-left p-3 rounded-lg text-xs sm:text-sm font-editorial leading-relaxed transition ${cls}">
                        ${esc(opt)}
                      </button>
                    `;
                  }).join('')}
                </div>
                ${revealed ? `
                  <div class="p-3 rounded-lg chip-plum text-xs sm:text-sm animate-fade">
                    <strong class="text-xs block mb-1">L — Link (Phrase conclusive &amp; transition)</strong>
                    <span class="font-editorial" style="color: var(--ink-main);">${esc(dr.link)}</span>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderToolboxWorkshop() {
  const fns = Array.from(new Set(WRITING_DATA.phrasebank.map(p => p.fn)));
  const filtered = ui.phraseFilter === 'all'
    ? WRITING_DATA.phrasebank
    : WRITING_DATA.phrasebank.filter(p => p.fn === ui.phraseFilter);

  return `
    <div class="space-y-6">
      <!-- Phrasebank -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <h3 class="font-editorial text-lg sm:text-xl font-bold" style="color: var(--ink-main);">Boîte à outils C2 · Formulations prêtes pour l’essai &amp; la synthèse</h3>
          <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-muted);">Cliquez sur n’importe quelle expression pour la copier dans votre presse-papiers.</p>
        </div>
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button type="button" data-pfn="all" class="pill-btn ${ui.phraseFilter === 'all' ? 'active' : ''} shrink-0 px-3 py-1.5 rounded-full text-xs font-medium">Toutes (${WRITING_DATA.phrasebank.length})</button>
          ${fns.map(fn => `<button type="button" data-pfn="${esc(fn)}" class="pill-btn ${ui.phraseFilter === fn ? 'active' : ''} shrink-0 px-3 py-1.5 rounded-full text-xs font-medium">${esc(fn)}</button>`).join('')}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${filtered.map(p => `
            <button type="button" data-copy="${esc(p.en)}" class="text-left surface-subtle hover:opacity-95 p-3.5 rounded-xl transition flex items-start justify-between gap-3">
              <div class="space-y-1">
                <span class="text-xs font-semibold px-2 py-0.5 rounded chip-navy">${esc(p.fn)}</span>
                <p class="font-editorial text-sm font-semibold leading-snug pt-0.5" style="color: var(--ink-main);">${esc(p.en)}</p>
                <p class="text-xs" style="color: var(--ink-muted);">${esc(p.fr)}</p>
              </div>
              <span class="text-xs shrink-0 font-medium" style="color: var(--ac-emerald-ink);">Copier</span>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Concours Reference Table -->
      <div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 class="font-editorial text-lg font-bold" style="color: var(--ink-main);">Repères rapides par concours CPGE Scientifique</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr class="border-b" style="border-color: var(--line-strong); color: var(--ink-muted);">
                <th class="py-2.5 pr-4 font-semibold">Concours</th>
                <th class="py-2.5 pr-4 font-semibold">Épreuves écrites</th>
                <th class="py-2.5 pr-4 font-semibold">Calibrage mots</th>
                <th class="py-2.5 font-semibold">Piège n°1 du jury</th>
              </tr>
            </thead>
            <tbody>
              ${WRITING_DATA.concoursGuide.map(g => `
                <tr class="border-b" style="border-color: var(--line-subtle);">
                  <td class="py-3 pr-4 font-bold whitespace-nowrap" style="color: var(--ac-emerald-ink);">${esc(g.concours)}</td>
                  <td class="py-3 pr-4" style="color: var(--ink-main);">${esc(g.epreuves)}</td>
                  <td class="py-3 pr-4 font-mono text-xs" style="color: var(--ac-navy-ink);">${esc(g.mots)}</td>
                  <td class="py-3" style="color: var(--ink-muted);">${esc(g.piege)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function bindWritingEvents(panel) {
  panel.querySelectorAll('[data-wsub]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.writingSub = btn.getAttribute('data-wsub');
      renderWritingPanel();
    });
  });

  panel.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });

  // Hooks sub-tab events
  panel.querySelectorAll('[data-hk-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.hookIdx = parseInt(btn.getAttribute('data-hk-idx'), 10);
      renderWritingPanel();
    });
  });
  panel.querySelectorAll('[data-hk-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ch = WRITING_DATA.hookChallenges[ui.hookIdx];
      ui.hookPicked[ch.id] = parseInt(btn.getAttribute('data-hk-pick'), 10);
      progress.writingDone[ch.id] = true;
      saveProgress();
      renderWritingPanel();
    });
  });
  const hookInput = document.getElementById('hook-draft-input');
  if (hookInput) {
    hookInput.addEventListener('input', e => {
      const ch = WRITING_DATA.hookChallenges[ui.hookIdx];
      ui.hookDrafts[ch.id] = e.target.value;
      const wcEl = document.getElementById('hook-wc');
      if (wcEl) wcEl.textContent = countWords(e.target.value) + ' mots';
    });
  }
  const hookAnalyzeBtn = document.getElementById('hook-analyze-btn');
  if (hookAnalyzeBtn) {
    hookAnalyzeBtn.addEventListener('click', () => {
      const ch = WRITING_DATA.hookChallenges[ui.hookIdx];
      const txt = (document.getElementById('hook-draft-input')?.value || '').trim();
      ui.hookDrafts[ch.id] = txt;
      ui.hookAnalysis[ch.id] = analyzeAcademicWriting(txt, 'hook');
      progress.writingDone['hook_lab_' + ch.id] = true;
      saveProgress();
      renderWritingPanel();
    });
  }

  // Intro Puzzle events
  panel.querySelectorAll('[data-pz-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.puzzleIdx = parseInt(btn.getAttribute('data-pz-idx'), 10);
      renderWritingPanel();
    });
  });
  panel.querySelectorAll('[data-pz-block]').forEach(sel => {
    sel.addEventListener('change', e => {
      const pz = WRITING_DATA.introPuzzles[ui.puzzleIdx];
      if (!ui.puzzleSelection[pz.id]) ui.puzzleSelection[pz.id] = {};
      ui.puzzleSelection[pz.id][sel.getAttribute('data-pz-block')] = e.target.value;
    });
  });
  const pzCheckBtn = document.getElementById('pz-check-btn');
  if (pzCheckBtn) {
    pzCheckBtn.addEventListener('click', () => {
      const pz = WRITING_DATA.introPuzzles[ui.puzzleIdx];
      ui.puzzleChecked[pz.id] = true;
      progress.writingDone[pz.id] = true;
      saveProgress();
      renderWritingPanel();
    });
  }
  const pzResetBtn = document.getElementById('pz-reset-btn');
  if (pzResetBtn) {
    pzResetBtn.addEventListener('click', () => {
      const pz = WRITING_DATA.introPuzzles[ui.puzzleIdx];
      ui.puzzleSelection[pz.id] = {};
      ui.puzzleChecked[pz.id] = false;
      renderWritingPanel();
    });
  }

  // Guided Intro Studio events
  panel.querySelectorAll('[data-ip-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.introPromptIdx = parseInt(btn.getAttribute('data-ip-idx'), 10);
      ui.introAnalysis = null;
      ui.introShowModel = false;
      renderWritingPanel();
    });
  });

  const refreshIntroPreview = () => {
    const pr = WRITING_DATA.introPrompts[ui.introPromptIdx];
    const d = progress.introDrafts[pr.id] || { hook: '', stakes: '', thesis: '', plan: '' };
    const full = [d.hook, d.stakes, d.thesis, d.plan].map(s => (s || '').trim()).filter(Boolean).join(' ');
    const wc = countWords(full);
    const prevEl = document.getElementById('intro-live-preview');
    if (prevEl) {
      prevEl.innerHTML = full
        ? esc(full)
        : '<span style="color: var(--ink-muted); font-style: italic;">Votre paragraphe d’introduction s’assemblera ici en temps réel au fil de votre rédaction...</span>';
    }
    const totEl = document.getElementById('intro-total-wc');
    if (totEl) {
      totEl.textContent = wc + ' mots (cible 70–110)';
      totEl.className = 'text-xs font-mono font-semibold px-3 py-1.5 rounded-full tabular-nums self-start ' + (wc === 0 ? 'surface-subtle' : (wc >= 70 && wc <= 115 ? 'chip-emerald' : 'chip-amber'));
    }
  };

  panel.querySelectorAll('[data-intro-field]').forEach(ta => {
    ta.addEventListener('input', e => {
      const pr = WRITING_DATA.introPrompts[ui.introPromptIdx];
      const key = ta.getAttribute('data-intro-field');
      if (!progress.introDrafts[pr.id]) progress.introDrafts[pr.id] = { hook: '', stakes: '', thesis: '', plan: '' };
      progress.introDrafts[pr.id][key] = e.target.value;
      const stepWc = document.getElementById('wc-' + key);
      if (stepWc) stepWc.textContent = countWords(e.target.value) + ' mots';
      refreshIntroPreview();
      saveProgress();
    });
  });

  panel.querySelectorAll('[data-insert-field]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pr = WRITING_DATA.introPrompts[ui.introPromptIdx];
      const key = btn.getAttribute('data-insert-field');
      const txt = btn.getAttribute('data-insert-text');
      if (!progress.introDrafts[pr.id]) progress.introDrafts[pr.id] = { hook: '', stakes: '', thesis: '', plan: '' };
      const cur = (progress.introDrafts[pr.id][key] || '').trim();
      progress.introDrafts[pr.id][key] = cur ? cur + ' ' + txt : txt;
      saveProgress();
      renderWritingPanel();
      const field = document.getElementById('intro-field-' + key);
      if (field) field.focus();
    });
  });

  const introToggleModel = document.getElementById('intro-toggle-model');
  if (introToggleModel) {
    introToggleModel.addEventListener('click', () => {
      ui.introShowModel = !ui.introShowModel;
      renderWritingPanel();
    });
  }
  const introAnalyzeBtn = document.getElementById('intro-analyze-btn');
  if (introAnalyzeBtn) {
    introAnalyzeBtn.addEventListener('click', () => {
      const pr = WRITING_DATA.introPrompts[ui.introPromptIdx];
      const d = progress.introDrafts[pr.id] || {};
      const full = [d.hook, d.stakes, d.thesis, d.plan].map(s => (s || '').trim()).filter(Boolean).join(' ');
      if (!full) {
        showToast('Rédigez au moins une brique avant de lancer l’analyse.', 'warn');
        return;
      }
      ui.introAnalysis = analyzeAcademicWriting(full, 'intro');
      progress.writingDone['intro_' + pr.id] = true;
      saveProgress();
      renderWritingPanel();
    });
  }
  const introCopyBtn = document.getElementById('intro-copy-draft');
  if (introCopyBtn) {
    introCopyBtn.addEventListener('click', () => {
      const pr = WRITING_DATA.introPrompts[ui.introPromptIdx];
      const d = progress.introDrafts[pr.id] || {};
      copyText([d.hook, d.stakes, d.thesis, d.plan].map(s => (s || '').trim()).filter(Boolean).join(' '));
    });
  }

  // Style Upgrades & PEEL events
  panel.querySelectorAll('[data-up-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-up-id');
      ui.stylePicked[id] = parseInt(btn.getAttribute('data-up-opt'), 10);
      progress.writingDone[id] = true;
      saveProgress();
      renderWritingPanel();
    });
  });
  panel.querySelectorAll('[data-peel-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-peel-id');
      ui.peelPicked[id] = parseInt(btn.getAttribute('data-peel-opt'), 10);
      progress.writingDone[id] = true;
      saveProgress();
      renderWritingPanel();
    });
  });

  // Phrasebank filter
  panel.querySelectorAll('[data-pfn]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.phraseFilter = btn.getAttribute('data-pfn');
      renderWritingPanel();
    });
  });
}

// =========================================================================
// PWA (INSTALLATION APPLICATION) & EXPORT/IMPORT PROGRESSION (.JSON)
// =========================================================================
let deferredInstallPrompt = null;

function registerServiceWorker() {
  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

async function triggerPwaInstall() {
  if (!deferredInstallPrompt) return;
  try {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice && choice.outcome === 'accepted') {
      showToast('Application Major CPGE installée avec succès !', 'good');
    }
  } catch (e) {}
  deferredInstallPrompt = null;
  document.getElementById('btn-install-app')?.classList.add('hidden');
}

function exportProgressJson() {
  try {
    const payload = {
      app: 'major-cpge-anglais',
      version: 1,
      exportedAt: new Date().toISOString(),
      progress
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'major-cpge-progression.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('Progression sauvegardée dans major-cpge-progression.json.', 'good');
  } catch (err) {
    showToast('Erreur lors de l’export de la progression.', 'warn');
  }
}

function importProgressJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      const incoming = (parsed && typeof parsed === 'object' && parsed.progress && typeof parsed.progress === 'object')
        ? parsed.progress
        : parsed;
      if (!incoming || typeof incoming !== 'object') throw new Error('Format invalide');
      const defaults = {
        mastered: {}, favorites: {}, quizBestMatch: {},
        quizStats: { answered: 0, correct: 0 },
        themeScores: {}, themeDrafts: {}, readingScores: {},
        summaryScores: {}, summaryDrafts: {},
        writingDone: {}, introDrafts: {}
      };
      progress = Object.assign(defaults, incoming);
      if (!progress.quizStats || typeof progress.quizStats !== 'object') {
        progress.quizStats = { answered: 0, correct: 0 };
      }
      saveProgress();
      renderBilanModal();
      renderActiveTab();
      showToast('Progression importée avec succès !', 'good');
    } catch (err) {
      showToast('Fichier JSON invalide : impossible d’importer la progression.', 'warn');
    }
  };
  reader.readAsText(file);
}

// =========================================================================
// MODAL "MON BILAN CPGE"
// =========================================================================
function renderBilanModal() {
  const box = document.getElementById('bilan-content');
  if (!box) return;
  const masteredCount = VOCAB_DATA.filter(v => progress.mastered[v.id]).length;
  const favCount = VOCAB_DATA.filter(v => progress.favorites[v.id]).length;
  const themesDone = Object.keys(progress.themeScores).length;
  const avgTheme = themesDone
    ? (Object.values(progress.themeScores).reduce((a, b) => a + b, 0) / themesDone).toFixed(1)
    : '—';
  const readsDone = Object.keys(progress.readingScores).length;
  const summariesDone = Object.keys(progress.summaryScores || {}).length;
  const writingCount = Object.keys(progress.writingDone).length;
  const quizAcc = progress.quizStats.answered > 0
    ? Math.round((progress.quizStats.correct / progress.quizStats.answered) * 100) + '%'
    : '—';

  box.innerHTML = `
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
      <div class="surface-subtle rounded-xl p-3 text-center">
        <div class="text-xl sm:text-2xl font-bold font-editorial tabular-nums" style="color: var(--ac-emerald-ink);">${masteredCount}/${VOCAB_DATA.length}</div>
        <div class="text-xs mt-0.5" style="color: var(--ink-muted);">Mots maîtrisés</div>
      </div>
      <div class="surface-subtle rounded-xl p-3 text-center">
        <div class="text-xl sm:text-2xl font-bold font-editorial tabular-nums" style="color: var(--ac-navy-ink);">${avgTheme}${themesDone ? '/20' : ''}</div>
        <div class="text-xs mt-0.5" style="color: var(--ink-muted);">Thèmes (${themesDone}/${TRANSLATION_EXERCISES.length})</div>
      </div>
      <div class="surface-subtle rounded-xl p-3 text-center">
        <div class="text-xl sm:text-2xl font-bold font-editorial tabular-nums" style="color: var(--ac-amber-ink);">${readsDone}/${READING_TEXTS.length}</div>
        <div class="text-xs mt-0.5" style="color: var(--ink-muted);">Compréhensions</div>
      </div>
      <div class="surface-subtle rounded-xl p-3 text-center">
        <div class="text-xl sm:text-2xl font-bold font-editorial tabular-nums" style="color: var(--ac-plum-ink);">${summariesDone}/${SUMMARY_EXERCISES.length}</div>
        <div class="text-xs mt-0.5" style="color: var(--ink-muted);">Résumés</div>
      </div>
      <div class="surface-subtle rounded-xl p-3 text-center col-span-2 sm:col-span-1">
        <div class="text-xl sm:text-2xl font-bold font-editorial tabular-nums" style="color: var(--ac-emerald-ink);">${quizAcc}</div>
        <div class="text-xs mt-0.5" style="color: var(--ink-muted);">Quizlet</div>
      </div>
    </div>

    <div class="space-y-2.5">
      <h3 class="text-sm font-bold" style="color: var(--ink-main);">Maîtrise du lexique par thématique</h3>
      <div class="space-y-2">
        ${VOCAB_CATEGORIES.map(c => {
          const items = VOCAB_DATA.filter(v => v.cat === c.id);
          const done = items.filter(v => progress.mastered[v.id]).length;
          const pct = Math.round((done / items.length) * 100);
          return `
            <div class="space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span style="color: var(--ink-main);">${esc(c.label)}</span>
                <span class="tabular-nums" style="color: var(--ink-muted);">${done}/${items.length} (${pct}%)</span>
              </div>
              <div class="h-1.5 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
                <div class="progress-fill h-full" style="width: ${pct}%;"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="surface-subtle rounded-xl p-3.5 space-y-2.5">
      <div>
        <h3 class="text-sm font-bold" style="color: var(--ink-main);">Sauvegarde &amp; Transfert de progression</h3>
        <p class="text-xs mt-0.5 leading-relaxed" style="color: var(--ink-muted);">
          Vos résultats sont enregistrés automatiquement hors-ligne sur cet appareil. Exportez un fichier JSON pour sauvegarder ou transférer votre progression sur un autre ordinateur.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${deferredInstallPrompt ? `
          <button id="btn-bilan-install-app" type="button" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5">
            <span>Installer comme application</span>
          </button>
        ` : ''}
        <button id="btn-export-progress" type="button" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium">Exporter progression (.json)</button>
        <button id="btn-import-progress" type="button" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium">Importer (.json)</button>
        <input id="input-import-progress" type="file" accept=".json,application/json" class="hidden" />
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t text-xs" style="border-color: var(--line-subtle);">
      <span style="color: var(--ink-muted);">Favoris : <strong>${favCount}</strong> · Ateliers rédaction validés : <strong>${writingCount}</strong></span>
      <button id="btn-reset-all-progress" type="button" class="px-3 py-1.5 rounded-lg chip-terra font-medium">Réinitialiser ma progression</button>
    </div>
  `;

  document.getElementById('btn-bilan-install-app')?.addEventListener('click', triggerPwaInstall);
  document.getElementById('btn-export-progress')?.addEventListener('click', exportProgressJson);
  const importInput = document.getElementById('input-import-progress');
  document.getElementById('btn-import-progress')?.addEventListener('click', () => importInput?.click());
  importInput?.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (file) importProgressJson(file);
    e.target.value = '';
  });

  const resetAll = document.getElementById('btn-reset-all-progress');
  if (resetAll) {
    resetAll.addEventListener('click', () => {
      progress = {
        mastered: {}, favorites: {}, quizBestMatch: {},
        quizStats: { answered: 0, correct: 0 },
        themeScores: {}, themeDrafts: {}, readingScores: {},
        summaryScores: {}, summaryDrafts: {},
        writingDone: {}, introDrafts: {}
      };
      saveProgress();
      renderBilanModal();
      renderActiveTab();
      showToast('Progression réinitialisée.', 'warn');
    });
  }
}

// =========================================================================
// NAVIGATION, RACCOURCIS CLAVIER & INITIALISATION
// =========================================================================
function renderActiveTab() {
  if (ui.activeTab === 'vocab') renderVocabPanel();
  else if (ui.activeTab === 'quiz') renderQuizPanel();
  else if (ui.activeTab === 'theme') renderThemePanel();
  else if (ui.activeTab === 'reading') renderReadingPanel();
  else if (ui.activeTab === 'summary') renderSummaryPanel();
  else if (ui.activeTab === 'writing') renderWritingPanel();
}

function switchTab(tabName) {
  if (ui.activeTab === 'quiz' && tabName !== 'quiz') stopMatchTimer();
  ui.activeTab = tabName;

  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(sec => {
    sec.classList.toggle('hidden', sec.id !== 'panel-' + tabName);
  });

  if (tabName === 'quiz' && ui.fcDeck.length === 0 && ui.learnDeck.length === 0) {
    initQuizSession();
  }
  renderActiveTab();
}

function initApp() {
  syncTheme();
  registerServiceWorker();
  window.addEventListener('themechange', syncTheme);

  // PWA install prompt listener
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const installBtn = document.getElementById('btn-install-app');
    if (installBtn) {
      installBtn.classList.remove('hidden');
      installBtn.classList.add('inline-flex');
    }
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    const installBtn = document.getElementById('btn-install-app');
    if (installBtn) {
      installBtn.classList.add('hidden');
      installBtn.classList.remove('inline-flex');
    }
  });

  // Tab clicks
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  // Theme toggle & PWA install controls
  document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleUserTheme);
  document.getElementById('btn-install-app')?.addEventListener('click', triggerPwaInstall);

  // Bilan modal controls
  const modal = document.getElementById('bilan-modal');
  const openModal = () => {
    renderBilanModal();
    if (modal) { modal.classList.remove('hidden'); modal.classList.add('flex'); }
  };
  const closeModal = () => {
    if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
  };
  document.getElementById('btn-open-bilan')?.addEventListener('click', openModal);
  document.getElementById('btn-close-bilan')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // Global keyboard shortcuts for Quizlet
  document.addEventListener('keydown', e => {
    const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (ui.activeTab !== 'quiz') return;

    if (ui.quizMode === 'flashcards' && !ui.fcFinished) {
      if (e.code === 'Space') {
        e.preventDefault();
        ui.fcFlipped = !ui.fcFlipped;
        document.getElementById('fc-card-el')?.classList.toggle('is-flipped', ui.fcFlipped);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        advanceFlashcard(true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        advanceFlashcard(false);
      }
    } else if (ui.quizMode === 'learn' && !ui.learnFinished) {
      if (ui.learnSelected === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (ui.learnOptions[idx]) handleLearnPick(ui.learnOptions[idx].id);
      } else if (ui.learnSelected !== null && e.key === 'Enter') {
        e.preventDefault();
        advanceLearn();
      }
    }
  });

  initQuizSession();
  updateHeaderProgress();
  renderVocabPanel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
