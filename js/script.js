/* ================================================================
   GHIBLI PREMIUM QUIZ — script.js
   Full quiz logic + localStorage + ambient music + confetti
   Studio Ghibli Edition 2026
   ================================================================ */

'use strict';

// ── 1. QUESTION DATA ──────────────────────────────────────────
const questions = [
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat tautan (hyperlink) ke halaman lain adalah...",
    options: ["A. &lt;link&gt;", "B. &lt;a&gt;", "C. &lt;href&gt;", "D. &lt;url&gt;", "E. &lt;nav&gt;"],
    answer: 1
  },
  {
    category: "HTML",
    text: "Atribut yang digunakan untuk menentukan tujuan URL pada tag &lt;a&gt; adalah...",
    options: ["A. src", "B. link", "C. href", "D. url", "E. target"],
    answer: 2
  },
  {
    category: "HTML",
    text: "Tag HTML mana yang digunakan untuk menampilkan gambar?",
    options: ["A. &lt;picture&gt;", "B. &lt;image&gt;", "C. &lt;photo&gt;", "D. &lt;img&gt;", "E. &lt;figure&gt;"],
    answer: 3
  },
  {
    category: "HTML",
    text: "Elemen HTML yang digunakan untuk membuat daftar tidak berurutan (unordered list) adalah...",
    options: ["A. &lt;ol&gt;", "B. &lt;dl&gt;", "C. &lt;list&gt;", "D. &lt;ul&gt;", "E. &lt;li&gt;"],
    answer: 3
  },
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat tabel adalah...",
    options: ["A. &lt;tab&gt;", "B. &lt;td&gt;", "C. &lt;table&gt;", "D. &lt;tr&gt;", "E. &lt;grid&gt;"],
    answer: 2
  },
  {
    category: "HTML",
    text: "Atribut pada tag &lt;img&gt; yang berfungsi sebagai teks alternatif jika gambar tidak dapat ditampilkan adalah...",
    options: ["A. title", "B. caption", "C. desc", "D. name", "E. alt"],
    answer: 4
  },
  {
    category: "HTML",
    text: "Elemen HTML yang merupakan wadah dari semua elemen lainnya dan langsung di dalam &lt;html&gt; adalah...",
    options: ["A. &lt;main&gt;", "B. &lt;head&gt; dan &lt;body&gt;", "C. &lt;header&gt; dan &lt;footer&gt;", "D. &lt;section&gt;", "E. &lt;div&gt;"],
    answer: 1
  },
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat form input tipe password adalah...",
    options: ["A. &lt;input type='hidden'&gt;", "B. &lt;input type='text'&gt;", "C. &lt;input type='password'&gt;", "D. &lt;password&gt;", "E. &lt;input type='secret'&gt;"],
    answer: 2
  },
  {
    category: "HTML",
    text: "Untuk membuat judul terbesar di HTML, tag yang digunakan adalah...",
    options: ["A. &lt;heading&gt;", "B. &lt;h6&gt;", "C. &lt;bold&gt;", "D. &lt;h1&gt;", "E. &lt;title&gt;"],
    answer: 3
  },
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat area teks multi-baris (textarea) adalah...",
    options: ["A. &lt;input type='multiline'&gt;", "B. &lt;textbox&gt;", "C. &lt;textarea&gt;", "D. &lt;input type='textarea'&gt;", "E. &lt;text&gt;"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Cara yang benar untuk mendeklarasikan variabel di PHP adalah...",
    options: ["A. var nama = 'Andi';", "B. $nama = 'Andi';", "C. let nama = 'Andi';", "D. dim nama = 'Andi';", "E. string nama = 'Andi';"],
    answer: 1
  },
  {
    category: "PHP",
    text: "Fungsi PHP yang digunakan untuk menampilkan output ke browser adalah...",
    options: ["A. print_line()", "B. output()", "C. display()", "D. console.log()", "E. echo"],
    answer: 4
  },
  {
    category: "PHP",
    text: "Simbol yang digunakan untuk mengawali dan mengakhiri blok kode PHP adalah...",
    options: ["A. &lt;php&gt; ... &lt;/php&gt;", "B. [php] ... [/php]", "C. &lt;?php ... ?&gt;", "D. {php} ... {/php}", "E. /* php */ ... /* end */"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Cara yang benar untuk membuat komentar satu baris di PHP adalah...",
    options: ["A. /* komentar */", "B. &lt;!-- komentar --&gt;", "C. # komentar atau // komentar", "D. -- komentar", "E. ** komentar **"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Operator yang digunakan untuk menggabungkan (concatenate) dua string di PHP adalah...",
    options: ["A. +", "B. &amp;", "C. ,", "D. ++", "E. ."],
    answer: 4
  },
  {
    category: "PHP",
    text: "Fungsi PHP yang digunakan untuk mengetahui panjang sebuah string adalah...",
    options: ["A. count()", "B. size()", "C. strlen()", "D. length()", "E. str_len()"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Cara yang benar untuk membuat array di PHP adalah...",
    options: ["A. $arr = {1, 2, 3};", "B. $arr = [1, 2, 3]; atau $arr = array(1, 2, 3);", "C. $arr = (1, 2, 3);", "D. array $arr = [1, 2, 3];", "E. $arr = &lt;1, 2, 3&gt;;"],
    answer: 1
  },
  {
    category: "PHP",
    text: "Superglobal PHP yang digunakan untuk mengambil data dari form menggunakan metode POST adalah...",
    options: ["A. $_REQUEST", "B. $_GET", "C. $_FORM", "D. $_POST", "E. $_INPUT"],
    answer: 3
  },
  {
    category: "PHP",
    text: "Struktur kondisional yang tepat di PHP untuk memeriksa beberapa kondisi adalah...",
    options: ["A. if ... elif ... else", "B. if ... elseif ... else", "C. if ... else if ... end", "D. when ... then ... otherwise", "E. check ... case ... default"],
    answer: 1
  },
  {
    category: "PHP",
    text: "Fungsi PHP yang digunakan untuk mengarahkan (redirect) pengguna ke halaman lain adalah...",
    options: ["A. redirect()", "B. go()", "C. location()", "D. move_to()", "E. header('Location: url')"],
    answer: 4
  }
];

// ── 2. STATE ──────────────────────────────────────────────────
const STORAGE_KEY = 'ghibliQuiz_v2';

let state = {
  screen:      'welcome',  // 'welcome' | 'quiz' | 'result'
  userName:    '',
  currentIndex: 0,
  userAnswers:  new Array(questions.length).fill(null),
  totalSeconds: 30 * 60,
  quizStarted:  false,
};

// ── 3. DOM REFERENCES ─────────────────────────────────────────
const $ = id => document.getElementById(id);

const screenWelcome    = $('screenWelcome');
const screenQuiz       = $('screenQuiz');
const screenResult     = $('screenResult');

const inputName        = $('inputName');
const nameError        = $('nameError');
const btnStart         = $('btnStart');

const currentQEl       = $('currentQ');
const currentQ2El      = $('currentQ2');
const totalQEl         = $('totalQ');
const timerDisplay     = $('timerDisplay');
const timerWrap        = $('timerWrap');
const progressFill     = $('progressFill');
const progressBubbles  = $('progressBubbles');

const questionCard     = $('questionCard');
const questionTag      = $('questionTag');
const questionText     = $('questionText');
const optionsGrid      = $('optionsGrid');
const userGreeting     = $('userGreeting');

const btnPrev          = $('btnPrev');
const btnNext          = $('btnNext');
const btnFinish        = $('btnFinish');
const btnRetry         = $('btnRetry');

const resultGrade      = $('resultGrade');
const resultUserName   = $('resultUserName');
const scoreNumber      = $('scoreNumber');
const scoreRing        = $('scoreRing');
const correctCount     = $('correctCount');
const wrongCount       = $('wrongCount');
const skippedCount     = $('skippedCount');
const resultMessage    = $('resultMessage');
const confettiWrap     = $('confettiWrap');

const popupFinish      = $('popupFinish');
const finishUnanswered = $('finishUnanswered');
const unansweredCount  = $('unansweredCount');
const btnPopupCancel   = $('btnPopupCancel');
const btnPopupConfirm  = $('btnPopupConfirm');

const musicBtn         = $('musicBtn');
const musicIconOn      = $('musicIconOn');
const musicIconOff     = $('musicIconOff');
const musicWaves       = $('musicWaves');

let timerInterval = null;

// ── 4. PERSISTENCE — localStorage ────────────────────────────
function saveState() {
  try {
    // Never persist userName — input must always start empty on reload
    const toSave = { ...state, userName: '' };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch(e) { /* quota exceeded, ignore */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    // Validate shape
    if (saved && typeof saved === 'object' && saved.screen) {
      state = { ...state, ...saved };
      // Ensure userAnswers length matches questions
      if (!Array.isArray(state.userAnswers) || state.userAnswers.length !== questions.length) {
        state.userAnswers = new Array(questions.length).fill(null);
      }
      return true;
    }
  } catch(e) {}
  return false;
}

function clearState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
}

// ── 5. AMBIENT MUSIC — Web Audio API ─────────────────────────
let audioCtx = null;
let musicPlaying = false;
let masterGain = null;
let musicNodes = [];

function buildAmbientMusic() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // Create a dreamy ambient soundscape using oscillators + reverb
    const convolver = audioCtx.createConvolver();
    const impulseBuffer = createImpulseResponse(audioCtx, 4, 2);
    convolver.buffer = impulseBuffer;
    convolver.connect(masterGain);

    const chorus = audioCtx.createDelay(0.05);
    chorus.delayTime.setValueAtTime(0.03, audioCtx.currentTime);
    chorus.connect(masterGain);

    // Ambient pads — slow sine oscillators
    const padNotes = [220, 277.18, 329.63, 415.30, 493.88]; // A3, C#4, E4, G#4, B4
    padNotes.forEach((freq, i) => {
      const osc  = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const lfo  = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();

      osc.type      = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      // Slow LFO vibrato
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08 + i * 0.02, audioCtx.currentTime);
      lfoGain.gain.setValueAtTime(1.5, audioCtx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);

      // Breathe animation — volume LFO
      const breathLfo  = audioCtx.createOscillator();
      const breathGain = audioCtx.createGain();
      breathLfo.type = 'sine';
      breathLfo.frequency.setValueAtTime(0.05 + i * 0.01, audioCtx.currentTime);
      breathGain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      breathLfo.connect(breathGain);
      breathGain.connect(gain.gain);
      breathLfo.start();
      musicNodes.push(breathLfo);

      osc.connect(gain);
      gain.connect(convolver);
      gain.connect(chorus);
      osc.start();
      lfo.start();

      musicNodes.push(osc, gain, lfo, lfoGain);
    });

    // Soft wind-like noise
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

    const noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop   = true;

    const noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type  = 'bandpass';
    noiseFilter.frequency.setValueAtTime(400, audioCtx.currentTime);
    noiseFilter.Q.setValueAtTime(0.5, audioCtx.currentTime);

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.006, audioCtx.currentTime);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start();
    musicNodes.push(noiseSource);

  } catch(e) {
    audioCtx = null;
  }
}

