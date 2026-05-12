/* ============================================================
   NEW_FEATURES.JS — NAK MUAY
   Fixed: anatomy + quiz now correctly re-render on langchange
============================================================ */

/* ── Scroll Reveal ── */
(function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ============================================================
   FEATURE 1: FIGHTER DNA TIMELINE SCROLL BUTTONS
============================================================ */
(function initTimeline() {
  const prev  = document.getElementById('tlPrev');
  const next  = document.getElementById('tlNext');
  const track = document.getElementById('timelineTrack');
  if (!prev || !next || !track) return;

  prev.addEventListener('click', () => track.scrollBy({ left: -300, behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left:  300, behavior: 'smooth' }));
})();

/* ============================================================
   FEATURE 2: TECHNIQUE ANATOMY INTERACTIVE
============================================================ */
const ANATOMY_DATA = {
  th: {
    fist: {
      tag: "WEAPON 01 · หมัด", title: "Punch · หมัดตรง",
      stats: [
        { num: "800",  unit: "N",     label: "แรงกระแทก" },
        { num: "12",   unit: "m/s",   label: "ความเร็ว" },
        { num: "0.05", unit: "sec",   label: "เวลากระแทก" },
      ],
      desc: "หมัดตรงในมวยไทยใช้การหมุนสะโพกและไหล่เต็มที่ สร้างแรงเทียบเท่าน้ำหนัก 80 กก.",
      tag2: "ใช้ใน: ระยะกลาง · ระยะไกล",
    },
    elbow: {
      tag: "WEAPON 02 · ศอก", title: "Elbow · ศอกตี",
      stats: [
        { num: "1700", unit: "N",       label: "แรงกระแทก" },
        { num: "3×",   unit: "harder",  label: "กว่าหมัด" },
        { num: "90%",  unit: "KO rate", label: "ในระยะประชิด" },
      ],
      desc: "กระดูกศอกแข็งกว่าหมัด 3 เท่า ทำบาดแผลฉีกได้ในระยะที่หมัดทำงานไม่ได้",
      tag2: "อันตรายที่สุด · ระยะประชิด",
    },
    knee: {
      tag: "WEAPON 03 · เข่า", title: "Knee · เข่าตรง",
      stats: [
        { num: "1200",   unit: "N",    label: "แรงกระแทก" },
        { num: "Clinch", unit: "100%", label: "ใช้ใน" },
        { num: "MMA",    unit: "#1",   label: "เหตุผลนำมาใช้" },
      ],
      desc: "เข่าตรง เข่าลอย เข่าเฉียง — ใช้ใน clinch ที่คู่ต่อสู้หนีไม่ได้",
      tag2: "ใช้ใน: Clinch · ระยะประชิด",
    },
    kick: {
      tag: "WEAPON 04 · เตะ", title: "Roundhouse Kick · เตะกลม",
      stats: [
        { num: "9000", unit: "N",       label: "แรงกระแทก" },
        { num: "50",   unit: "bricks",  label: "แรงเทียบเท่า" },
        { num: "140",  unit: "km/h",    label: "ความเร็วแข้ง" },
      ],
      desc: "Roundhouse kick ที่ทรงพลังที่สุดในโลกกีฬา สร้างแรงมากกว่าทุบอิฐ 50 ก้อน",
      tag2: "Signature move ของมวยไทย",
    },
    foot: {
      tag: "WEAPON 05 · เตะหน้า", title: "Teep · เตะหน้า",
      stats: [
        { num: "600",   unit: "N",       label: "แรงดัน" },
        { num: "Range", unit: "ctrl",    label: "ควบคุมระยะ" },
        { num: "Off",   unit: "balance", label: "ทำให้เสียหลัก" },
      ],
      desc: "Teep คือ jab ของขา ใช้ควบคุมระยะและสร้างโอกาสโจมตี",
      tag2: "ระยะไกล · ป้องกัน",
    },
    clinch: {
      tag: "WEAPON 06-08 · Clinch", title: "Plum Position · คลิ้นช์",
      stats: [
        { num: "100%",   unit: "ctrl",  label: "ควบคุม" },
        { num: "Unique", unit: "to MT", label: "เฉพาะมวยไทย" },
        { num: "MMA",    unit: "top 1", label: "ที่ใช้มากสุด" },
      ],
      desc: "Plum Position คือองค์ความรู้ที่ไม่มีในกีฬาใดในโลก ควบคุมคู่ต่อสู้ได้ 100%",
      tag2: "เฉพาะมวยไทย · ระยะประชิด",
    },
  },

  en: {
    fist: {
      tag: "WEAPON 01 · Punch", title: "Punch · Straight Fist",
      stats: [
        { num: "800",  unit: "N",     label: "Impact Force" },
        { num: "12",   unit: "m/s",   label: "Speed" },
        { num: "0.05", unit: "sec",   label: "Contact Time" },
      ],
      desc: "The Muay Thai straight punch uses full hip and shoulder rotation, generating force equivalent to 80 kg of pressure.",
      tag2: "Range: Mid · Long",
    },
    elbow: {
      tag: "WEAPON 02 · Elbow", title: "Elbow Strike",
      stats: [
        { num: "1700", unit: "N",       label: "Impact Force" },
        { num: "3×",   unit: "harder",  label: "than a fist" },
        { num: "90%",  unit: "KO rate", label: "at close range" },
      ],
      desc: "The elbow bone is 3× harder than the fist, cutting at close range where punches cannot reach.",
      tag2: "Most dangerous · Close range",
    },
    knee: {
      tag: "WEAPON 03 · Knee", title: "Knee Strike",
      stats: [
        { num: "1200",   unit: "N",    label: "Impact Force" },
        { num: "Clinch", unit: "100%", label: "Used in" },
        { num: "MMA",    unit: "#1",   label: "Top reason adopted" },
      ],
      desc: "Straight knee, flying knee, diagonal knee — used in clinch where opponents cannot escape.",
      tag2: "Range: Clinch · Close",
    },
    kick: {
      tag: "WEAPON 04 · Kick", title: "Roundhouse Kick",
      stats: [
        { num: "9000", unit: "N",       label: "Impact Force" },
        { num: "50",   unit: "bricks",  label: "Equivalent force" },
        { num: "140",  unit: "km/h",    label: "Shin speed" },
      ],
      desc: "The most powerful roundhouse kick in sport — generating more force than breaking 50 bricks.",
      tag2: "Muay Thai signature move",
    },
    foot: {
      tag: "WEAPON 05 · Teep", title: "Teep · Push Kick",
      stats: [
        { num: "600",   unit: "N",       label: "Push Force" },
        { num: "Range", unit: "ctrl",    label: "Range control" },
        { num: "Off",   unit: "balance", label: "Off-balances opponent" },
      ],
      desc: "The Teep is the jab of the leg — used to control range and create attacking opportunities.",
      tag2: "Long range · Defensive",
    },
    clinch: {
      tag: "WEAPON 06-08 · Clinch", title: "Plum Position · Clinch",
      stats: [
        { num: "100%",   unit: "ctrl",  label: "Control" },
        { num: "Unique", unit: "to MT", label: "Muay Thai only" },
        { num: "MMA",    unit: "top 1", label: "Most used" },
      ],
      desc: "The Plum Position is knowledge found in no other sport — 100% control of the opponent.",
      tag2: "Muay Thai exclusive · Close range",
    },
  }
};

function buildAnatomyPanel(id) {
  const lang = localStorage.getItem('nakmuay_lang') || 'th';
  const data = (ANATOMY_DATA[lang] || ANATOMY_DATA.th)[id];
  if (!data) return null;

  const panel = document.createElement('div');
  panel.className = 'anatomy-panel';
  panel.innerHTML = `
    <span class="card-tag">${data.tag}</span>
    <h3>${data.title}</h3>
    <div class="anat-stat-row">
      ${data.stats.map(s => `
        <div class="anat-stat">
          <div class="anat-num">${s.num}</div>
          <div class="anat-unit">${s.unit}</div>
          <div class="anat-label">${s.label}</div>
        </div>
      `).join('')}
    </div>
    <p>${data.desc}</p>
    <div class="anat-tag">${data.tag2}</div>
  `;
  return panel;
}

(function initAnatomy() {
  const spots   = document.querySelectorAll('.anatomy-spot');
  const infoBox = document.getElementById('anatomyInfo');
  if (!spots.length || !infoBox) return;

  let activeId = null;

  function showPanel(id) {
    activeId = id;
    spots.forEach(s => s.classList.remove('active'));
    const activeSpot = document.querySelector(`.anatomy-spot[data-weapon="${id}"]`);
    if (activeSpot) activeSpot.classList.add('active');

    infoBox.innerHTML = '';
    const panel = buildAnatomyPanel(id);
    if (panel) infoBox.appendChild(panel);
  }

  spots.forEach(spot => {
    spot.addEventListener('click', () => showPanel(spot.dataset.weapon));
  });

  // Re-render panel in new language when user switches
  document.addEventListener('langchange', () => {
    if (activeId) showPanel(activeId);
  });
})();

/* ============================================================
   FEATURE 4: SOUND OF MUAY THAI (Web Audio API)
============================================================ */
let audioCtx    = null;
let drumInterval = null;
let ambientOsc  = null;
let isSoundPlaying = false;

function toggleSound() {
  isSoundPlaying ? stopSound() : startSound();
}

function startSound() {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    // Ambient drone — low rumble
    ambientOsc = audioCtx.createOscillator();
    const ambientGain = audioCtx.createGain();
    ambientOsc.type = 'sine';
    ambientOsc.frequency.setValueAtTime(60, audioCtx.currentTime);
    ambientGain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    ambientOsc.connect(ambientGain);
    ambientGain.connect(audioCtx.destination);
    ambientOsc.start();

    // Second ambient layer
    const osc2  = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(90, audioCtx.currentTime);
    gain2.gain.setValueAtTime(0.03, audioCtx.currentTime);
    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);
    osc2.start();

    // Drum pattern — klong muay style
    let beat = 0;
    const pattern = [1, 0, 0.5, 0, 1, 0, 0.5, 1];

    drumInterval = setInterval(() => {
      const vol = pattern[beat % pattern.length];
      if (vol > 0) playDrum(audioCtx, vol);
      beat++;
    }, 300);

    isSoundPlaying = true;
    updateSoundUI(true);

  } catch (e) {
    console.warn('Audio not supported:', e);
  }
}

