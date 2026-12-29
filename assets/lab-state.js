// Hands-on experiment for the "State and recomposition" lesson.
window.LABS = window.LABS || {};
window.LABS['a-state'] = (el, say) => {
  'use strict';
  const MODES = {
    none: { line: '    var count by mutableIntStateOf(0)', where: 'Nothing is kept' },
    remember: { line: '    var count by remember { mutableIntStateOf(0) }', where: 'In the composition' },
    saveable: { line: '    var count by rememberSaveable { mutableIntStateOf(0) }', where: 'Also in saved instance state' }
  };
  el.innerHTML = `
    <h2>Experiment: what does your screen remember?</h2>
    <div class="row seg">
      <button type="button" class="btn" data-mode="none">no remember</button>
      <button type="button" class="btn" data-mode="remember">remember</button>
      <button type="button" class="btn" data-mode="saveable">rememberSaveable</button>
    </div>
    <div class="bench">
      <div class="phone"><b class="screen"></b><button type="button" class="btn main" data-add>Add one</button><button type="button" class="btn" data-turn>Rotate phone</button></div>
      <div class="memory"><span class="muted">Kept in memory</span><output></output><small class="muted"></small></div>
    </div>
    <pre class="lab-code"><span data-l="fun">@Composable fun Counter() {</span><span data-l="state"></span><span>    Column {</span><span data-l="text">        Text("Count: $count")</span><span data-l="click">        Button(onClick = { count++ }) {</span><span>            Text("Add one")</span><span>        }</span><span>    }</span><span>}</span></pre>
    <ul class="checks">
      <li data-check="1">Without remember, press “Add one” 3 times.</li>
      <li data-check="2">With remember, reach 3, then rotate the phone.</li>
      <li data-check="3">With rememberSaveable, reach 3, then rotate the phone.</li>
    </ul>`;
  const q = s => el.querySelector(s);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let mode = 'none', count = 0, tries = 0, busy = false;
  const light = name => el.querySelectorAll('pre span').forEach(s => s.classList.toggle('act', s.dataset.l === name));
  const show = () => {
    q('.screen').textContent = 'Count: ' + count;
    q('output').textContent = mode === 'none' ? '—' : count;
    q('.memory small').textContent = MODES[mode].where;
  };
  const check = n => q(`[data-check="${n}"]`).classList.add('done');
  function choose(m) {
    mode = m; count = 0; tries = 0;
    el.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    q('[data-l="state"]').textContent = MODES[m].line;
    light('state'); show();
  }
  el.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => { choose(b.dataset.mode); say('Now press “Add one” and watch the code.'); }; });
  q('[data-add]').onclick = async () => {
    if (busy) return; busy = true;
    light('click'); await wait(350);
    light('fun'); await wait(350);
    light('state'); count = mode === 'none' ? 0 : count + 1; await wait(350);
    light('text'); show(); tries++;
    if (mode === 'none') { say('Still zero. The function ran again and made a new 0. Android Studio would warn you about that line.', 'sad'); if (tries >= 3) check(1); }
    else say('The state changed, the function ran again, and the value was still there.', 'happy');
    busy = false;
  };
  q('[data-turn]').onclick = async () => {
    if (busy) return; busy = true;
    const before = count;
    q('.phone').classList.toggle('turn'); light('fun'); await wait(700); light('state');
    if (mode !== 'saveable') count = 0;
    show();
    if (before === 0) say('You rotated an empty counter. Thorough.', 'puzzled');
    else if (mode === 'saveable') { say('Still there. Saved and restored.', 'happy'); if (before >= 3) check(3); }
    else { say('Gone. Rotation recreated the activity, and remember does not survive that.', 'sad'); if (before >= 3) check(2); }
    busy = false;
  };
  choose('none');
};
