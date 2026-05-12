/* ════════════════════════════════════════════════════════════
   CULTURE.JS — NAK MUAY
   Sections:
   01 · Init & Globals
   02 · Progress Bar
   03 · Hero — Canvas Particles + Parallax
   04 · Stats Counter
   05 · Reveal Animations (IntersectionObserver)
   06 · Pillar Cards — 3D Flip
   07 · Ritual Accordion
   08 · Timeline — Horizontal Drag
   09 · Cinematic Quote Words
   10 · Quiz Engine  ← now fully i18n
   11 · Sarama Audio Simulation
════════════════════════════════════════════════════════════ */


/* ─── 01 · INIT ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initProgress();
  initParticles();
  initParallax();
  initStats();
  initReveal();
  initFlipCards();
  initRitualAccordion();
  initTimelineDrag();
  initQuoteWords();
  initQuiz();
  initSarama();
});


/* ─── 02 · PROGRESS BAR ───────────────────────────────────── */
function initProgress() {
  const bar = document.getElementById('cultureProgress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress  = scrolled / maxScroll;
    bar.style.transform = `scaleX(${progress})`;

    // Navbar blur on scroll
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', scrolled > 60);
  }, { passive: true });
}


/* ─── 03 · HERO — PARTICLES + PARALLAX ───────────────────── */
function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 60; i++) {
    particles.push({
      x:    Math.random() * W,
      y:    Math.random() * H,
      r:    Math.random() * 1.5 + 0.3,
      vx:   (Math.random() - 0.5) * 0.3,
      vy:  -(Math.random() * 0.6 + 0.2),
      op:   Math.random() * 0.5 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      if (p.x < -5) p.x = W + 5;
      if (p.x > W + 5) p.x = -5;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212,175,55,${p.op})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}

function initParallax() {
  const bg      = document.getElementById('heroBg');
  const content = document.querySelector('.c-hero__content');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (bg)      bg.style.transform      = `scale(1.08) translateY(${y * 0.25}px)`;
    if (content) content.style.transform = `translateY(${y * 0.12}px)`;
  }, { passive: true });
}


/* ─── 04 · STATS COUNTER ──────────────────────────────────── */
function initStats() {
  const items = document.querySelectorAll('.c-stats__item');
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el     = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const lang   = getCurrentLang();
      const suffix = lang === 'th'
        ? el.dataset.suffixTh || el.dataset.suffix || ''
        : el.dataset.suffixEn || el.dataset.suffix || '';
      const numEl  = el.querySelector('.c-stats__num');
      const dur    = 1800;
      const start  = performance.now();

      function step(now) {
        const pct   = Math.min((now - start) / dur, 1);
        const ease  = 1 - Math.pow(1 - pct, 3);
        const value = Math.round(ease * target);
        numEl.textContent = value + suffix;
        if (pct < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  items.forEach(item => observer.observe(item));
}


/* ─── 05 · REVEAL ANIMATIONS ──────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  );
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = entry.target.style.getPropertyValue('--delay') || '0s';
      entry.target.style.transitionDelay = delay;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  els.forEach(el => observer.observe(el));
}


/* ─── 06 · PILLAR CARDS — 3D FLIP ────────────────────────── */
function initFlipCards() {
  document.querySelectorAll('[data-flip]').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });

    card.addEventListener('mousemove', e => {
      if (card.classList.contains('flipped')) return;
      const rect = card.getBoundingClientRect();
      const xPct = (e.clientX - rect.left) / rect.width  - 0.5;
      const yPct = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(1200px) rotateY(${xPct * 14}deg) rotateX(${-yPct * 8}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('flipped')) return;
      card.style.transform = '';
    });
  });

  const saramaCardBtn = document.getElementById('saramaBtnCard');
  if (saramaCardBtn) {
    saramaCardBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      toggleSarama();
    });
  }
}


/* ─── 07 · RITUAL ACCORDION ──────────────────────────────── */
function initRitualAccordion() {
  const steps = document.querySelectorAll('.ritual-step');
  if (!steps.length) return;

  steps.forEach(step => {
    const header = step.querySelector('.ritual-step__header');
    header.addEventListener('click', () => {
      const isActive = step.classList.contains('active');
      steps.forEach(s => s.classList.remove('active'));
      if (!isActive) step.classList.add('active');
    });
  });
}