function playDrum(ctx, volume) {
  const bufferSize = ctx.sampleRate * 0.12;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data   = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.04));
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume * 0.35, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(280, ctx.currentTime);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

function stopSound() {
  if (drumInterval) { clearInterval(drumInterval); drumInterval = null; }
  if (ambientOsc)   { try { ambientOsc.stop(); } catch(e) {} ambientOsc = null; }
  if (audioCtx)     { audioCtx.close(); audioCtx = null; }
  isSoundPlaying = false;
  updateSoundUI(false);
}

function updateSoundUI(playing) {
  const toggle  = document.getElementById('soundToggle');
  const viz     = document.getElementById('soundViz');
  if (!toggle || !viz) return;

  const playEl  = toggle.querySelector('.sound-play');
  const pauseEl = toggle.querySelector('.sound-pause');

  if (playing) {
    if (playEl)  playEl.style.display  = 'none';
    if (pauseEl) pauseEl.style.display = 'inline';
    viz.classList.add('playing');
  } else {
    if (playEl)  playEl.style.display  = 'inline';
    if (pauseEl) pauseEl.style.display = 'none';
    viz.classList.remove('playing');
  }
}

/* ============================================================
   FEATURE 5: WARRIOR RANK QUIZ
============================================================ */
const RANK_QUIZ = {
  th: {
    questions: [
      {
        q: "คุณเริ่มสนใจมวยไทยครั้งแรกจากอะไร?",
        opts: [
          { text: "🎬 หนัง / สื่อบันเทิง",          score: 3 },
          { text: "🥊 ดูการแข่งขันสด",               score: 4 },
          { text: "📚 อ่านหนังสือ / ประวัติศาสตร์",  score: 2 },
          { text: "💪 เริ่มฝึกเอง",                  score: 5 },
        ]
      },
      {
        q: "คุณรู้จัก 'Wai Kru' ดีแค่ไหน?",
        opts: [
          { text: "❓ ไม่รู้จักเลย",                 score: 1 },
          { text: "📖 รู้จักแต่ไม่เคยทำ",            score: 2 },
          { text: "👀 เคยดูและเข้าใจความหมาย",        score: 3 },
          { text: "🙏 ฝึกและทำทุกครั้งก่อนซ้อม",     score: 5 },
        ]
      },
      {
        q: "คุณฝึกมวยไทยสัปดาห์ละกี่ครั้ง?",
        opts: [
          { text: "🤔 ยังไม่ได้ฝึก", score: 1 },
          { text: "1️⃣ 1-2 ครั้ง",    score: 2 },
          { text: "3️⃣ 3-4 ครั้ง",    score: 4 },
          { text: "🔥 ทุกวัน",        score: 5 },
        ]
      },
      {
        q: "อาวุธใดที่คุณคิดว่าตัวเองเก่งที่สุด?",
        opts: [
          { text: "👊 หมัด Punch",       score: 2 },
          { text: "🦵 เตะ Kick",         score: 3 },
          { text: "⚡ ศอก Elbow",         score: 4 },
          { text: "🏆 ทุกอาวุธสมดุล",    score: 5 },
        ]
      },
      {
        q: "เป้าหมายสูงสุดของคุณในมวยไทยคืออะไร?",
        opts: [
          { text: "💪 ออกกำลังกายให้สุขภาพดี", score: 2 },
          { text: "🎯 แข่งขันสมัครเล่น",        score: 3 },
          { text: "🥊 แข่งขันระดับมืออาชีพ",    score: 4 },
          { text: "🌏 แชมป์โลก",                score: 5 },
        ]
      }
    ],
    ranks: [
      { min: 5,  max: 9,  rank: "NAK MUAY ROOKIE",   emoji: "🌱", desc: "คุณเพิ่งเริ่มต้นการเดินทาง — ทุกตำนานเริ่มจากจุดนี้",       badge: "BEGINNER · เพิ่งเริ่ม" },
      { min: 10, max: 14, rank: "NAK MUAY FIGHTER",  emoji: "🥋", desc: "คุณมีไฟในหัวใจ — ฝึกต่อไปแล้วคุณจะสร้างตำนาน",          badge: "FIGHTER · นักรบ" },
      { min: 15, max: 18, rank: "NAK MUAY CHAMPION", emoji: "🏆", desc: "คุณเข้าใจทั้งศาสตร์และศิลป์ — มวยไทยอยู่ในสายเลือดแล้ว", badge: "CHAMPION · แชมเปี้ยน" },
      { min: 19, max: 25, rank: "NAK MUAY LEGEND",   emoji: "👑", desc: "คุณคือตำนาน — ผู้รู้ ผู้ฝึก ผู้รักษามรดกของมวยไทย",      badge: "LEGEND · ตำนาน" },
    ],
    questionLabel: (cur, tot) => `QUESTION ${cur} / ${tot}`,
    resetBtn: "ทำใหม่อีกครั้ง ↺",
  },

  en: {
    questions: [
      {
        q: "What first got you interested in Muay Thai?",
        opts: [
          { text: "🎬 Films / Entertainment",     score: 3 },
          { text: "🥊 Watching live fights",       score: 4 },
          { text: "📚 Books / History",            score: 2 },
          { text: "💪 Started training",           score: 5 },
        ]
      },
      {
        q: "How well do you know the 'Wai Kru'?",
        opts: [
          { text: "❓ Never heard of it",                    score: 1 },
          { text: "📖 Know it but never performed it",       score: 2 },
          { text: "👀 Watched it and understand its meaning", score: 3 },
          { text: "🙏 Practise it before every session",     score: 5 },
        ]
      },
      {
        q: "How many times a week do you train Muay Thai?",
        opts: [
          { text: "🤔 Not training yet", score: 1 },
          { text: "1️⃣ 1-2 times",        score: 2 },
          { text: "3️⃣ 3-4 times",        score: 4 },
          { text: "🔥 Every day",         score: 5 },
        ]
      },
      {
        q: "Which weapon do you feel strongest in?",
        opts: [
          { text: "👊 Punch",        score: 2 },
          { text: "🦵 Kick",         score: 3 },
          { text: "⚡ Elbow",        score: 4 },
          { text: "🏆 All balanced", score: 5 },
        ]
      },
      {
        q: "What is your ultimate goal in Muay Thai?",
        opts: [
          { text: "💪 Fitness & health",    score: 2 },
          { text: "🎯 Amateur competition", score: 3 },
          { text: "🥊 Professional fights", score: 4 },
          { text: "🌏 World champion",      score: 5 },
        ]
      }
    ],
    ranks: [
      { min: 5,  max: 9,  rank: "NAK MUAY ROOKIE",   emoji: "🌱", desc: "You're just beginning — every legend started here.",                  badge: "BEGINNER" },
      { min: 10, max: 14, rank: "NAK MUAY FIGHTER",  emoji: "🥋", desc: "You have fire in your heart — keep training, build your legend.",     badge: "FIGHTER" },
      { min: 15, max: 18, rank: "NAK MUAY CHAMPION", emoji: "🏆", desc: "You grasp both the science and the art — Muay Thai is in your blood.", badge: "CHAMPION" },
      { min: 19, max: 25, rank: "NAK MUAY LEGEND",   emoji: "👑", desc: "You are the legend — keeper of knowledge, practitioner, guardian of the heritage.", badge: "LEGEND" },
    ],
    questionLabel: (cur, tot) => `QUESTION ${cur} / ${tot}`,
    resetBtn: "Try Again ↺",
  }
};

