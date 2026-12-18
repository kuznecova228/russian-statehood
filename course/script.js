// ===== ЗВУК =====
let audioCtx = null;
function beep(freq, dur) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq || 800;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (dur || 0.15));
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + (dur || 0.15));
  } catch (e) {}
}

// ===== ОКНА (добавляем стили динамически, если их нет) =====
const modalStyles = `
.overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(5, 10, 20, 0.75);
  backdrop-filter: blur(6px);
  z-index: 1000;
  justify-content: center;
  align-items: center;
  padding: 20px;
}
.overlay.show { display: flex; }
.window {
  background: #fff;
  color: #1e293b;
  border-radius: 20px;
  max-width: 760px;
  width: 100%;
  max-height: 88vh;
  overflow-y: auto;
  padding: 32px 36px;
  position: relative;
  animation: pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 30px 80px rgba(0,0,0,0.5);
}
@keyframes pop {
  from { transform: scale(0.9) translateY(20px); opacity: 0; }
  to { transform: scale(1) translateY(0); opacity: 1; }
}
.close {
  position: absolute;
  top: 16px; right: 20px;
  width: 36px; height: 36px;
  border-radius: 50%;
  background: #f1f5f9;
  border: none;
  color: #64748b;
  font-size: 20px;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.2s, color 0.2s, transform 0.2s;
}
.close:hover { background: #e11d48; color: #fff; transform: rotate(90deg); }
.window .sub {
  color: #e11d48;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 8px;
}
.window h2 { color: #0f172a; font-size: 24px; margin-bottom: 18px; padding-right: 40px; }
.window h3 { color: #1e3a5f; font-size: 16px; margin: 20px 0 6px; }
.window p { margin-bottom: 10px; font-size: 15px; color: #334155; }
.window ul { margin: 8px 0 14px 22px; }
.window li { margin-bottom: 6px; font-size: 15px; color: #334155; }
.window .highlight {
  background: #fef3c7;
  border-left: 4px solid #f59e0b;
  padding: 14px 18px;
  border-radius: 0 10px 10px 0;
  margin: 18px 0;
  font-size: 14px;
  color: #78350f;
}
.done-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  background: #10b981;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.done-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(16,185,129,0.4); }
.done-btn.done { background: #64748b; }

/* ТЕСТ */
.quiz {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  padding: 24px;
  margin-top: 24px;
}
.quiz h3 { color: #fff; margin-bottom: 16px; font-size: 18px; }
.quiz-q { margin-bottom: 20px; }
.quiz-q p { font-weight: 600; margin-bottom: 10px; color: #e2e8f0; }
.quiz-opt {
  display: block;
  width: 100%;
  text-align: left;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  color: #e2e8f0;
  padding: 10px 14px;
  border-radius: 10px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  font-size: 14px;
}
.quiz-opt:hover { background: rgba(255,255,255,0.1); }
.quiz-opt.correct { background: rgba(16,185,129,0.2); border-color: #10b981; color: #10b981; }
.quiz-opt.wrong { background: rgba(225,29,72,0.2); border-color: #e11d48; color: #e11d48; }
.quiz-result { margin-top: 12px; font-weight: 700; color: #f59e0b; }

/* ДОСТИЖЕНИЯ */
.badge-item {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  padding: 16px 10px;
  text-align: center;
  opacity: 0.4;
  transition: opacity 0.3s, transform 0.3s, border-color 0.3s;
}
.badge-item.unlocked { opacity: 1; border-color: #f59e0b; transform: scale(1.03); }
.badge-item .emoji { font-size: 28px; }
.badge-item .name { font-size: 12px; color: #e2e8f0; margin-top: 6px; font-weight: 600; }

/* КОНФЕТТИ */
.confetti {
  position: fixed;
  width: 10px; height: 10px;
  pointer-events: none;
  z-index: 9999;
  animation: fall 3s linear forwards;
}
@keyframes fall {
  to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}
`;
const styleEl = document.createElement('style');
styleEl.textContent = modalStyles;
document.head.appendChild(styleEl);