/* ─── 08 · TIMELINE — HORIZONTAL DRAG ────────────────────── */
function initTimelineDrag() {
  const wrapper = document.getElementById('timelineWrapper');
  const hint    = document.getElementById('tlDragHint');
  if (!wrapper) return;

  let isDown = false, startX, scrollLeft;

  wrapper.addEventListener('mousedown', e => {
    isDown = true;
    wrapper.classList.add('dragging');
    startX     = e.pageX - wrapper.offsetLeft;
    scrollLeft = wrapper.scrollLeft;
  });

  wrapper.addEventListener('mouseleave', () => {
    isDown = false;
    wrapper.classList.remove('dragging');
  });

  wrapper.addEventListener('mouseup', () => {
    isDown = false;
    wrapper.classList.remove('dragging');
  });

  wrapper.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - wrapper.offsetLeft;
    const walk = (x - startX) * 1.5;
    wrapper.scrollLeft = scrollLeft - walk;
  });

  let touchStartX, touchScrollLeft;
  wrapper.addEventListener('touchstart', e => {
    touchStartX    = e.touches[0].pageX;
    touchScrollLeft = wrapper.scrollLeft;
  }, { passive: true });

  wrapper.addEventListener('touchmove', e => {
    const diff = touchStartX - e.touches[0].pageX;
    wrapper.scrollLeft = touchScrollLeft + diff;
  }, { passive: true });

  wrapper.addEventListener('scroll', () => {
    if (hint) hint.style.opacity = '0';
  }, { once: true, passive: true });
}


/* ─── 09 · CINEMATIC QUOTE WORDS ──────────────────────────── */
function initQuoteWords() {
  const words = document.querySelectorAll('.quote-word');
  if (!words.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      words.forEach(word => {
        const delay = parseInt(word.dataset.delay || '0', 10);
        setTimeout(() => word.classList.add('visible'), delay);
      });
      observer.disconnect();
    });
  }, { threshold: 0.4 });

  observer.observe(document.querySelector('.c-quote-cinematic'));
}


/* ─── 10 · QUIZ ENGINE (i18n) ─────────────────────────────── */

/*
  Quiz data is defined per-language.
  Each question object:
  {
    q:           string   — question text
    opts:        string[] — answer options (4 items)
    correct:     number   — index of correct answer
    explanation: string   — shown after answering
  }

  Result tiers (score as fraction of total):
  ≥ 0.8  → tier index 0
  ≥ 0.6  → tier index 1
  else   → tier index 2

  Each tier: { label, sub }
*/