let currentQ   = 0;
let totalScore = 0;

function getRankQuizData() {
  const lang = localStorage.getItem('nakmuay_lang') || 'th';
  return RANK_QUIZ[lang] || RANK_QUIZ.th;
}

function answerQuiz(score) {
  // mark chosen button
  if (event && event.target) event.target.classList.add('chosen');

  totalScore += score;
  currentQ++;

  setTimeout(() => {
    const data = getRankQuizData();
    if (currentQ < data.questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 400);
}

function renderQuestion() {
  const data  = getRankQuizData();
  const q     = data.questions[currentQ];
  const qNum  = document.getElementById('quizQNum');
  const qText = document.getElementById('quizQuestion');
  const opts  = document.getElementById('quizOptions');
  const prog  = document.getElementById('quizProgress');
  if (!qNum || !qText || !opts || !prog) return;

  qNum.textContent  = data.questionLabel(currentQ + 1, data.questions.length);
  qText.textContent = q.q;
  prog.style.width  = `${((currentQ + 1) / data.questions.length) * 100}%`;

  opts.innerHTML = q.opts.map(o =>
    `<button class="quiz-opt" onclick="answerQuiz(${o.score})">${o.text}</button>`
  ).join('');
}

function showResult() {
  const data   = getRankQuizData();
  const card   = document.getElementById('quizCard');
  const result = document.getElementById('quizResult');
  if (!card || !result) return;

  const rank = data.ranks.find(r => totalScore >= r.min && totalScore <= r.max)
             || data.ranks[data.ranks.length - 1];

  document.getElementById('resultEmblem').textContent = rank.emoji;
  document.getElementById('resultRank').textContent   = rank.rank;
  document.getElementById('resultDesc').textContent   = rank.desc;
  document.getElementById('resultBadge').textContent  = rank.badge;

  const resetBtn = result.querySelector('[onclick="resetQuiz()"]');
  if (resetBtn) resetBtn.textContent = data.resetBtn;

  document.getElementById('quizProgress').style.width = '100%';
  card.style.display   = 'none';
  result.style.display = 'flex';
}

function resetQuiz() {
  currentQ   = 0;
  totalScore = 0;

  const card   = document.getElementById('quizCard');
  const result = document.getElementById('quizResult');
  if (!card || !result) return;

  result.style.display = 'none';
  card.style.display   = 'flex';
  renderQuestion();
}

// init quiz on page load
document.addEventListener('DOMContentLoaded', () => {
  renderQuestion();
});

// re-render quiz when language switches
document.addEventListener('langchange', () => {
  currentQ   = 0;
  totalScore = 0;

  const card   = document.getElementById('quizCard');
  const result = document.getElementById('quizResult');
  if (!card || !result) return;

  result.style.display = 'none';
  card.style.display   = 'flex';
  renderQuestion();
});

/* ============================================================
   FEATURE 6: TROPHY TOOLTIP
============================================================ */
(function initTrophy() {
  const tooltip = document.getElementById('trophyTooltip');
  const items   = document.querySelectorAll('.trophy-item');
  if (!tooltip || !items.length) return;

  items.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      tooltip.textContent = item.dataset.info || '';
      tooltip.classList.add('visible');
      tooltip.style.left = (e.clientX + 16) + 'px';
      tooltip.style.top  = (e.clientY - 10) + 'px';
    });
    item.addEventListener('mouseleave', () => {
      tooltip.classList.remove('visible');
    });
  });
})();