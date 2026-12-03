/* ================================================================
   GHIBLI PREMIUM QUIZ — script.js
   Logika quiz + localStorage + ambient music + confetti
   Studio Ghibli Edition 2026

   Catatan: data soal ada di js/questions.js
   ================================================================ */

'use strict';

// ── 1. KONSTANTA & HELPER ────────────────────────────────────
const QUIZ_DURATION = 30 * 60;          // 30 menit (detik)
const STORAGE_KEY   = 'ghibliQuiz_v3';
const OPTION_KEYS   = ['A', 'B', 'C', 'D', 'E'];
const RING_RADIUS   = 52;
const RING_LENGTH   = 2 * Math.PI * RING_RADIUS;

const $ = (id) => document.getElementById(id);

// ── 2. STATE ─────────────────────────────────────────────────
function createDefaultState() {
  return {
    screen:       'welcome',                        // 'welcome' | 'quiz' | 'result'
    userName:     '',
    currentIndex: 0,
    userAnswers:  new Array(questions.length).fill(null),
    totalSeconds: QUIZ_DURATION,
    endsAt:       0,                                // timestamp kapan waktu habis
    quizStarted:  false,
  };
}

let state = createDefaultState();

// ── 3. REFERENSI DOM ─────────────────────────────────────────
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
const progressBar      = $('progressBar');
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
let lastSavedSecond = -1;
let renderFrame = 0;

// ── 4. PERSISTENCE — localStorage ────────────────────────────
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    /* storage penuh / diblokir — abaikan */
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || typeof saved.screen !== 'string') return false;

    state = { ...createDefaultState(), ...saved };

    // Validasi & normalisasi agar data lama/rusak tidak merusak aplikasi
    state.screen = ['welcome', 'quiz', 'result'].includes(state.screen) ? state.screen : 'welcome';
    state.userName = typeof state.userName === 'string' ? state.userName.slice(0, 40) : '';
    state.currentIndex = Number.isInteger(state.currentIndex)
      ? Math.min(Math.max(state.currentIndex, 0), questions.length - 1)
      : 0;
    state.totalSeconds = Number.isFinite(state.totalSeconds)
      ? Math.max(0, Math.floor(state.totalSeconds))
      : QUIZ_DURATION;
    state.endsAt = Number.isFinite(state.endsAt) && state.endsAt > 0 ? state.endsAt : 0;
    state.quizStarted = Boolean(state.quizStarted);

    const answers = Array.isArray(state.userAnswers) ? state.userAnswers : [];
    state.userAnswers = questions.map((q, i) => {
      const value = answers[i];
      return Number.isInteger(value) && value >= 0 && value < q.options.length ? value : null;
    });

    return true;
  } catch (e) {
    return false;
  }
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

    // Reverb lembut
    const convolver = audioCtx.createConvolver();
    convolver.buffer = createImpulseResponse(audioCtx, 4, 2);
    convolver.connect(masterGain);

    const chorus = audioCtx.createDelay(0.05);
    chorus.delayTime.setValueAtTime(0.03, audioCtx.currentTime);
    chorus.connect(masterGain);

    // Pad ambient — osilator sinus lambat
    const padNotes = [220, 277.18, 329.63, 415.30, 493.88]; // A3, C#4, E4, G#4, B4
    padNotes.forEach((freq, i) => {
      const osc     = audioCtx.createOscillator();
      const gain    = audioCtx.createGain();
      const lfo     = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      // Vibrato lambat
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08 + i * 0.02, audioCtx.currentTime);
      lfoGain.gain.setValueAtTime(1.5, audioCtx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);

      // Napas volume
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

    // Angin lembut
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

    const noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(400, audioCtx.currentTime);
    noiseFilter.Q.setValueAtTime(0.5, audioCtx.currentTime);

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.006, audioCtx.currentTime);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start();
    musicNodes.push(noiseSource);
  } catch (e) {
    audioCtx = null;
    masterGain = null;
  }
}