const QUIZ_DATA = {
  th: {
    questions: [
      {
        q: '"นักมวย" แปลว่าอะไรในภาษาไทย?',
        opts: ['นักสู้มวยไทย', 'แชมป์ทองคำ', 'นักรบแปดอวัยวะ', 'เจ้าแห่งสังเวียน'],
        correct: 0,
        explanation: '"นักมวย" แปลตรงตัวว่า "นักชก" หรือ "นักสู้" — ผู้ที่ฝึกมวยไทยทุกคนคือนักมวย',
      },
      {
        q: 'เครื่องดนตรีชิ้นใดในวงสาระมาที่นำทำนองและกำหนดจังหวะ?',
        opts: ['กลองแขก', 'ฉิ่ง', 'ปี่ชวา', 'ระนาด'],
        correct: 2,
        explanation: 'ปี่ชวา — แคลริเน็ตที่มีต้นกำเนิดจากชวา — คือตัวนำทำนองของวงสาระมา ขับเคลื่อนความเข้มข้นทางอารมณ์ของการชก',
      },
      {
        q: 'การปิดผนึกเวทีในพิธีไหว้ครูมีจุดประสงค์อะไร?',
        opts: ['เพื่อกำหนดอาณาเขต', 'เพื่อกักวิญญาณผู้คุ้มครองไว้ภายใน', 'เพื่อข่มขู่คู่ต่อสู้', 'เพื่อถวายพระเกียรติแด่พระมหากษัตริย์'],
        correct: 1,
        explanation: 'การเดินตามเข็มนาฬิกาพร้อมมือวางบนเชือกเป็นการปิดผนึกพื้นที่ศักดิ์สิทธิ์ กักวิญญาณผู้คุ้มครองไว้ภายในและขับไล่สิ่งชั่วร้ายออกไป',
      },
      {
        q: 'บุคคลใดที่ได้รับอนุญาตให้ถอดมงคลจากนักสู้เท่านั้น?',
        opts: ['กรรมการ', 'ตัวนักสู้เอง', 'พระสงฆ์', 'ครู (ผู้ฝึกสอน)'],
        correct: 3,
        explanation: 'มีเพียงครู (ผู้ฝึกสอน) เท่านั้นที่สวมและถอดมงคลได้ การกระทำนี้ถ่ายโอนความรับผิดชอบ — นักสู้พร้อมออกสู้แล้ว',
      },
      {
        q: 'มวยไทยถือกำเนิดในอาณาจักรสุโขทัยในปีใด?',
        opts: ['พ.ศ. 1317', 'พ.ศ. 1781', 'พ.ศ. 2103', 'พ.ศ. 2325'],
        correct: 1,
        explanation: 'อาณาจักรสุโขทัย (ก่อตั้ง พ.ศ. 1781) คือที่ที่มวยไทยถือกำเนิดเป็นวิชาการต่อสู้อย่างเป็นทางการสำหรับทหารสยาม',
      },
    ],
    tiers: [
      { label: 'นักมวยตัวจริง',    sub: 'ความรู้ของคุณเชิดชูสายตระกูล สังเวียนรอคุณอยู่' },
      { label: 'บนเส้นทางนักรบ',   sub: 'คุณพกพาจิตวิญญาณไว้แล้ว จงเจาะลึกการศึกษาต่อไป' },
      { label: 'เริ่มต้นการศึกษา', sub: 'ทุกอาจารย์ล้วนเคยเป็นผู้เริ่มต้น จงกลับมาเรียนรู้' },
    ],
    next:    'ถัดไป →',
    results: 'ดูผล',
    restart: 'เริ่มใหม่',
    meta:    (cur, tot) => `ข้อที่ ${cur} จาก ${tot}`,
    score:   (s, t) => `${s}/${t}`,
    recommend: 'เราแนะนำ',
  },

  en: {
    questions: [
      {
        q: 'What does "Nak Muay" literally mean in Thai?',
        opts: ['Muay Thai fighter', 'Golden champion', 'Eight-limbed warrior', 'Master of the ring'],
        correct: 0,
        explanation: '"Nak Muay" (นักมวย) translates directly as "boxer" or "fighter" — anyone who practises Muay Thai is a Nak Muay.',
      },
      {
        q: 'Which instrument leads the Sarama orchestra and sets the tempo?',
        opts: ['Klong Khaek (drums)', 'Ching (cymbals)', 'Pi Java (clarinet)', 'Ranat (xylophone)'],
        correct: 2,
        explanation: 'The Pi Java — a Javanese-origin clarinet — is the melodic lead of the Sarama ensemble, driving the emotional intensity of the fight.',
      },
      {
        q: 'What is the purpose of sealing the ring during the Wai Kru?',
        opts: ['To mark territory', 'To trap protective spirits inside', 'To intimidate the opponent', 'To honour the king'],
        correct: 1,
        explanation: 'Walking clockwise with one hand on the rope seals the sacred space, trapping protective spirits inside and barring malevolent ones from entering.',
      },
      {
        q: 'Who is the only person permitted to remove the Mongkhon from a fighter?',
        opts: ['The referee', 'The fighter themselves', 'A Buddhist monk', 'The Kru (trainer)'],
        correct: 3,
        explanation: 'Only the Kru (trainer) may place and remove the Mongkhon. This act signals the transfer of responsibility — the fighter is now in combat.',
      },
      {
        q: 'In what year was Muay Thai recognised in Thailand\'s Sukhothai Kingdom?',
        opts: ['774', '1238', '1560', '1782'],
        correct: 1,
        explanation: 'The Sukhothai Kingdom (founded 1238) is where Muay Thai first emerged as a formal combat discipline for Siamese soldiers.',
      },
    ],
    tiers: [
      { label: 'True Nak Muay',   sub: 'Your knowledge honours the lineage. The ring awaits.' },
      { label: 'On the Path',     sub: 'You carry the spirit. Deepen your study.' },
      { label: 'Begin Your Study', sub: 'Every master was once a beginner. Return and learn.' },
    ],
    next:    'Next Question →',
    results: 'See Results',
    restart: 'Restart Quiz',
    meta:    (cur, tot) => `Question ${cur} of ${tot}`,
    score:   (s, t) => `${s}/${t}`,
  },
};