function createImpulseResponse(ctx, duration, decay) {
  const rate    = ctx.sampleRate;
  const length  = rate * duration;
  const impulse = ctx.createBuffer(2, length, rate);
  for (let c = 0; c < 2; c++) {
    const ch = impulse.getChannelData(c);
    for (let i = 0; i < length; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return impulse;
}

function fadeMusic(toVolume, duration = 1.5) {
  if (!masterGain) return;
  masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
  masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
  masterGain.gain.linearRampToValueAtTime(toVolume, audioCtx.currentTime + duration);
}

function toggleMusic() {
  buildAmbientMusic();
  if (!audioCtx) return;

  if (audioCtx.state === 'suspended') audioCtx.resume();

  if (musicPlaying) {
    fadeMusic(0);
    musicPlaying = false;
    musicIconOn.classList.add('hidden');
    musicIconOff.classList.remove('hidden');
    musicWaves.classList.add('paused');
  } else {
    fadeMusic(0.28);
    musicPlaying = true;
    musicIconOff.classList.add('hidden');
    musicIconOn.classList.remove('hidden');
    musicWaves.classList.remove('paused');
  }
}

function tryAutoplay() {
  buildAmbientMusic();
  if (!audioCtx) return;
  if (audioCtx.state === 'running') {
    fadeMusic(0.28, 3);
    musicPlaying = true;
    musicIconOff.classList.add('hidden');
    musicIconOn.classList.remove('hidden');
  }
}

musicBtn.addEventListener('click', toggleMusic);

// ── 6. PARTICLES ─────────────────────────────────────────────
function createParticles() {
  const container = $('bgParticles');
  if (!container) return;
  const colors = [
    'rgba(200,168,130,', 'rgba(156,200,160,', 'rgba(106,173,213,',
    'rgba(232,200,120,', 'rgba(180,210,200,'
  ];
  for (let i = 0; i < 30; i++) {
    const el   = document.createElement('div');
    el.className = 'particle';
    const size  = Math.random() * 7 + 3;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const alpha = (Math.random() * 0.35 + 0.2).toFixed(2);
    el.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      background:${color}${alpha});
      --duration:${12 + Math.random() * 18}s;
      --delay:${Math.random() * -25}s;
      --dx:${(Math.random() - 0.5) * 180}px;
      --dy:${(Math.random() - 0.5) * 160}px;
    `;
    container.appendChild(el);
  }
}

// ── 7. RIPPLE EFFECT ─────────────────────────────────────────
function addRipple(btn, e) {
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x    = (e.clientX - rect.left) - size / 2;
  const y    = (e.clientY - rect.top)  - size / 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple-effect';
  ripple.style.cssText = `width:${size}px; height:${size}px; left:${x}px; top:${y}px;`;
  btn.style.position = 'relative';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

function attachRipple(el) {
  el.addEventListener('click', e => addRipple(el, e));
}

// ── 8. SCREEN MANAGER ────────────────────────────────────────
function showScreen(target) {
  const all = [screenWelcome, screenQuiz, screenResult];
  all.forEach(s => {
    if (s === target) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
  });
  state.screen = target === screenWelcome ? 'welcome'
               : target === screenQuiz    ? 'quiz'
               : 'result';
  saveState();
}

// ── 9. NAME VALIDATION ────────────────────────────────────────
function validateName() {
  const val = inputName.value.trim();
  if (!val) {
    nameError.classList.remove('hidden');
    inputName.classList.add('error');
    inputName.focus();
    return false;
  }
  nameError.classList.add('hidden');
  inputName.classList.remove('error');
  return true;
}

inputName.addEventListener('input', () => {
  if (inputName.value.trim()) {
    nameError.classList.add('hidden');
    inputName.classList.remove('error');
  }
});

inputName.addEventListener('keydown', e => {
  if (e.key === 'Enter') btnStart.click();
});

// ── 10. TIMER ─────────────────────────────────────────────────
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  renderTimer();
  timerInterval = setInterval(() => {
    state.totalSeconds--;
    if (state.totalSeconds < 0) state.totalSeconds = 0;
    renderTimer();
    saveState();
    if (state.totalSeconds <= 0) { clearInterval(timerInterval); finishQuiz(); }
  }, 1000);
}

function renderTimer() {
  const m = Math.floor(state.totalSeconds / 60);
  const s = state.totalSeconds % 60;
  timerDisplay.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  timerWrap.classList.remove('warning', 'urgent');
  if      (state.totalSeconds <= 60)      timerWrap.classList.add('urgent');
  else if (state.totalSeconds <= 5 * 60)  timerWrap.classList.add('warning');
}

function stopTimer() { clearInterval(timerInterval); timerInterval = null; }

// ── 11. PROGRESS BUBBLES ──────────────────────────────────────
function buildProgressBubbles() {
  progressBubbles.innerHTML = '';
  totalQEl.textContent = questions.length;
  for (let i = 0; i < questions.length; i++) {
    const b = document.createElement('button');
    b.className = 'bubble';
    b.textContent = i + 1;
    b.setAttribute('aria-label', `Soal ${i + 1}`);
    b.addEventListener('click', () => navigateTo(i));
    progressBubbles.appendChild(b);
  }
}

function updateProgressBubbles() {
  const bubbles = progressBubbles.querySelectorAll('.bubble');
  bubbles.forEach((b, i) => {
    b.className = 'bubble';
    if (i === state.currentIndex)               b.classList.add('current');
    else if (state.userAnswers[i] !== null)     b.classList.add('answered');
  });
}

// ── 12. RENDER QUESTION ───────────────────────────────────────
function renderQuestion(index, direction = 'none') {
  const q = questions[index];

  // Animate out
  questionCard.style.transition = 'none';
  questionCard.style.opacity    = '0';
  if (direction === 'next') questionCard.style.transform = 'translateX(24px)';
  else if (direction === 'prev') questionCard.style.transform = 'translateX(-24px)';
  else questionCard.style.transform = 'translateY(8px)';

  requestAnimationFrame(() => {
    questionTag.textContent = q.category;
    questionTag.className   = 'question-tag ' + q.category.toLowerCase();
    questionText.innerHTML  = q.text;
    currentQEl.textContent  = index + 1;
    if (currentQ2El) currentQ2El.textContent = index + 1;

    // Build options
    optionsGrid.innerHTML = '';
    const keys = ['A','B','C','D','E'];
    q.options.forEach((opt, i) => {
      const btn     = document.createElement('button');
      btn.className = 'option-btn' + (state.userAnswers[index] === i ? ' selected' : '');
      const textOnly = opt.replace(/^[A-E]\.\s*/,'');
      btn.innerHTML  = `
        <span class="option-key">${keys[i]}</span>
        <span class="option-text">${textOnly}</span>
      `;
      btn.addEventListener('click', e => { selectOption(i); addRipple(btn, e); });
      optionsGrid.appendChild(btn);
    });

    const pct = ((index + 1) / questions.length) * 100;
    progressFill.style.width = pct + '%';
    updateProgressBubbles();
    updateNavButtons();

    // Animate in
    questionCard.style.transition = 'transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.35s ease';
    questionCard.style.transform  = 'translate(0, 0)';
    questionCard.style.opacity    = '1';
  });
}

// ── 13. SELECT OPTION ─────────────────────────────────────────
function selectOption(optionIndex) {
  state.userAnswers[state.currentIndex] = optionIndex;
  saveState();
  const btns = optionsGrid.querySelectorAll('.option-btn');
  btns.forEach((btn, i) => btn.classList.toggle('selected', i === optionIndex));
  updateProgressBubbles();
}

// ── 14. NAVIGATION ────────────────────────────────────────────
function updateNavButtons() {
  btnPrev.disabled = state.currentIndex === 0;
  btnNext.disabled = state.currentIndex === questions.length - 1;
}

function navigateTo(index, direction) {
  if (index < 0 || index >= questions.length) return;
  const dir = direction || (index > state.currentIndex ? 'next' : 'prev');
  state.currentIndex = index;
  saveState();
  renderQuestion(state.currentIndex, dir);
}

btnPrev.addEventListener('click', e => {
  if (state.currentIndex > 0) { addRipple(btnPrev, e); navigateTo(state.currentIndex - 1, 'prev'); }
});
btnNext.addEventListener('click', e => {
  if (state.currentIndex < questions.length - 1) { addRipple(btnNext, e); navigateTo(state.currentIndex + 1, 'next'); }
});

// ── 15. START QUIZ ────────────────────────────────────────────
btnStart.addEventListener('click', e => {
  if (!validateName()) return;
  addRipple(btnStart, e);

  state.userName = inputName.value.trim();
  saveState();

  userGreeting.textContent = `Selamat Berpetualang, ${state.userName}!`;
  showScreen(screenQuiz);
  buildProgressBubbles();
  renderQuestion(0, 'none');
  startTimer();
  state.quizStarted = true;
  saveState();
  tryAutoplay();
});

// ── 16. FINISH QUIZ ───────────────────────────────────────────
btnFinish.addEventListener('click', e => {
  addRipple(btnFinish, e);
  const answered   = state.userAnswers.filter(a => a !== null).length;
  const unanswered = questions.length - answered;
  if (unanswered > 0) {
    finishUnanswered.classList.remove('hidden');
    unansweredCount.textContent = unanswered;
  } else {
    finishUnanswered.classList.add('hidden');
  }
  popupFinish.classList.remove('hidden');
});

btnPopupCancel.addEventListener('click',  () => popupFinish.classList.add('hidden'));
btnPopupConfirm.addEventListener('click', e  => {
  addRipple(btnPopupConfirm, e);
  popupFinish.classList.add('hidden');
  finishQuiz();
});

function finishQuiz() {
  stopTimer();
  calculateResult();
  showScreen(screenResult);
  spawnConfetti();
}

// ── 17. CALCULATE RESULT ──────────────────────────────────────
function calculateResult() {
  let correct = 0, wrong = 0, skipped = 0;
  questions.forEach((q, i) => {
    if      (state.userAnswers[i] === null)     skipped++;
    else if (state.userAnswers[i] === q.answer) correct++;
    else                                         wrong++;
  });

  const score = Math.round((correct / questions.length) * 100);

  resultUserName.textContent = state.userName ? `✦ ${state.userName} ✦` : '';

  correctCount.textContent  = correct;
  wrongCount.textContent    = wrong;
  skippedCount.textContent  = skipped;

  // Animate score ring and number
  scoreRing.style.transition      = 'none';
  scoreRing.style.strokeDashoffset = 327;
  scoreNumber.textContent = '0';

  setTimeout(() => {
    animateNumber(scoreNumber, 0, score, 2000);
    const circumference = 327;
    const offset = circumference - (score / 100) * circumference;
    scoreRing.style.transition      = 'stroke-dashoffset 1.8s cubic-bezier(0.4, 0, 0.2, 1)';
    scoreRing.style.strokeDashoffset = offset;
  }, 600);

  let grade, message;
  const first = state.userName ? state.userName.split(' ')[0] : 'Penjelajah';
  if (score >= 90) {
    grade   = 'Sempurna!';
    message = `"${first}, kamu benar-benar menguasai HTML dan PHP dasar. Terus pertahankan semangat belajarmu!"`;
  } else if (score >= 80) {
    grade   = 'Sangat Bagus!';
    message = `"Hasil yang mengesankan, ${first}! Sedikit lagi menuju kesempurnaan. Teruslah bereksplorasi."`;
  } else if (score >= 70) {
    grade   = 'Bagus!';
    message = `"Pekerjaan yang baik, ${first}! Kamu sudah memahami materi inti. Pelajari kembali bagian yang masih ragu."`;
  } else if (score >= 60) {
    grade   = 'Cukup';
    message = `"Kamu sudah berada di jalur yang benar, ${first}. Tingkatkan pemahamanmu dan coba lagi ya."`;
  } else {
    grade   = 'Semangat!';
    message = `"Jangan berkecil hati, ${first}. Setiap perjalanan butuh latihan. Pelajari kembali dasar-dasarnya dan ulangi petualangan ini."`;
  }

  resultGrade.textContent   = grade;
  resultMessage.innerHTML   = message;

  // Clear quiz state after completion so retry starts fresh
  state.screen = 'result';
  saveState();
}

function animateNumber(el, from, to, duration) {
  const start = performance.now();
  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * ease);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ── 18. CONFETTI ──────────────────────────────────────────────
function spawnConfetti() {
  if (!confettiWrap) return;
  confettiWrap.innerHTML = '';

  const colors = [
    '#e8c878', '#4a7c59', '#6aadd5', '#c8a882',
    '#f0c860', '#7db88a', '#a8cce4', '#fef3c0'
  ];
  const shapes = ['2px', '4px', '8px'];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';

    const size  = Math.random() * 8 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left  = Math.random() * 100;
    const delay = Math.random() * 2;
    const dur   = 2.5 + Math.random() * 2;
    const rot   = Math.random() * 720 - 360;
    const w     = size;
    const h     = Math.random() > 0.5 ? size : size * 0.4;

    piece.style.cssText = `
      width:${w}px; height:${h}px;
      left:${left}%; top:-20px;
      background:${color};
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      opacity:${0.7 + Math.random() * 0.3};
      animation-duration:${dur}s;
      animation-delay:${delay}s;
      --rot:${rot}deg;
    `;
    confettiWrap.appendChild(piece);
  }

  // Clean up after animation
  setTimeout(() => { if (confettiWrap) confettiWrap.innerHTML = ''; }, 5000);
}

// ── 19. RETRY ─────────────────────────────────────────────────
btnRetry.addEventListener('click', e => {
  addRipple(btnRetry, e);

  state.currentIndex   = 0;
  state.userAnswers    = new Array(questions.length).fill(null);
  state.totalSeconds   = 30 * 60;
  state.quizStarted    = false;
  state.screen         = 'welcome';

  stopTimer();
  timerDisplay.textContent = '30:00';
  timerWrap.className      = 'timer-wrap';

  scoreRing.style.transition       = 'none';
  scoreRing.style.strokeDashoffset = 327;

  // Clear name so user types it fresh next round
  inputName.value  = '';
  state.userName   = '';
  nameError.classList.add('hidden');
  inputName.classList.remove('error');
  saveState();

  showScreen(screenWelcome);
});

// ── 20. KEYBOARD SHORTCUTS ────────────────────────────────────
document.addEventListener('keydown', e => {
  if (!state.quizStarted || !screenQuiz.classList.contains('active')) return;

  if (!popupFinish.classList.contains('hidden')) {
    if (e.key === 'Escape') popupFinish.classList.add('hidden');
    if (e.key === 'Enter')  { popupFinish.classList.add('hidden'); finishQuiz(); }
    return;
  }

  const keyMap = { 'a': 0, 'b': 1, 'c': 2, 'd': 3, 'e': 4 };
  const lower  = e.key.toLowerCase();

  if      (keyMap[lower] !== undefined)          selectOption(keyMap[lower]);
  else if (e.key === 'ArrowRight')               { if (state.currentIndex < questions.length - 1) navigateTo(state.currentIndex + 1, 'next'); }
  else if (e.key === 'ArrowLeft')                { if (state.currentIndex > 0) navigateTo(state.currentIndex - 1, 'prev'); }
  else if (e.key === 'Enter' && e.ctrlKey)       btnFinish.click();
  else if (e.key === 'm' || e.key === 'M')       toggleMusic();
});

// ── 21. RESTORE STATE ON LOAD ─────────────────────────────────
function initApp() {
  createParticles();

  const hadSaved = loadState();

  if (hadSaved && state.screen === 'quiz' && state.quizStarted) {
    // Restore quiz in progress
    inputName.value = state.userName;
    userGreeting.textContent = `Selamat Berpetualang, ${state.userName}!`;
    showScreen(screenQuiz);
    buildProgressBubbles();
    renderQuestion(state.currentIndex, 'none');
    startTimer();
    tryAutoplay();

  } else if (hadSaved && state.screen === 'result') {
    // Restore result screen
    showScreen(screenResult);
    calculateResult();
    spawnConfetti();

  } else {
    // Welcome screen — always start with blank name input
    inputName.value = '';
    state.userName  = '';
    showScreen(screenWelcome);
  }

  // Attach ripples to static buttons
  [btnStart, btnFinish, btnRetry, btnPopupConfirm, btnPrev, btnNext].forEach(attachRipple);

  // Try autoplay on first interaction (for browsers that block it)
  document.addEventListener('click', () => {
    if (!musicPlaying && audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().then(() => {
        if (!musicPlaying) {
          fadeMusic(0.28, 2);
          musicPlaying = true;
          musicIconOff.classList.add('hidden');
          musicIconOn.classList.remove('hidden');
          musicWaves.classList.remove('paused');
        }
      });
    }
  }, { once: true });
}

// ── BOOT ──────────────────────────────────────────────────────
initApp();