function createImpulseResponse(ctx, duration, decay) {
  const rate    = ctx.sampleRate;
  const length  = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);

  for (let c = 0; c < 2; c++) {
    const channel = impulse.getChannelData(c);
    for (let i = 0; i < length; i++) {
      channel[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return impulse;
}

function fadeMusic(toVolume, duration = 1.5) {
  if (!masterGain || !audioCtx) return;
  masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
  masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
  masterGain.gain.linearRampToValueAtTime(toVolume, audioCtx.currentTime + duration);
}

function setMusicUI(playing) {
  musicPlaying = playing;
  musicIconOn.classList.toggle('hidden', !playing);
  musicIconOff.classList.toggle('hidden', playing);
  musicWaves.classList.toggle('paused', !playing);
  musicBtn.setAttribute('aria-pressed', String(playing));
  musicBtn.setAttribute('title', playing ? 'Matikan musik' : 'Nyalakan musik');
}

function toggleMusic() {
  buildAmbientMusic();
  if (!audioCtx) return;

  if (audioCtx.state === 'suspended') audioCtx.resume();

  if (musicPlaying) {
    fadeMusic(0);
    setMusicUI(false);
  } else {
    fadeMusic(0.28);
    setMusicUI(true);
  }
}

function tryAutoplay() {
  buildAmbientMusic();
  if (!audioCtx || audioCtx.state !== 'running') return;
  fadeMusic(0.28, 3);
  setMusicUI(true);
}

musicBtn.addEventListener('click', toggleMusic);

// ── 6. PARTIKEL LATAR ────────────────────────────────────────
function createParticles() {
  const container = $('bgParticles');
  if (!container) return;

  const colors = [
    'rgba(200,168,130,', 'rgba(156,200,160,', 'rgba(106,173,213,',
    'rgba(232,200,120,', 'rgba(180,210,200,'
  ];

  for (let i = 0; i < 30; i++) {
    const el    = document.createElement('div');
    const size  = Math.random() * 7 + 3;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const alpha = (Math.random() * 0.35 + 0.2).toFixed(2);

    el.className = 'particle';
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

// ── 7. EFEK RIPPLE ───────────────────────────────────────────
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

// ── 8. MANAJEMEN LAYAR ───────────────────────────────────────
function showScreen(target) {
  [screenWelcome, screenQuiz, screenResult].forEach((screen) => {
    screen.classList.toggle('active', screen === target);
  });

  state.screen = target === screenWelcome ? 'welcome'
               : target === screenQuiz    ? 'quiz'
               : 'result';
  document.body.dataset.screen = state.screen;
  saveState();
}

// ── 9. VALIDASI NAMA ─────────────────────────────────────────
function validateName() {
  const value = inputName.value.trim();

  if (!value) {
    nameError.classList.remove('hidden');
    inputName.classList.add('error');
    inputName.setAttribute('aria-invalid', 'true');
    inputName.focus();
    return false;
  }

  nameError.classList.add('hidden');
  inputName.classList.remove('error');
  inputName.removeAttribute('aria-invalid');
  return true;
}

inputName.addEventListener('input', () => {
  if (inputName.value.trim()) {
    nameError.classList.add('hidden');
    inputName.classList.remove('error');
    inputName.removeAttribute('aria-invalid');
  }
});

inputName.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    btnStart.click();
  }
});

function displayName() {
  return state.userName || 'Penjelajah';
}

// ── 10. TIMER (berbasis timestamp, akurat di background tab) ─
function startTimer() {
  stopTimer();

  // Saat melanjutkan quiz yang tersimpan, pakai deadline lama.
  if (!state.endsAt || state.totalSeconds <= 0) {
    state.endsAt = Date.now() + state.totalSeconds * 1000;
  }

  lastSavedSecond = -1;
  tickTimer();
  timerInterval = setInterval(tickTimer, 250);
}

function tickTimer() {
  const remaining = Math.max(0, Math.ceil((state.endsAt - Date.now()) / 1000));
  state.totalSeconds = remaining;
  renderTimer();

  if (remaining !== lastSavedSecond) {
    lastSavedSecond = remaining;
    saveState();
  }

  if (remaining <= 0) {
    stopTimer();
    finishQuiz();
  }
}

function renderTimer() {
  const minutes = Math.floor(state.totalSeconds / 60);
  const seconds = state.totalSeconds % 60;

  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  timerWrap.classList.remove('warning', 'urgent');
  timerWrap.setAttribute('aria-label', `Sisa waktu ${timerDisplay.textContent}`);

  if (state.totalSeconds <= 60)            timerWrap.classList.add('urgent');
  else if (state.totalSeconds <= 5 * 60)   timerWrap.classList.add('warning');
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
}

// ── 11. BUBBLE PROGRES ──────────────────────────────────────
function buildProgressBubbles() {
  progressBubbles.innerHTML = '';
  totalQEl.textContent = questions.length;
  if (progressBar) progressBar.setAttribute('aria-valuemax', String(questions.length));

  for (let i = 0; i < questions.length; i++) {
    const bubble = document.createElement('button');
    bubble.type = 'button';
    bubble.className = 'bubble';
    bubble.textContent = i + 1;
    bubble.setAttribute('aria-label', `Ke soal ${i + 1}`);
    bubble.addEventListener('click', () => navigateTo(i));
    progressBubbles.appendChild(bubble);
  }
}

function updateProgressBubbles() {
  const bubbles = progressBubbles.querySelectorAll('.bubble');

  bubbles.forEach((bubble, i) => {
    bubble.className = 'bubble';
    bubble.removeAttribute('aria-current');

    if (i === state.currentIndex) {
      bubble.classList.add('current');
      bubble.setAttribute('aria-current', 'step');
    } else if (state.userAnswers[i] !== null) {
      bubble.classList.add('answered');
    }
  });
}

// ── 12. RENDER SOAL ──────────────────────────────────────────
function renderQuestion(index, direction = 'none') {
  if (renderFrame) cancelAnimationFrame(renderFrame);

  const question = questions[index];

  // Animasi keluar
  questionCard.style.transition = 'none';
  questionCard.style.opacity = '0';
  if (direction === 'next')      questionCard.style.transform = 'translateX(24px)';
  else if (direction === 'prev') questionCard.style.transform = 'translateX(-24px)';
  else                           questionCard.style.transform = 'translateY(8px)';

  renderFrame = requestAnimationFrame(() => {
    renderFrame = 0;

    questionTag.textContent = question.category;
    questionTag.className = `question-tag ${question.category.toLowerCase()}`;
    questionText.innerHTML = question.text;
    currentQEl.textContent = index + 1;
    if (currentQ2El) currentQ2El.textContent = index + 1;

    // Bangun pilihan jawaban
    optionsGrid.innerHTML = '';
    question.options.forEach((option, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn' + (state.userAnswers[index] === i ? ' selected' : '');
      btn.setAttribute('aria-pressed', String(state.userAnswers[index] === i));

      const textOnly = option.replace(/^[A-E]\.\s*/, '');
      btn.innerHTML = `
        <span class="option-key" aria-hidden="true">${OPTION_KEYS[i]}</span>
        <span class="option-text">${textOnly}</span>
      `;
      btn.addEventListener('click', (e) => {
        selectOption(i);
        addRipple(btn, e);
      });
      optionsGrid.appendChild(btn);
    });

    const pct = ((index + 1) / questions.length) * 100;
    progressFill.style.width = `${pct}%`;
    if (progressBar) {
      progressBar.setAttribute('aria-valuenow', String(index + 1));
      progressBar.setAttribute('aria-valuemax', String(questions.length));
    }
    updateProgressBubbles();
    updateNavButtons();

    // Animasi masuk
    questionCard.style.transition = 'transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.35s ease';
    questionCard.style.transform = 'translate(0, 0)';
    questionCard.style.opacity = '1';
  });
}

// ── 13. PILIH JAWABAN ────────────────────────────────────────
function selectOption(optionIndex) {
  state.userAnswers[state.currentIndex] = optionIndex;
  saveState();

  const buttons = optionsGrid.querySelectorAll('.option-btn');
  buttons.forEach((btn, i) => {
    const isSelected = i === optionIndex;
    btn.classList.toggle('selected', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  updateProgressBubbles();
}

// ── 14. NAVIGASI ─────────────────────────────────────────────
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

btnPrev.addEventListener('click', (e) => {
  if (state.currentIndex > 0) {
    addRipple(btnPrev, e);
    navigateTo(state.currentIndex - 1, 'prev');
  }
});

btnNext.addEventListener('click', (e) => {
  if (state.currentIndex < questions.length - 1) {
    addRipple(btnNext, e);
    navigateTo(state.currentIndex + 1, 'next');
  }
});

// ── 15. MULAI QUIZ ───────────────────────────────────────────
btnStart.addEventListener('click', (e) => {
  if (!validateName()) return;
  addRipple(btnStart, e);

  state.userName      = inputName.value.trim();
  state.currentIndex  = 0;
  state.userAnswers   = new Array(questions.length).fill(null);
  state.totalSeconds  = QUIZ_DURATION;
  state.endsAt        = Date.now() + QUIZ_DURATION * 1000;
  state.quizStarted   = true;

  userGreeting.textContent = `Selamat Berpetualang, ${displayName()}!`;
  showScreen(screenQuiz);
  buildProgressBubbles();
  renderQuestion(0, 'none');
  renderTimer();
  startTimer();
  tryAutoplay();
});

// ── 16. SELESAIKAN QUIZ ──────────────────────────────────────
btnFinish.addEventListener('click', (e) => {
  addRipple(btnFinish, e);

  const answered   = state.userAnswers.filter((answer) => answer !== null).length;
  const unanswered = questions.length - answered;

  if (unanswered > 0) {
    finishUnanswered.classList.remove('hidden');
    unansweredCount.textContent = unanswered;
  } else {
    finishUnanswered.classList.add('hidden');
  }

  popupFinish.classList.remove('hidden');
});

btnPopupCancel.addEventListener('click', () => popupFinish.classList.add('hidden'));

btnPopupConfirm.addEventListener('click', (e) => {
  addRipple(btnPopupConfirm, e);
  popupFinish.classList.add('hidden');
  finishQuiz();
});

function finishQuiz() {
  if (state.screen === 'result') return;

  stopTimer();
  popupFinish.classList.add('hidden');
  state.quizStarted = false;
  calculateResult();
  showScreen(screenResult);
  spawnConfetti();
}

// ── 17. HITUNG HASIL ─────────────────────────────────────────
function calculateResult() {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  questions.forEach((question, i) => {
    const answer = state.userAnswers[i];
    if (answer === null)              skipped++;
    else if (answer === question.answer) correct++;
    else                              wrong++;
  });

  const score = Math.round((correct / questions.length) * 100);

  resultUserName.textContent = state.userName ? `✦ ${state.userName} ✦` : '';
  correctCount.textContent = correct;
  wrongCount.textContent = wrong;
  skippedCount.textContent = skipped;

  // Mulai animasi ring dari nol
  scoreRing.style.transition = 'none';
  scoreRing.style.strokeDasharray = String(RING_LENGTH);
  scoreRing.style.strokeDashoffset = String(RING_LENGTH);
  scoreNumber.textContent = '0';

  setTimeout(() => {
    animateNumber(scoreNumber, 0, score, 2000);

    const offset = RING_LENGTH - (score / 100) * RING_LENGTH;
    scoreRing.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.4, 0, 0.2, 1)';
    scoreRing.style.strokeDashoffset = String(offset);
  }, 600);

  const first = state.userName ? state.userName.split(' ')[0] : 'Penjelajah';
  let grade;
  let message;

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

  resultGrade.textContent = grade;
  resultMessage.textContent = message;  // textContent = aman dari HTML injection

  state.screen = 'result';
  saveState();
}

function animateNumber(el, from, to, duration) {
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * ease);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

// ── 18. CONFETTI ────────────────────────────────────────────
let confettiTimer = null;

function spawnConfetti() {
  if (!confettiWrap) return;
  confettiWrap.innerHTML = '';
  if (confettiTimer) clearTimeout(confettiTimer);

  const colors = ['#e8c878', '#4a7c59', '#6aadd5', '#c8a882', '#f0c860', '#7db88a', '#a8cce4', '#fef3c0'];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    const size  = Math.random() * 8 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left  = Math.random() * 100;
    const delay = Math.random() * 2;
    const dur   = 2.5 + Math.random() * 2;
    const rot   = Math.random() * 720 - 360;
    const h     = Math.random() > 0.5 ? size : size * 0.4;

    piece.className = 'confetti-piece';
    piece.style.cssText = `
      width:${size}px; height:${h}px;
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

  confettiTimer = setTimeout(() => {
    if (confettiWrap) confettiWrap.innerHTML = '';
  }, 5000);
}

// ── 19. ULANGI ───────────────────────────────────────────────
btnRetry.addEventListener('click', (e) => {
  addRipple(btnRetry, e);

  stopTimer();
  state = createDefaultState();

  timerDisplay.textContent = '30:00';
  timerWrap.className = 'timer-wrap';

  scoreRing.style.transition = 'none';
  scoreRing.style.strokeDasharray = String(RING_LENGTH);
  scoreRing.style.strokeDashoffset = String(RING_LENGTH);
  scoreNumber.textContent = '0';

  inputName.value = '';
  nameError.classList.add('hidden');
  inputName.classList.remove('error');
  inputName.removeAttribute('aria-invalid');

  showScreen(screenWelcome);
});

// ── 20. SHORTCUT KEYBOARD ───────────────────────────────────
function isTypingTarget(target) {
  return target instanceof HTMLElement &&
    (target.matches('input, textarea, select') || target.isContentEditable);
}

document.addEventListener('keydown', (e) => {
  // Popup konfirmasi lebih dulu
  if (!popupFinish.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      e.preventDefault();
      popupFinish.classList.add('hidden');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      popupFinish.classList.add('hidden');
      finishQuiz();
    }
    return;
  }

  // Toggle musik di mana saja (kecuali saat mengetik)
  if (!isTypingTarget(e.target) && !e.ctrlKey && !e.metaKey && !e.altKey &&
      (e.key === 'm' || e.key === 'M')) {
    toggleMusic();
    return;
  }

  if (!state.quizStarted || !screenQuiz.classList.contains('active')) return;
  if (isTypingTarget(e.target)) return;

  const keyMap = { a: 0, b: 1, c: 2, d: 3, e: 4 };
  const key = e.key.toLowerCase();

  if (keyMap[key] !== undefined) {
    selectOption(keyMap[key]);
  } else if (e.key === 'ArrowRight') {
    if (state.currentIndex < questions.length - 1) navigateTo(state.currentIndex + 1, 'next');
  } else if (e.key === 'ArrowLeft') {
    if (state.currentIndex > 0) navigateTo(state.currentIndex - 1, 'prev');
  } else if (e.key === 'Enter' && e.ctrlKey) {
    btnFinish.click();
  }
});

// ── 21. INISIALISASI ─────────────────────────────────────────
function initApp() {
  createParticles();
  setMusicUI(false);

  const statQuestions = $('statQuestions');
  if (statQuestions) statQuestions.textContent = questions.length;

  // Sinkronkan panjang ring skor dengan lingkar aslinya
  scoreRing.style.strokeDasharray = String(RING_LENGTH);
  scoreRing.style.strokeDashoffset = String(RING_LENGTH);

  const hadSaved = loadState();

  if (hadSaved && state.screen === 'quiz' && state.quizStarted) {
    inputName.value = state.userName;
    userGreeting.textContent = `Selamat Berpetualang, ${displayName()}!`;
    showScreen(screenQuiz);
    buildProgressBubbles();
    renderQuestion(state.currentIndex, 'none');
    startTimer();
    tryAutoplay();
  } else if (hadSaved && state.screen === 'result') {
    showScreen(screenResult);
    calculateResult();
    spawnConfetti();
  } else {
    state = createDefaultState();
    inputName.value = '';
    showScreen(screenWelcome);
  }

  // Buka audio pada interaksi pertama (kebijakan autoplay browser)
  document.addEventListener('click', () => {
    if (!musicPlaying && audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().then(() => {
        if (!musicPlaying) {
          fadeMusic(0.28, 2);
          setMusicUI(true);
        }
      }).catch(() => { /* abaikan */ });
    }
  }, { once: true });
}

// ── BOOT ─────────────────────────────────────────────────────
initApp();