/* Helper — get current language (mirrors translations.js logic) */
function getCurrentLang() {
  return localStorage.getItem('nakmuay_lang') || 'th';
}

function initQuiz() {
  const container = document.getElementById('quizContent');
  const fillBar   = document.getElementById('quizFill');
  if (!container) return;

  let current  = 0;
  let score    = 0;
  let answered = false;

  /* Re-render from scratch whenever language changes */
  function getQuizData() {
    const lang = getCurrentLang();
    return QUIZ_DATA[lang] || QUIZ_DATA.en;
  }

  function render() {
    const data = getQuizData();
    const { questions, next, results, meta } = data;

    if (current >= questions.length) {
      showResult();
      return;
    }

    const pct = (current / questions.length) * 100;
    if (fillBar) fillBar.style.width = pct + '%';

    const q = questions[current];
    container.innerHTML = `
      <p class="quiz-meta">${meta(current + 1, questions.length)}</p>
      <p class="quiz-q">${q.q}</p>
      <div class="quiz-opts">
        ${q.opts.map((opt, i) =>
          `<button class="quiz-opt" data-index="${i}">${opt}</button>`
        ).join('')}
      </div>
    `;
    answered = false;

    container.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;

        const chosen  = parseInt(btn.dataset.index, 10);
        const correct = q.correct;
        const isRight = chosen === correct;
        if (isRight) score++;

        container.querySelectorAll('.quiz-opt').forEach((b, i) => {
          b.disabled = true;
          if (i === correct) b.classList.add('correct');
          else if (i === chosen) b.classList.add('wrong');
        });

        const fb = document.createElement('div');
        fb.className = `quiz-feedback ${isRight ? 'correct' : 'wrong'}`;
        fb.textContent = q.explanation;
        container.appendChild(fb);

        const nextBtn = document.createElement('button');
        nextBtn.className = 'quiz-next';
        nextBtn.textContent = current + 1 < questions.length ? next : results;
        nextBtn.addEventListener('click', () => { current++; render(); });
        container.appendChild(nextBtn);
      });
    });
  }

  function showResult() {
    const data = getQuizData();
    const { questions, tiers, score: scoreFmt, restart } = data;

    if (fillBar) fillBar.style.width = '100%';

    const fraction = score / questions.length;
    const tier     = fraction >= 0.8 ? tiers[0]
                   : fraction >= 0.6 ? tiers[1]
                   : tiers[2];

    container.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-result__score">${scoreFmt(score, questions.length)}</div>
        <div class="quiz-result__label">${tier.label}</div>
        <p class="quiz-result__sub">${tier.sub}</p>
        <button class="quiz-next" id="quizRestart">${restart}</button>
      </div>
    `;
    document.getElementById('quizRestart').addEventListener('click', () => {
      current = 0;
      score   = 0;
      render();
    });
  }

  /*
    Defer first render so initLang() in translations.js has already run
    and written the correct language to localStorage.
  */
  setTimeout(render, 0);

  /*
    Re-render when language switches.

    Strategy 1 (preferred): dispatch a custom event from translations.js.
    Add this 1 line inside setLang():
      document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  */
  document.addEventListener('langchange', () => {
    current  = 0;
    score    = 0;
    answered = false;
    render();
  });

  /*
    Strategy 2 (automatic fallback): watch TH/EN buttons directly.
    Works even without modifying translations.js.
  */
  document.querySelectorAll('#btn-th, #btn-en').forEach(btn => {
    btn.addEventListener('click', () => {
      setTimeout(() => {
        current  = 0;
        score    = 0;
        answered = false;
        render();
      }, 0);
    });
  });
}


/* ─── 11 · SARAMA AUDIO SIMULATION ───────────────────────── */
let saramaPlaying = false;

function toggleSarama() {
  saramaPlaying = !saramaPlaying;

  document.querySelectorAll('.btn-sarama').forEach(btn => {
    btn.classList.toggle('playing', saramaPlaying);
  });

  // Wire a real audio file here:
  // const audio = document.getElementById('saramaAudio');
  // saramaPlaying ? audio.play() : audio.pause();

  if (saramaPlaying) {
    console.log('[NAK MUAY] Sarama playing — connect real audio file at assets/audio/sarama.mp3');
  }
}

function initSarama() {
  document.querySelectorAll('.btn-sarama').forEach(btn => {
    btn.addEventListener('click', toggleSarama);
  });
}