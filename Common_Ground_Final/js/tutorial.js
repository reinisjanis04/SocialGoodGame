// Tips that guide the player through the first year, one after another.
const TUTORIAL = (() => {
  const STEPS = [
    { id: 'welcome',
      text: 'Welcome, Mayor! Open <b>Build</b> on the left (or press B). Services such as clinics and parks raise approval in their district.',
      done: (s, ui) => ui.panel === 'build' },
    { id: 'menu',
      text: 'In the Build menu, each card shows the price, the building time and the district that values it most. Pick one, then click a green plot on the map.',
      done: s => s.tipFlags.placed },
    { id: 'speed',
      text: 'Construction takes a few months. Press <b>1</b> to <b>4</b> or the speed buttons at the top to change the speed, and <b>Space</b> to pause. You can build while paused.',
      done: s => s.tipFlags.speed },
    { id: 'strip',
      text: 'The strip at the bottom shows each district: approval, smog, health, jobs, rent and quality of life. Below 35% approval, people protest.' },
    { id: 'bus',
      text: 'Millbrook workers need a way across the river to reach jobs. Try a bus line: <b>Build › Transport</b>, with one stop on each bank.',
      done: s => s.lines.length > 0 },
    { id: 'policies',
      text: 'Open <b>Policies</b> (P) to set taxes for each district. Higher taxes bring money but cost approval there.',
      done: (s, ui) => ui.panel === 'policies' },
    { id: 'events',
      text: 'During the year, events will ask you to choose. Some are integrity tests: secret money that can come out later as a scandal.' },
    { id: 'vote',
      text: 'In December every district votes. You need more than half of all votes. Your goals for the year are in the top right. Good luck!' },
  ];

  function step(s) { return STEPS.find(st => !s.tipsDone.includes(st.id)) || null; }
  function active(s) { return s.tutorial && s.yearIndex === 1 && s.phase === 'playing' && document.getElementById('modal').hidden; }

  function check() {
    const s = GAME.state, box = document.getElementById('tip');
    if (!s || !box) return;
    if (!s.tipsDone) s.tipsDone = [];
    if (!s.tipFlags) s.tipFlags = {};
    // skip every tip whose task is already done
    let cur = step(s);
    while (cur && cur.done && cur.done(s, UI)) { s.tipsDone.push(cur.id); cur = step(s); }
    if (!cur || !active(s)) { box.hidden = true; return; }
    box.querySelector('p').innerHTML = cur.text;
    box.querySelector('#tip-ok').textContent = STEPS.indexOf(cur) === STEPS.length - 1 ? 'Done' : 'Next tip';
    box.hidden = false;
  }
  function next() {
    const s = GAME.state, cur = step(s);
    if (cur) s.tipsDone.push(cur.id);
    check();
  }
  function flag(name) { if (GAME.state && GAME.state.tipFlags) { GAME.state.tipFlags[name] = true; check(); } }
  function reset() {}

  function init() {
    const box = document.getElementById('tip');
    box.querySelector('#tip-ok').onclick = next;
    box.querySelector('#tip-skip').onclick = () => { GAME.state.tutorial = false; box.hidden = true; };
  }

  return { init, check, flag, reset };
})();