/* ============================================================
   TBTF ACADEMY — main.js v2
   8-bit autentico × Too Big To Fail
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ── 2. HAMBURGER ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });
  navLinks?.querySelectorAll('.nav-link').forEach(l =>
    l.addEventListener('click', () => navLinks.classList.remove('open'))
  );

  /* ── 3. SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── 4. MINIMAP ── */
  const grid = document.getElementById('minimapGrid');
  if (grid) {
    // 6x5 grid
    const cells = [
      'done','done','done','path','empty','empty',
      'empty','done','path','active','empty','empty',
      'empty','done','path','path','locked','empty',
      'empty','empty','empty','path','path','locked',
      'empty','empty','empty','empty','path','locked',
    ];
    cells.forEach(type => {
      const c = document.createElement('div');
      c.className = `minimap-cell ${type}`;
      grid.appendChild(c);
    });
  }

  /* ── 5. DIALOG BOX rotante ── */
  const dialogs = [
    { speaker: 'VITTORIO',  text: 'Benvenuto nell\'accampamento, eroe. I tuoi soldi meritano un piano. Sei pronto?' },
    { speaker: 'NICOLA',    text: 'Il 95% degli italiani non sa cosa compra quando "investe". Tu starai nell\'altro 5%.' },
    { speaker: 'ALAIN',     text: 'Mettere in dubbio ciò che sai sui soldi è il primo passo. Inizia da qui.' },
    { speaker: 'VITTORIO',  text: 'Niente guru, niente cravatte. Solo finanza concreta, passo dopo passo.' },
    { speaker: 'NICOLA',    text: 'Il tempo è il tuo alleato più potente. Prima inizi, meglio è. Sempre.' },
  ];
  let dialogIdx = 0;
  const dialogName = document.querySelector('.dialog-name');
  const dialogText = document.getElementById('dialogText');
  const dialogBox  = document.getElementById('dialogBox');

  function nextDialog() {
    if (!dialogText || !dialogName) return;
    dialogIdx = (dialogIdx + 1) % dialogs.length;
    const d = dialogs[dialogIdx];
    // typewriter effect
    dialogText.textContent = '';
    dialogName.textContent = d.speaker;
    let i = 0;
    const interval = setInterval(() => {
      dialogText.textContent += d.text[i];
      i++;
      if (i >= d.text.length) clearInterval(interval);
    }, 28);
  }

  dialogBox?.addEventListener('click', nextDialog);
  // auto avanza ogni 5s
  setInterval(nextDialog, 5000);

  /* ── 6. STAT COUNTERS ── */
  let countersRun = false;
  function runCounters() {
    if (countersRun) return;
    countersRun = true;
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const start  = performance.now();
      const dur    = 1000;
      function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(2, -10 * p); // easeOutExpo
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ── 7. INTERSECTION OBSERVER: fade-in + counter trigger ── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

  // Counter on hero visible
  const heroObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) runCounters();
  }, { threshold: 0.3 });
  const hero = document.getElementById('hero');
  if (hero) heroObs.observe(hero);

  /* ── 8. LESSON ENGINE (contenuti pro da lessons.js) ── */
  const LESSONS = window.LESSONS || {};

  const overlay    = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalBody  = document.getElementById('modalBody');
  const modalTitle = document.getElementById('modalTitle');

  let session = null;
  const pad2 = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  function buildSteps(num) {
    const d = LESSONS[num];
    const steps = [{ type: 'intro' }];
    d.sections.forEach((sec, i) => steps.push({ type: 'section', sec, n: i }));
    steps.push({ type: 'takeaways' });
    d.quiz.forEach((qz, i) => steps.push({ type: 'quiz', quiz: qz, n: i }));
    steps.push({ type: 'done' });
    return steps;
  }

  function openModal(num) {
    const d = LESSONS[num];
    if (!d || !overlay) return;
    session = {
      num,
      steps: buildSteps(num),
      idx: 0,
      correct: 0,
      totalQuiz: d.quiz.length,
      totalSections: d.sections.length,
      answered: false,
    };
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderStep();
  }

  function progressBar() {
    return `<div class="les-progress">${
      session.steps.map((_, i) =>
        `<span class="tick ${i < session.idx ? 'done' : i === session.idx ? 'active' : ''}"></span>`
      ).join('')
    }</div>`;
  }

  function renderStep() {
    const d = LESSONS[session.num];
    const step = session.steps[session.idx];
    const isLastBeforeDone = session.idx === session.steps.length - 2;
    let html = progressBar();

    if (step.type === 'intro') {
      modalTitle.textContent = `LEZIONE ${pad2(session.num)} — BRIEFING`;
      html += `
        <div class="les-stage-tag">▶ BRIEFING</div>
        <span class="les-intro-icon">${d.icon}</span>
        <div class="les-title">${esc(d.title)}</div>
        <div class="les-meta">⏱ ${esc(d.time)} &nbsp;·&nbsp; <span>+${d.xp} XP</span></div>
        <div class="les-quote">"${esc(d.intro)}"</div>
        <div class="les-roadmap">
          <span class="rm-item">📖 ${session.totalSections} sezioni</span>
          <span class="rm-item">🎯 ${session.totalQuiz} domande</span>
        </div>
        <div class="les-nav">
          <span class="les-step-count"></span>
          <button class="btn btn-orange" id="lesNext">INIZIA ▶</button>
        </div>`;
    }

    else if (step.type === 'section') {
      modalTitle.textContent = `LEZIONE ${pad2(session.num)} — TEORIA`;
      const sec = step.sec;
      const paras = sec.body.map(p => `<p class="les-para">${esc(p)}</p>`).join('');
      const example = sec.example
        ? `<div class="les-example"><span class="les-ex-tag">▶ ESEMPIO</span>${esc(sec.example)}</div>` : '';
      const note = sec.note
        ? `<div class="les-note"><span class="les-note-tag">★</span><span>${esc(sec.note)}</span></div>` : '';
      html += `
        <div class="les-stage-tag">▶ TEORIA · SEZIONE ${step.n + 1}/${session.totalSections}</div>
        <h3 class="les-sec-title">${esc(sec.title)}</h3>
        <div class="les-sec-body">${paras}${example}${note}</div>
        <div class="les-nav">
          <button class="btn btn-ghost" id="lesPrev">◀ INDIETRO</button>
          <button class="btn btn-orange" id="lesNext">AVANTI ▶</button>
        </div>`;
    }

    else if (step.type === 'takeaways') {
      modalTitle.textContent = `LEZIONE ${pad2(session.num)} — RIPASSO`;
      const items = d.takeaways.map(t =>
        `<li class="les-take"><span class="chk">✓</span><span>${esc(t)}</span></li>`).join('');
      html += `
        <div class="les-stage-tag">▶ PUNTI CHIAVE</div>
        <h3 class="les-sec-title">Cosa portare a casa</h3>
        <ul class="les-takeaways">${items}</ul>
        <div class="les-nav">
          <button class="btn btn-ghost" id="lesPrev">◀ INDIETRO</button>
          <button class="btn btn-orange" id="lesNext">AL QUIZ ▶</button>
        </div>`;
    }

    else if (step.type === 'quiz') {
      modalTitle.textContent = `LEZIONE ${pad2(session.num)} — QUIZ`;
      session.answered = false;
      const keys = ['A', 'B', 'C', 'D', 'E'];
      html += `
        <div class="les-stage-tag">▶ DOMANDA ${step.n + 1}/${session.totalQuiz} &nbsp;·&nbsp; punteggio: ${session.correct}/${session.totalQuiz}</div>
        <div class="les-q">${esc(step.quiz.q)}</div>
        <div class="les-options">
          ${step.quiz.opts.map((o, i) =>
            `<button class="les-opt" data-opt="${i}"><span class="key">${keys[i]}</span><span>${esc(o)}</span></button>`
          ).join('')}
        </div>
        <div class="les-feedback" id="lesFeedback"></div>
        <div class="les-nav">
          <button class="btn btn-ghost" id="lesPrev">◀ INDIETRO</button>
          <button class="btn btn-orange" id="lesNext" style="visibility:hidden;">${isLastBeforeDone ? 'RISULTATO ▶' : 'AVANTI ▶'}</button>
        </div>`;
    }

    else if (step.type === 'done') {
      modalTitle.textContent = `LEZIONE ${pad2(session.num)} — COMPLETATA`;
      const total = session.totalQuiz;
      const score = session.correct;
      const pct = total ? score / total : 1;
      const xpBase = d.xp;
      const xpBonus = Math.round(pct * 40);
      const hearts = total
        ? Array.from({ length: total }, (_, i) =>
            i < score ? '<span class="full">♥</span>' : '<span class="empty">♥</span>').join('')
        : '';
      const grade = pct === 1 ? 'S' : pct >= 0.8 ? 'A' : pct >= 0.6 ? 'B' : pct >= 0.4 ? 'C' : 'D';
      const msg = pct === 1 ? 'Perfetto! En plein, hai padroneggiato la lezione.'
        : pct >= 0.6 ? 'Bel lavoro! Solida comprensione.'
        : 'Completata! Rivedi la teoria e ritenta il quiz per migliorare.';
      html += `
        <div class="les-done">
          <span class="les-done-icon">${pct >= 0.8 ? '🏆' : pct >= 0.4 ? '🎖' : '📘'}</span>
          <div class="les-done-title">QUEST COMPLETATA</div>
          <div class="les-grade">RANK <span>${grade}</span></div>
          ${total ? `<div class="les-hearts">${hearts}</div>` : ''}
          <div class="les-score">${msg}${total ? `<br>Risposte corrette: ${score}/${total}` : ''}</div>
          <div class="les-xp-bag">+ ${xpBase + xpBonus} XP</div>
          <div class="les-nav" style="justify-content:center; gap:12px;">
            ${total ? '<button class="btn btn-ghost" id="lesRetry">↺ RIFAI QUIZ</button>' : ''}
            <button class="btn btn-orange" id="lesFinish">✓ FINE</button>
          </div>
        </div>`;
    }

    modalBody.innerHTML = html;
    modalBody.scrollTop = 0;
    wireStep(step, isLastBeforeDone);
  }

  function wireStep(step, isLastBeforeDone) {
    document.getElementById('lesNext')?.addEventListener('click', () => { session.idx++; renderStep(); });
    document.getElementById('lesPrev')?.addEventListener('click', () => { session.idx = Math.max(0, session.idx - 1); renderStep(); });

    if (step.type === 'quiz') {
      const opts = modalBody.querySelectorAll('.les-opt');
      const fb   = document.getElementById('lesFeedback');
      const nextBtn = document.getElementById('lesNext');
      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          if (session.answered) return;
          session.answered = true;
          const chosen = parseInt(btn.dataset.opt, 10);
          const correct = step.quiz.correct;
          opts.forEach(o => {
            o.disabled = true;
            const oi = parseInt(o.dataset.opt, 10);
            if (oi === correct) o.classList.add('correct');
            else if (oi === chosen) o.classList.add('wrong');
          });
          if (chosen === correct) {
            session.correct++;
            fb.className = 'les-feedback ok show';
            fb.innerHTML = `<span class="tag">✓ CORRETTO</span>${esc(step.quiz.why)}`;
          } else {
            fb.className = 'les-feedback no show';
            fb.innerHTML = `<span class="tag">✕ NON CI SIAMO</span>${esc(step.quiz.why)}`;
          }
          if (nextBtn) nextBtn.style.visibility = 'visible';
        });
      });
    }

    if (step.type === 'done') {
      document.getElementById('lesFinish')?.addEventListener('click', closeModal);
      document.getElementById('lesRetry')?.addEventListener('click', () => {
        const firstQuiz = session.steps.findIndex(s => s.type === 'quiz');
        session.correct = 0;
        session.idx = firstQuiz >= 0 ? firstQuiz : 0;
        renderStep();
      });
    }
  }

  function closeModal() {
    overlay?.classList.remove('active');
    document.body.style.overflow = '';
    session = null;
  }

  modalClose?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


  /* ── 10. QUEST CARD CLICK (unlocked) ── */
  document.querySelectorAll('.quest-card.unlocked').forEach(card => {
    card.addEventListener('click', () => {
      // mini feedback XP volante, poi apre la lezione
      const xpEl = card.querySelector('.quest-xp');
      if (xpEl) {
        const el = document.createElement('div');
        el.textContent = xpEl.textContent;
        const rect = card.getBoundingClientRect();
        el.style.cssText = `position:fixed;left:${rect.left + rect.width / 2}px;top:${rect.top + 20}px;` +
          `font-family:var(--font-pixel);font-size:.65rem;color:var(--sun);pointer-events:none;z-index:5000;` +
          `animation:floatUp .9s ease-out forwards;`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 950);
      }
      openModal(card.dataset.quest);
    });
  });

  /* ── 11. LOCKED CARD FEEDBACK ── */
  document.querySelectorAll('.quest-card.locked').forEach(card => {
    card.addEventListener('click', () => {
      const btn = card.querySelector('.quest-btn');
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = '🔒 CONTENUTO PREMIUM';
      btn.style.color = 'var(--red)';
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.color = '';
      }, 1500);
    });
  });

  /* ── 12. FAQ ACCORDION ── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    const ans = item.querySelector('.faq-a');
    if (!btn || !ans) return;
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // close all
      document.querySelectorAll('.faq-q').forEach(b => b.setAttribute('aria-expanded', 'false'));
      document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
      // toggle
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        ans.classList.add('open');
      }
    });
  });

  /* ── 13. TYPING EFFECT hero title ── */
  const lines = [
    { el: document.querySelector('.hero-title .line1'), text: 'FINANZA PERSONALE' },
    { el: document.querySelector('.hero-title .line2'), text: 'SENZA GURU,' },
    { el: document.querySelector('.hero-title .line3'), text: 'SENZA BULLSHIT.' },
  ];
  lines.forEach(({ el }) => { if (el) el.textContent = ''; });
  lines.forEach(({ el, text }, i) => {
    if (!el) return;
    let j = 0;
    setTimeout(() => {
      const iv = setInterval(() => {
        el.textContent += text[j++];
        if (j >= text.length) clearInterval(iv);
      }, 55);
    }, i * 500);
  });

  /* ── 14. FLOATING XP keyframes (usate al click delle card) ── */
  if (!document.getElementById('floatStyle')) {
    const s = document.createElement('style');
    s.id = 'floatStyle';
    s.textContent = `
      @keyframes floatUp {
        0%   { opacity:1; transform:translateY(0) translateX(-50%); }
        100% { opacity:0; transform:translateY(-48px) translateX(-50%); }
      }
    `;
    document.head.appendChild(s);
  }

  console.log('%c▶ TBTF ACADEMY v2', 'font-family:monospace;color:#c85a14;font-size:14px;font-weight:bold;');
  console.log('%cFinanza personale per tutti. Davvero.', 'font-family:monospace;color:#9a8e78;');

});
