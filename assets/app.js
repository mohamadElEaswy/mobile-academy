(() => {
  'use strict';
  const KEY = 'mobile-academy-v1';
  const stages = window.STAGES;
  const all = stages.flatMap(s => s.lessons.map(l => Object.assign(l, { stage: s })));
  // Two separate learning routes. Stages without a track belong to the mobile route.
  const TRACKS = {
    mobile: { name: 'mobile', label: 'Mobile', title: 'Android, KMP, Compose Multiplatform and Mobile Security', home: '#/', exam: 'final', cert: 'course', questions: 30,
      hero: 'Learn to <b>build and protect</b> mobile apps', intro: 'Android, Kotlin Multiplatform, Compose Multiplatform and mobile security. Short animated lessons, tests and certificates.' },
    python: { name: 'python', label: 'Python', title: 'Python with a Security Focus', home: '#/python', exam: 'final-python', cert: 'course-python', questions: 20,
      hero: 'Learn <b>Python</b> and use it to defend', intro: 'From your first line to small security tools. Every example runs in the code editor.' },
    ai: { name: 'ai', label: 'AI', title: 'Artificial Intelligence: LLMs, RAG, OCR and Voice', home: '#/ai', exam: 'final-ai', cert: 'course-ai', questions: 20,
      hero: 'Understand <b>AI</b> and build with it', intro: 'Machine learning, language models, RAG, OCR, speech and AI security. No maths background needed.' },
    iot: { name: 'iot', label: 'IoT', title: 'Internet of Things and Device Security', home: '#/iot', exam: 'final-iot', cert: 'course-iot', questions: 20,
      hero: 'Build <b>IoT</b> devices and secure them', intro: 'ESP32, sensors, Wi-Fi, MQTT, Bluetooth, phone control and device security. No hardware needed to start.' }
  };
  const trackOf = s => TRACKS[s.track || 'mobile'];
  const stagesOf = t => stages.filter(s => trackOf(s) === t);
  const lessonsOf = t => all.filter(l => trackOf(l.stage) === t);
  let track = TRACKS.mobile;
  const app = document.getElementById('app');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const say = (text, mood) => window.Mascot.say(text, mood);
  let timer = null;

  // ---------- saved progress (stays in this browser) ----------
  const fresh = () => ({ done: {}, exams: {}, notes: {}, name: '' });
  const read = () => {
    try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY))); } catch { return fresh(); }
  };
  let state = read();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { toast('This browser blocks saving. Progress will be lost on reload.'); }
    updateBar();
  };

  // ---------- small helpers ----------
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = app) => root.querySelector(sel);
  const $$ = (sel, root = app) => [...root.querySelectorAll(sel)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const doneCount = list => list.filter(l => state.done[l.id]).length;
  const percent = (list = lessonsOf(track)) => Math.round(doneCount(list) / list.length * 100);
  const updateBar = () => { document.getElementById('bar').style.width = percent() + '%'; };
  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.append(t);
    setTimeout(() => t.remove(), 3500);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch { prompt('Copy this text:', text); }
  }

  // ---------- confetti ----------
  function confetti() {
    if (calm.matches) return;
    const c = document.getElementById('confetti'), x = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    const colors = ['#0d47c9', '#6e8fcb', '#9fc0ee', '#ffd166', '#11784a'];
    const bits = Array.from({ length: 140 }, () => ({ x: c.width / 2, y: c.height * .65, vx: (Math.random() - .5) * 16, vy: -Math.random() * 18 - 4, r: Math.random() * 6 + 4, a: Math.random() * 6, c: colors[Math.floor(Math.random() * 5)] }));
    let n = 0;
    (function draw() {
      x.clearRect(0, 0, c.width, c.height);
      for (const b of bits) {
        b.x += b.vx; b.y += b.vy; b.vy += .45; b.a += .2;
        x.save(); x.translate(b.x, b.y); x.rotate(b.a); x.fillStyle = b.c; x.fillRect(-b.r / 2, -b.r / 4, b.r, b.r / 2); x.restore();
      }
      if (++n < 130) requestAnimationFrame(draw); else x.clearRect(0, 0, c.width, c.height);
    })();
  }

  // ---------- quiz (first option in the data is the correct one) ----------
  function quizHtml(questions) {
    return '<form class="quiz">' + questions.map((q, i) => {
      const options = shuffle(q.slice(1, -1).map((text, k) => ({ text, ok: k === 0 })));
      return `<fieldset class="q"><legend>${i + 1}. ${esc(q[0])}</legend>` +
        options.map(o => `<label><input type="radio" name="q${i}" data-ok="${o.ok ? 1 : 0}"><span>${esc(o.text)}</span></label>`).join('') +
        `<p class="why" hidden>${esc(q.at(-1))}</p></fieldset>`;
    }).join('') + '<div class="row"><button class="btn main">Check answers</button><span class="result" role="status"></span></div></form>';
  }
  function wireQuiz(form, total, need, onPass) {
    let checked = false;
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (checked) { render(); $('.quiz')?.scrollIntoView(); return; }
      const picked = $$('input:checked', form);
      if (picked.length < total) { toast('Answer every question first.'); say('You skipped a question. I noticed.', 'puzzled'); return; }
      checked = true;
      const score = picked.filter(p => p.dataset.ok === '1').length;
      $$('input', form).forEach(i => {
        i.disabled = true;
        if (i.checked) i.parentElement.classList.add(i.dataset.ok === '1' ? 'right' : 'wrong');
        else if (i.dataset.ok === '1') i.parentElement.classList.add('right');
      });
      $$('.why', form).forEach(p => { p.hidden = false; });
      const passed = score >= need;
      $('.result', form).textContent = `${score}/${total}. ${passed ? 'Passed.' : `You need ${need}. Read the reasons and try again.`}`;
      $('button', form).textContent = 'Try again';
      if (passed) { onPass(score); confetti(); say(`${score} of ${total}. Approved.`, 'happy'); }
      else say(`${score} of ${total}. Not yet. Read the reasons under each question.`, 'sad');
    });
  }

  // ---------- animated diagram ----------
  function wireScene(anim) {
    const box = $('.scene'), nodes = $$('.node'), dots = $$('.dots i'), cap = $('.caption'), packet = $('.packet'), play = $('[data-play]');
    let at = 0;
    const center = el => ({ x: el.offsetLeft + el.offsetWidth / 2 - 8, y: el.offsetTop + el.offsetHeight / 2 - 8 });
    function show(i, move = true) {
      at = (i + anim.steps.length) % anim.steps.length;
      const [from, to, text] = anim.steps[at];
      nodes.forEach((n, k) => n.classList.toggle('on', k === from || k === to));
      dots.forEach((d, k) => d.classList.toggle('on', k === at));
      cap.textContent = `Step ${at + 1} of ${anim.steps.length}: ${text}`;
      if (move && from !== to && !calm.matches) {
        const a = center(nodes[from]), b = center(nodes[to]);
        packet.animate([
          { transform: `translate(${a.x}px,${a.y}px)`, opacity: 0 },
          { opacity: 1, offset: .15 },
          { opacity: 1, offset: .85 },
          { transform: `translate(${b.x}px,${b.y}px)`, opacity: 0 }
        ], { duration: 1100, easing: 'ease-in-out' });
      }
    }
    const stop = () => { clearInterval(timer); timer = null; play.textContent = '▶ Play'; };
    const start = () => { stop(); timer = setInterval(() => show(at + 1), 2800); play.textContent = '❚❚ Pause'; };
    play.onclick = () => (timer ? stop() : start());
    $('[data-prev]').onclick = () => { stop(); show(at - 1); };
    $('[data-next]').onclick = () => { stop(); show(at + 1); };
    show(0, false);
    if (!calm.matches) {
      new IntersectionObserver((entries, obs) => {
        if (entries[0].isIntersecting) { if (box.isConnected) { show(0); start(); } obs.disconnect(); }
      }, { threshold: .6 }).observe(box);
    }
  }

  // ---------- extra videos and articles ----------
  const extraList = items => `<ul class="extras">${items.map(x => `<li><span class="tag">${x.type === 'video' ? '▶ Video' : '¶ Article'}</span> <a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a> <span class="muted">${esc(x.by)}</span></li>`).join('')}</ul>`;

  // ---------- pages ----------
  function home(t = TRACKS.mobile) {
    track = t;
    const lessons = lessonsOf(t), mine = stagesOf(t);
    const next = lessons.find(l => !state.done[l.id]);
    app.innerHTML = `
      <section class="hero in">
        <div class="ring" style="--p:${percent()}">${percent()}%</div>
        <h1>${t.hero}</h1>
        <p class="muted">${t.intro}</p>
        <div class="stats">
          <div>${lessons.length}<small>lessons</small></div>
          <div>${doneCount(lessons)}<small>passed</small></div>
          <div>${lessons.length + mine.length + 1}<small>tests</small></div>
        </div>
        ${next ? `<a class="btn main" href="#/lesson/${next.id}">${doneCount(lessons) ? 'Continue' : 'Start'}: ${esc(next.title)}</a>` : `<a class="btn main" href="#/${t.exam}">Take the final exam</a>`}
      </section>
      <div class="card in"><h3>How to study</h3><p>1. Watch the animation. 2. Read the key points. 3. Type the code yourself. 4. Do the task. 5. Pass the test.<br><span class="muted">One lesson a day is enough. Go in order.</span></p></div>
      <div class="road">${mine.map((s, i) => `
        <section class="stage card in ${doneCount(s.lessons) === s.lessons.length ? 'done' : ''}" style="animation-delay:${i * .08}s">
          <span class="dot">${i}</span>
          <h2>${esc(s.title)}</h2>
          <p class="muted">${esc(s.goal)} · ${esc(s.weeks)} · ${doneCount(s.lessons)}/${s.lessons.length} passed</p>
          <ul class="lessons">${s.lessons.map(l => `
            <li class="${state.done[l.id] ? 'done' : ''}"><a href="#/lesson/${l.id}"><span class="tick">${state.done[l.id] ? '✓' : ''}</span>${esc(l.title)}<small>${l.mins} min</small></a></li>`).join('')}
          </ul>
          <a class="btn" href="#/exam/${s.id}">Stage exam ${state.exams[s.id] ? `✓ ${state.exams[s.id].score}%` : ''}</a>
        </section>`).join('')}
      </div>
      <div class="card"><h2>Final exam</h2><p>${t.questions} random questions from this route. Pass mark: 75%.</p><a class="btn main" href="#/${t.exam}">Open final exam ${state.exams[t.exam] ? `✓ ${state.exams[t.exam].score}%` : ''}</a></div>`;
  }

  function lesson(id) {
    const found = all.find(l => l.id === id);
    if (!found) return home();
    track = trackOf(found.stage);
    const lessons = lessonsOf(track), i = lessons.indexOf(found);
    const l = found, prev = lessons[i - 1], next = lessons[i + 1];
    const lang = l.lang || (track === TRACKS.python ? 'python' : null) || (/fun main\b/.test(l.code) ? 'kotlin' : null);
    app.innerHTML = `
      <article>
        <p class="muted in">${esc(l.stage.title)} · ${l.mins} min ${state.done[l.id] ? '· ✓ passed' : ''}</p>
        <h1 class="in">${esc(l.title)}</h1>
        <p class="in">${esc(l.goal)}</p>
        <section class="card in" aria-label="Animated explanation">
          <div class="scene">${l.anim.nodes.map(n => `<div class="node">${esc(n)}</div>`).join('')}<span class="packet" aria-hidden="true"></span></div>
          <p class="caption" aria-live="polite"></p>
          <div class="dots" aria-hidden="true">${l.anim.steps.map(() => '<i></i>').join('')}</div>
          <div class="row controls"><button class="btn" data-prev type="button">‹ Back</button><button class="btn" data-play type="button">▶ Play</button><button class="btn" data-next type="button">Next ›</button></div>
        </section>
        ${window.LABS[l.id] ? '<section class="card" id="lab"></section>' : ''}
        <section class="card"><h2>Key points</h2><ul class="points">${l.points.map((p, k) => `<li style="animation-delay:${k * .1}s">${esc(p)}</li>`).join('')}</ul></section>
        <section class="card"><h2>Code</h2><pre><button class="copy" type="button">Copy</button><code>${esc(l.code)}</code></pre>${lang ? `<p><button class="btn main" id="try" type="button">▶ Run in the editor</button></p>` : ''}</section>
        <section class="card"><h2>Your task</h2><p>${esc(l.task)}</p></section>
        ${window.EXTRAS[l.id] ? `<section class="card"><h2>Watch and read</h2>${extraList(window.EXTRAS[l.id])}</section>` : ''}
        <section class="card"><h2>Official docs</h2><ul>${l.res.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join('')}</ul></section>
        <section class="card"><h2>Test</h2><p class="muted">Pass with ${l.quiz.length - 1} of ${l.quiz.length} to complete the lesson.</p>${quizHtml(l.quiz)}</section>
        <section class="card"><h2>My notes and questions</h2>
          <textarea id="note" aria-label="My notes" placeholder="Write what is not clear yet.">${esc(state.notes[l.id] || '')}</textarea>
          <p class="row"><button class="btn" id="ask" type="button">Copy question for Claude</button><a href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Open Claude</a></p>
        </section>
        <div class="row">${prev ? `<a class="btn" href="#/lesson/${prev.id}">‹ ${esc(prev.title)}</a>` : ''}${next ? `<a class="btn main" href="#/lesson/${next.id}">${esc(next.title)} ›</a>` : `<a class="btn main" href="#/${track.exam}">Final exam ›</a>`}</div>
      </article>`;
    wireScene(l.anim);
    if (window.LABS[l.id]) window.LABS[l.id]($('#lab'), say);
    say(state.done[l.id] ? 'You passed this one. A quick review never hurts.' : `Goal: ${l.goal} Watch first, then take the test.`);
    $('.copy').onclick = () => copy(l.code, 'Code copied.');
    if (lang) $('#try').onclick = () => { window.Editor.load(lang, l.code); location.hash = '#/editor/' + lang; };
    wireQuiz($('.quiz'), l.quiz.length, l.quiz.length - 1, score => {
      state.done[l.id] = { score, date: new Date().toISOString().slice(0, 10) }; save();
      toast('Lesson complete.');
    });
    $('#note').oninput = e => { state.notes[l.id] = e.target.value; save(); };
    $('#ask').onclick = () => copy(
      `I am studying the lesson "${l.title}" (${l.stage.title}) in my programming course.\nGoal of the lesson: ${l.goal}\nKey points:\n- ${l.points.join('\n- ')}\n\nExplain in simple words, with one small example. My question:\n${state.notes[l.id] || '(write your question here)'}`,
      'Copied. Paste it into Claude.');
  }

  function exam(id) {
    const s = stages.find(x => x.id === id), whole = Object.values(TRACKS).find(t => t.exam === id), final = !!whole;
    if (!s && !final) return home();
    track = whole || trackOf(s);
    const pool = (final ? lessonsOf(track) : s.lessons).flatMap(l => l.quiz);
    const questions = shuffle(pool).slice(0, final ? track.questions : 12);
    const mark = final ? 75 : 70, need = Math.ceil(questions.length * mark / 100);
    app.innerHTML = `<h1 class="in">${final ? 'Final exam' : esc(s.title) + ': exam'}</h1>
      <p class="muted in">${questions.length} questions. Pass with ${need} correct (${mark}%). Questions change each try.</p>
      <div class="card in">${quizHtml(questions)}</div><p><a class="btn" href="${track.home}">Back to roadmap</a> <a class="btn" href="#/certificates">Certificates</a></p>`;
    say(`${questions.length} questions, ${need} to pass. Take your time.`);
    wireQuiz($('.quiz'), questions.length, need, score => {
      const pct = Math.round(score / questions.length * 100);
      const best = state.exams[id]?.score || 0;
      state.exams[id] = { score: Math.max(best, pct), date: new Date().toISOString().slice(0, 10) }; save();
      toast('Exam passed. Check your certificates.');
    });
  }

  function resources() {
    app.innerHTML = `<h1 class="in">Resources</h1><p class="muted in">Official sources first. All free unless marked.</p>` +
      window.RESOURCES.map(([title, items], i) => `<section class="card in" style="animation-delay:${i * .07}s"><h2>${esc(title)}</h2><ul>${items.map(([t, u, d]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a> <span class="muted">${esc(d)}</span></li>`).join('')}</ul></section>`).join('') +
      `<h2>Videos and articles by lesson</h2>` + stages.map(s => `<details class="card"><summary>${esc(s.title)}</summary>${s.lessons.filter(l => window.EXTRAS[l.id]).map(l => `<h3><a href="#/lesson/${l.id}">${esc(l.title)}</a></h3>${extraList(window.EXTRAS[l.id])}`).join('')}</details>`).join('');
  }

  // ---------- certificates ----------
  const certList = () => [
    ...Object.values(TRACKS).map(t => ({ id: t.cert, title: t.title, label: `Full ${t.label} course`, unit: 'the full course', ready: doneCount(lessonsOf(t)) === lessonsOf(t).length && stagesOf(t).every(s => state.exams[s.id]) && !!state.exams[t.exam], list: lessonsOf(t), date: state.exams[t.exam]?.date })),
    ...stages.map(s => ({ id: s.id, title: s.title, unit: 'the stage', ready: doneCount(s.lessons) === s.lessons.length && !!state.exams[s.id], list: s.lessons, date: state.exams[s.id]?.date }))
  ];
  function certCode(text) {
    let h = 2166136261;
    for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
    return 'MA-' + (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
  }
  function drawCert(canvas, c, name) {
    const x = canvas.getContext('2d'), W = 1600, H = 1130;
    canvas.width = W; canvas.height = H;
    x.fillStyle = '#eef4ff'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#d3e0f6'; x.lineWidth = 1.5;
    x.beginPath();
    for (let gx = 0; gx <= W; gx += 40) { x.moveTo(gx, 0); x.lineTo(gx, H); }
    for (let gy = 0; gy <= H; gy += 40) { x.moveTo(0, gy); x.lineTo(W, gy); }
    x.stroke();
    x.fillStyle = '#ffffff'; x.fillRect(80, 80, W - 160, H - 160);
    const edge = '#0d47c9';
    x.strokeStyle = edge; x.lineWidth = 6; x.strokeRect(45, 45, W - 90, H - 90);
    x.lineWidth = 2; x.strokeRect(80, 80, W - 160, H - 160);
    x.textAlign = 'center';
    const line = (text, y, size, color, weight = 400, max = 1350) => {
      x.fillStyle = color;
      do { x.font = `${weight} ${size}px ui-monospace, Menlo, Consolas, monospace`; } while (x.measureText(text).width > max && --size > 16);
      x.fillText(text, W / 2, y);
    };
    line('MOBILE ACADEMY', 190, 34, '#0d47c9', 800);
    line('Certificate of Completion', 300, 84, '#0d2c6b', 800);
    line('This certifies that', 405, 32, '#46639c');
    line(name, 525, 92, '#0d47c9', 700);
    x.fillStyle = edge; x.fillRect(W / 2 - 350, 560, 700, 3);
    line(`completed ${c.unit}`, 640, 32, '#46639c');
    line(c.title, 715, 50, '#0d2c6b', 700);
    line(`${c.list.length} lessons passed, exam passed`, 790, 28, '#46639c');
    x.beginPath(); x.arc(W / 2, 885, 55, 0, Math.PI * 2); x.fillStyle = edge; x.fill();
    line('✓', 909, 66, '#ffffff', 800);
    line(`Date: ${c.date}   ·   ID: ${certCode(name + c.id + c.date)}`, 990, 24, '#46639c');
    line('Self-study course. This is not an accredited or official qualification.', 1028, 20, '#46639c');
  }
  function certificates(selected) {
    const all = certList(), current = all.find(c => c.id === selected && c.ready) || all.find(c => c.ready);
    app.innerHTML = `<h1 class="in">Certificates</h1>
      <p class="muted in">A stage certificate needs all its lessons and its exam. A course certificate needs every lesson, every stage exam and the final exam of that route.</p>
      <div class="card in"><label for="name">Your name, as it should appear</label><input type="text" id="name" maxlength="60" value="${esc(state.name)}">
        <p class="row">${all.map(c => `<button type="button" class="btn ${c === current ? 'main' : ''}" data-cert="${c.id}" ${c.ready ? '' : 'disabled'}>${c.ready ? '🏆' : '🔒'} ${esc(c.label || c.title)} (${doneCount(c.list)}/${c.list.length})</button>`).join('')}</p>
      </div>
      ${current ? '<div class="certwrap"><canvas id="cert" role="img" aria-label="Your certificate"></canvas><p><button type="button" class="btn main" id="dl">Download PNG</button></p></div>' : '<p>No certificate unlocked yet. Pass your first stage.</p>'}`;
    const input = $('#name');
    const redraw = () => current && drawCert($('#cert'), current, input.value.trim() || 'Your Name');
    input.oninput = () => { state.name = input.value; save(); redraw(); };
    $$('[data-cert]').forEach(b => { b.onclick = () => certificates(b.dataset.cert); });
    redraw();
    if (current) $('#dl').onclick = () => {
      if (!input.value.trim()) { toast('Write your name first.'); input.focus(); return; }
      const a = document.createElement('a');
      a.download = `certificate-${current.id}.png`; a.href = $('#cert').toDataURL('image/png'); a.click();
    };
  }

  function progress() {
    app.innerHTML = `<h1 class="in">My progress</h1>
      <div class="card in"><div class="ring" style="--p:${percent(all)}">${percent(all)}%</div>
      <p>${Object.values(TRACKS).map(t => `${t.label}: ${doneCount(lessonsOf(t))} of ${lessonsOf(t).length} lessons passed, final exam ${state.exams[t.exam] ? state.exams[t.exam].score + '%' : 'not passed'}.`).join('<br>')}</p>
      <ul>${stages.map(s => `<li>${esc(s.title)}: ${doneCount(s.lessons)}/${s.lessons.length}, exam ${state.exams[s.id] ? state.exams[s.id].score + '%' : 'not passed'}</li>`).join('')}</ul></div>
      <div class="card in"><h2>Backup</h2><p class="muted">Progress is saved only in this browser. Download a backup to move it to another device.</p>
      <p class="row"><button type="button" class="btn main" id="exp">Download backup</button><label class="btn">Restore backup<input type="file" id="imp" accept=".json,application/json" hidden></label><button type="button" class="btn" id="sum">Copy summary for Claude</button><button type="button" class="btn" id="reset">Reset</button></p></div>`;
    $('#exp').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
      a.download = 'mobile-academy-progress.json'; a.click(); URL.revokeObjectURL(a.href);
    };
    $('#imp').onchange = async e => {
      try {
        const data = JSON.parse(await e.target.files[0].text());
        if (!data || typeof data.done !== 'object') throw new Error('wrong file');
        state = Object.assign(fresh(), data); save(); progress(); toast('Progress restored.');
      } catch { toast('That file is not a progress backup.'); }
    };
    $('#sum').onclick = () => {
      const notes = all.filter(l => state.notes[l.id]).map(l => `- ${l.title}: ${state.notes[l.id]}`).join('\n');
      copy(`My course progress: ${Object.values(TRACKS).map(t => `${t.name} ${doneCount(lessonsOf(t))}/${lessonsOf(t).length}, next: ${lessonsOf(t).find(l => !state.done[l.id])?.title || 'all done'}`).join('; ')}.\nMy open questions:\n${notes || '(none)'}\n\nHelp me plan my next week in simple words.`, 'Copied. Paste it into Claude.');
    };
    $('#reset').onclick = () => { if (confirm('Delete all progress in this browser?')) { state = fresh(); save(); progress(); } };
  }

  // ---------- router ----------
  function render() {
    clearInterval(timer); timer = null;
    const [page = '', id] = location.hash.replace(/^#\/?/, '').split('/');
    window.Editor.stop();
    const pages = { lesson, exam, final: () => exam('final'), 'final-python': () => exam('final-python'), 'final-ai': () => exam('final-ai'), 'final-iot': () => exam('final-iot'), iot: () => home(TRACKS.iot), python: () => home(TRACKS.python), ai: () => home(TRACKS.ai),
      editor: lang => window.Editor.page(app, lang, say), resources, certificates, progress };
    if (!['lesson', 'exam'].includes(page)) track = TRACKS[page.replace('final-', '')] || TRACKS.mobile;
    say({
      '': `${doneCount(lessonsOf(TRACKS.mobile))} of ${lessonsOf(TRACKS.mobile).length} lessons passed. ${doneCount(lessonsOf(TRACKS.mobile)) ? 'Carry on.' : 'Start at stage 0.'}`,
      python: 'Python: read, run, test.',
      ai: 'AI: check everything it tells you. Including this route.',
      iot: 'IoT: every default password is an open door.',
      editor: 'Run it before you believe it.',
      resources: 'Official sources first. Blogs second.',
      certificates: 'Certificates are earned here, one stage at a time.',
      progress: 'Back up your progress. Browsers forget. Unlike some of us.'
    }[page] || '');
    (pages[page] || (() => home()))(id);
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (page || 'home')));
    scrollTo({ top: 0, behavior: 'instant' });
    updateBar();
  }

  const setTheme = t => { document.documentElement.dataset.theme = t; };
  let theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  try { theme = localStorage.getItem(KEY + '-theme') || theme; } catch { /* storage blocked */ }
  setTheme(theme);
  document.getElementById('theme').onclick = () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { localStorage.setItem(KEY + '-theme', theme); } catch { /* storage blocked */ }
  };

  addEventListener('hashchange', () => { render(); app.focus({ preventScroll: true }); });
  render();
})();