// ===== ОКНА =====
function openWindow(id) {
  document.getElementById(id).classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeWindow(id) {
  document.getElementById(id).classList.remove('show');
  document.body.style.overflow = '';
}
document.querySelectorAll('.overlay').forEach(function(overlay) {
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) {
      overlay.classList.remove('show');
      document.body.style.overflow = '';
    }
  });
});
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.overlay.show').forEach(function(o) { o.classList.remove('show'); });
    document.body.style.overflow = '';
  }
});

// ===== ПРОГРЕСС =====
let doneCount = parseInt(localStorage.getItem('doneCount') || '0');
const totalLectures = 10;

function markDone(id, btn) {
  if (btn.classList.contains('done')) return;
  btn.classList.add('done');
  btn.textContent = '✓ Изучено';
  doneCount++;
  localStorage.setItem('doneCount', doneCount);
  localStorage.setItem('done_' + id, '1');
  if (doneCount === 1) unlockBadge('badge-first');
  if (doneCount >= totalLectures) { unlockBadge('badge-all'); confetti(); }
  beep(880, 0.12);
}

// ===== ДОСТИЖЕНИЯ =====
function unlockBadge(id) {
  const b = document.getElementById(id);
  if (b && !b.classList.contains('unlocked')) {
    b.classList.add('unlocked');
    localStorage.setItem('badge_' + id, '1');
  }
}

// ===== ТЕСТЫ =====
function answer(btn, choice) {
  const q = btn.closest('.quiz-q');
  const correct = q.getAttribute('data-correct');
  const quiz = btn.closest('.quiz');
  const result = quiz.querySelector('.quiz-result');
  if (q.classList.contains('answered')) return;
  q.classList.add('answered');
  q.querySelectorAll('.quiz-opt').forEach(function(o) { o.disabled = true; });
  if (choice === correct) {
    btn.classList.add('correct');
    q.setAttribute('data-point', '1');
    beep(880, 0.1);
  } else {
    btn.classList.add('wrong');
    q.setAttribute('data-point', '0');
    beep(220, 0.15);
    q.querySelectorAll('.quiz-opt').forEach(function(o) {
      if (o.getAttribute('onclick').includes("'" + correct + "'")) o.classList.add('correct');
    });
  }
  let total = quiz.querySelectorAll('.quiz-q').length;
  let answered = quiz.querySelectorAll('.quiz-q.answered').length;
  let points = 0;
  quiz.querySelectorAll('.quiz-q').forEach(function(qq) {
    if (qq.getAttribute('data-point') === '1') points++;
  });
  if (answered === total) {
    result.textContent = 'Результат: ' + points + ' из ' + total + ' — ' +
      (points === total ? 'отлично! 🎉' : points >= total / 2 ? 'хорошо 👍' : 'попробуйте ещё раз 💪');
    unlockBadge('badge-quiz');
  }
}

// ===== КОНФЕТТИ =====
function confetti() {
  const colors = ['#e11d48', '#f59e0b', '#3b82f6', '#10b981', '#8b5cf6'];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.top = '-20px';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDelay = Math.random() * 0.5 + 's';
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    document.body.appendChild(c);
    setTimeout(function() { c.remove(); }, 3500);
  }
}

// ===== ВОССТАНОВЛЕНИЕ ПРИ ЗАГРУЗКЕ =====
window.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.done-btn').forEach(function(btn) {
    const overlay = btn.closest('.overlay');
    if (overlay && localStorage.getItem('done_' + overlay.id)) {
      btn.classList.add('done');
      btn.textContent = '✓ Изучено';
    }
  });
  ['badge-first', 'badge-quiz', 'badge-timer', 'badge-map', 'badge-all'].forEach(function(id) {
    if (localStorage.getItem('badge_' + id)) {
      const b = document.getElementById(id);
      if (b) b.classList.add('unlocked');
    }
  });
});