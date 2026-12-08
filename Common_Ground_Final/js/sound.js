// Sound effects and calm background music, made with the Web Audio API (no sound files)
const SOUND = (() => {
  let ctx = null, master = null, musicGain = null, musicTimer = null;
  const prefs = { sound: true, music: true };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem('commonground.audio') || '{}')); } catch (e) { /* storage blocked */ }
  const savePrefs = () => { try { localStorage.setItem('commonground.audio', JSON.stringify(prefs)); } catch (e) { /* storage blocked */ } };

  function unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0; musicGain.connect(master);
    if (prefs.music) startMusic();
  }
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);

  // One soft note: frequency, start delay, length, wave type, volume
  function note(freq, at = 0, len = 0.15, type = 'triangle', vol = 0.25, out = master) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g); g.connect(out);
    o.start(t); o.stop(t + len + 0.05);
  }
  // Short noise burst for thuds and hammers
  function noise(at = 0, len = 0.08, vol = 0.2, freq = 900) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    src.buffer = buf; src.connect(f); f.connect(g); g.connect(master);
    src.start(t);
  }

  const N = { C4: 261.6, D4: 293.7, E4: 329.6, F4: 349.2, G4: 392, A4: 440, B4: 493.9, C5: 523.3, D5: 587.3, E5: 659.3, G5: 784, A3: 220, G3: 196, F3: 174.6, C3: 130.8, E3: 164.8 };
  const SFX = {
    click: () => note(1200, 0, 0.04, 'square', 0.05),
    build: () => { noise(0, 0.07, 0.25, 600); noise(0.12, 0.07, 0.2, 700); note(N.G4, 0.05, 0.12, 'square', 0.06); },
    done: () => { note(N.C5, 0, 0.18); note(N.E5, 0.08, 0.18); note(N.G5, 0.16, 0.3); },
    coin: () => { note(N.E5 * 2, 0, 0.08, 'square', 0.07); note(N.G5 * 2, 0.07, 0.2, 'square', 0.07); },
    good: () => { note(N.E4, 0, 0.15); note(N.A4, 0.1, 0.25); },
    bad: () => { note(N.D4, 0, 0.2, 'sawtooth', 0.08); note(N.A3, 0.15, 0.35, 'sawtooth', 0.08); },
    event: () => { note(N.A4, 0, 0.12, 'square', 0.08); note(N.A4, 0.16, 0.12, 'square', 0.08); note(N.E5, 0.32, 0.25, 'square', 0.08); },
    win: () => [N.C4, N.E4, N.G4, N.C5, N.G4, N.C5].forEach((f, i) => note(f, i * 0.13, i === 5 ? 0.7 : 0.18, 'triangle', 0.28)),
    lose: () => [N.G4, N.F4, N.E4, N.C4].forEach((f, i) => note(f, i * 0.25, 0.4, 'triangle', 0.22)),
    error: () => note(N.C3 * 1.5, 0, 0.12, 'square', 0.06),
  };
  function play(name) { if (prefs.sound && ctx && SFX[name]) SFX[name](); }

  // Background music: a slow loop of four chords with a few random notes on top
  const CHORDS = [[N.C3, N.E4, N.G4], [N.A3, N.C4, N.E4], [N.F3, N.A4, N.C5], [N.G3, N.B4, N.D5]];
  const MELODY = [N.C5, N.D5, N.E5, N.G5, N.A4, N.G4];
  let bar = 0;
  function musicBar() {
    const ch = CHORDS[bar % CHORDS.length];
    ch.forEach((f, i) => note(f, i * 0.02, 3.6, 'sine', i === 0 ? 0.35 : 0.2, musicGain));
    for (let k = 0; k < 3; k++) if (Math.random() < 0.55) note(MELODY[Math.floor(Math.random() * MELODY.length)], 0.6 + k * 1.1, 0.9, 'triangle', 0.12, musicGain);
    bar++;
  }
  function startMusic() {
    if (!ctx || musicTimer) return;
    musicGain.gain.setTargetAtTime(0.18, ctx.currentTime, 1.5);
    musicBar();
    musicTimer = setInterval(musicBar, 3600);
  }
  function stopMusic() {
    if (!ctx || !musicTimer) return;
    musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    clearInterval(musicTimer); musicTimer = null;
  }

  function setSound(on) { prefs.sound = on; savePrefs(); }
  function setMusic(on) { prefs.music = on; savePrefs(); if (on) { unlock(); startMusic(); } else stopMusic(); }

  return { play, setSound, setMusic, get sound() { return prefs.sound; }, get music() { return prefs.music; } };
})();