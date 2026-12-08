// Start-up, game flow and saving
const SAVE_KEY = 'commonground.save.v1';

const GAME = {
  state: null,
  scene: null,
  speed: 0,
  lastSpeed: 1,
  modeChosen: false,

  setSpeed(v) {
    if (v > 0) this.lastSpeed = v;
    this.speed = v;
    UI.update();
  },

  // Start a fresh game. mode = 'challenge' or 'endless'; null shows the start screen.
  restart(mode, tips = true) {
    this.modeChosen = !!mode;
    this.state = SIM.newGame(mode || 'challenge');
    this.state.tutorial = tips;
    this.speed = 0;
    TUTORIAL.reset();
    UI.reset();
    this.scene.scene.restart();
  },

  // The game is saved in the browser after every month, goal choice and event.
  save() {
    const s = this.state;
    if (!s || !this.modeChosen) return;
    try {
      if (s.phase === 'over') localStorage.removeItem(SAVE_KEY);
      else localStorage.setItem(SAVE_KEY, JSON.stringify(s));
    } catch (e) { /* storage full or blocked: the game goes on without saving */ }
  },
  savedInfo() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return { mode: s.mode, year: s.year, month: s.month };
    } catch (e) { return null; }
  },
  continueSaved() {
    try { this.state = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { this.restart(null); return; }
    this.modeChosen = true;
    this.speed = 0;
    TUTORIAL.reset();
    UI.reset();
    this.scene.scene.restart();
  },

  // Called by the scene clock (or the N key) at the end of every month.
  endMonth() {
    const s = this.state;
    SIM.endMonth(s);
    this.scene.monthClock = 0;
    UI.setMonthProgress(0);
    UI.refreshAll();
    const done = s.finished || [];
    done.forEach((f, i) => this.scene.time.delayedCall(i * 300, () => this.scene.floatText(f.c, f.r, f.text, f.good)));
    if (done.length) SOUND.play('done');
    if (s.phase === 'event') { SOUND.play('event'); UI.showEvent(s.pendingEvent); }
    else if (s.phase === 'election') { const res = SIM.runElection(s); SOUND.play(res.type === 'won' ? 'win' : 'lose'); UI.showResult(res); }
    else if (s.phase === 'over') { SOUND.play('lose'); UI.showResult(s.result); }
    this.save();
  },
};

window.addEventListener('beforeunload', () => GAME.save());
window.addEventListener('load', () => {
  GAME.state = SIM.newGame('challenge');
  UI.init();
  new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    pixelArt: true,
    backgroundColor: '#26343d',
    scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
    scene: [CityScene],
  });
});