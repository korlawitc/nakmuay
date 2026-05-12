/* ============================================================
   COURSE FEATURES JS — NAK MUAY
============================================================ */

/* ── 1. SCROLL REVEAL ───────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── 2. HERO PARTICLES ──────────────────────────────────── */
(function spawnParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const dur  = 6 + Math.random() * 10;
    const left = Math.random() * 100;
    const drift = (Math.random() - .5) * 80;
    const delay = Math.random() * 12;
    p.style.cssText = `
      left:${left}%;
      animation-duration:${dur}s;
      animation-delay:${delay}s;
      --drift:${drift}px;
      width:${1 + Math.random() * 2}px;
      height:${1 + Math.random() * 2}px;
    `;
    container.appendChild(p);
  }
})();

/* ── 3. COUNTER ANIMATION ───────────────────────────────── */
(function initCounters() {
  const nums = document.querySelectorAll('.hstat-num[data-target]');
  if (!nums.length) return;

  const run = (el) => {
    const target = +el.dataset.target;
    const dur = 1800;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(ease * target);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + (target >= 100 ? '+' : '');
    };
    requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: .5 });

  nums.forEach(el => obs.observe(el));
})();

/* ── 4. PATH QUIZ ── */
const pqAnswers = [];

function pqAnswer(step, val) {
  pqAnswers[step] = val;
  document.getElementById('pqStep' + step).classList.remove('active');
  const next = step + 1;
  if (next < 3) {
    document.getElementById('pqStep' + next).classList.add('active');
    document.querySelectorAll('.pq-dot').forEach((d, i) => {
      d.classList.toggle('active', i === next);
    });
  } else {
    showPQResult();
  }
}

function showPQResult() {
  const lang = localStorage.getItem("nakmuay_lang") || "th"; // ← ดึงภาษาปัจจุบัน
  const [exp, goal, time] = pqAnswers;
  let course, icon, reason;

  if (exp === 0 || goal === 0 || time === 0) {
    icon   = '🌱';
    course = lang === 'th' ? 'เส้นทางพื้นฐาน'  : 'Foundation Path';
    reason = lang === 'th' ? 'เริ่มจากพื้นฐานที่แข็งแกร่ง เหมาะกับผู้เริ่มต้นทุกคน'
                           : 'Build a strong foundation — perfect for all beginners.';
  } else if (exp === 2 && goal === 2 && time === 2) {
    icon   = '👑';
    course = lang === 'th' ? 'ค่ายนักสู้'       : 'Fighter Camp';
    reason = lang === 'th' ? 'คุณพร้อมสำหรับการฝึกระดับโปร — เข้าสู่ elite tier'
                           : 'You are ready for pro-level training — enter the elite tier.';
  } else {
    icon   = '🥊';
    course = lang === 'th' ? 'ความพร้อมรบ'      : 'Combat Readiness';
    reason = lang === 'th' ? 'ยกระดับเทคนิคและเริ่ม sparring จริงจัง'
                           : 'Level up your technique and start real sparring.';
  }

  document.getElementById('pqResultIcon').textContent   = icon;
  document.getElementById('pqResultCourse').textContent = course;
  document.getElementById('pqResultReason').textContent = reason;

  document.getElementById('pqResult').style.display = 'flex';
  document.querySelectorAll('.pq-dots')[0].style.display = 'none';
}

function resetPQ() {
  pqAnswers.length = 0;
  document.getElementById('pqResult').style.display = 'none';
  document.querySelectorAll('.pq-dots')[0].style.display = 'flex';
  for (let i = 0; i < 3; i++) {
    document.getElementById('pqStep' + i).classList.toggle('active', i === 0);
  }
  document.querySelectorAll('.pq-dot').forEach((d, i) => {
    d.classList.toggle('active', i === 0);
  });
}


/* ── 5. COURSE FILTER ───────────────────────────────────── */
function filterCourse(level, btn) {
  // update active button
  document.querySelectorAll('.cf-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // show / hide cards
  document.querySelectorAll('.course-card').forEach(card => {
    const match = level === 'all' || card.dataset.level === level;
    card.classList.toggle('hidden', !match);
  });
}


/* ── 6. APPLY MODAL ── */
const MODAL_DATA = {
  th: {
    foundation: { badge: 'ผู้เริ่มต้น',  title: 'เส้นทางพื้นฐาน', desc: 'กรอกข้อมูลเพื่อสมัคร — ทีมงานจะติดต่อกลับใน 24 ชั่วโมง' },
    combat:     { badge: 'ระดับกลาง',    title: 'ความพร้อมรบ',    desc: 'กรอกข้อมูลเพื่อสมัคร — ทีมงานจะติดต่อกลับใน 24 ชั่วโมง' },
    fighter:    { badge: 'ระดับโปร',     title: 'ค่ายนักสู้',      desc: 'Elite program — ทีมงานจะนัดสัมภาษณ์เพื่อประเมินระดับก่อน' }
  },
  en: {
    foundation: { badge: 'BEGINNER',     title: 'Foundation Path',   desc: 'Fill in your details — our team will contact you within 24 hours.' },
    combat:     { badge: 'INTERMEDIATE', title: 'Combat Readiness',  desc: 'Fill in your details — our team will contact you within 24 hours.' },
    fighter:    { badge: 'PROFESSIONAL', title: 'Fighter Camp',      desc: 'Elite program — our team will schedule an interview to assess your level.' }
  }
};

function openModal(type) {
  const lang = localStorage.getItem("nakmuay_lang") || "th"; // ← ดึงภาษาปัจจุบัน
  const d = MODAL_DATA[lang][type] || MODAL_DATA[lang].foundation;
  document.getElementById('modalBadge').textContent = d.badge;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalDesc').textContent  = d.desc;
  document.getElementById('modalSuccess').style.display = 'none';
  document.querySelector('.modal-form').style.display    = 'flex';
  document.getElementById('applyModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('applyModal').classList.remove('open');
  document.body.style.overflow = '';
}

function submitModal() {
  document.querySelector('.modal-form').style.display    = 'none';
  document.getElementById('modalSuccess').style.display = 'block';
  setTimeout(closeModal, 3000);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

function openModal(type) {
  const d = MODAL_DATA[type] || MODAL_DATA.foundation;
  document.getElementById('modalBadge').textContent = d.badge;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalDesc').textContent  = d.desc;
  document.getElementById('modalSuccess').style.display = 'none';
  document.querySelector('.modal-form').style.display    = 'flex';
  document.getElementById('applyModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('applyModal').classList.remove('open');
  document.body.style.overflow = '';
}

function submitModal() {
  document.querySelector('.modal-form').style.display    = 'none';
  document.getElementById('modalSuccess').style.display = 'block';
  setTimeout(closeModal, 3000);
}

// close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});