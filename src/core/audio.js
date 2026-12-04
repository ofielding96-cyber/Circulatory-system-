// Procedural sound (Web Audio API) + optional narration (speech synthesis).
// Nothing is downloaded; audio starts only after the user switches it on.
export class AudioEngine {
  constructor(settings) {
    this.settings = settings; this.ctx = null; this.enabled = false;
    this.speechOK = typeof window !== 'undefined' && 'speechSynthesis' in window;
  }
  ensure() {
    if (this.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = this.settings.get('volume'); this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 2, buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), ch = buf.getChannelData(0);
      let last = 0; for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; ch[i] = last * 3.5; }
      this.noiseBuf = buf;
      const src = this.ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      this.ambFilter = this.ctx.createBiquadFilter(); this.ambFilter.type = 'lowpass'; this.ambFilter.frequency.value = 400;
      this.ambGain = this.ctx.createGain(); this.ambGain.gain.value = 0;
      src.connect(this.ambFilter).connect(this.ambGain).connect(this.master); src.start();
      return true;
    } catch (e) { this.ctx = null; return false; }
  }
  setEnabled(on) {
    this.enabled = on;
    if (on) { if (!this.ensure()) return false; this.ctx.resume(); }
    else if (this.ctx) this.ctx.suspend();
    if (!on) this.stopSpeech();
    return true;
  }
  setVolume(v) { if (this.master) this.master.gain.value = v; }
  beat(type) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime, osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(type === 'lub' ? 58 : 74, t); osc.frequency.exponentialRampToValueAtTime(34, t + 0.16);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(type === 'lub' ? 0.9 : 0.6, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    osc.connect(g).connect(this.master); osc.start(t); osc.stop(t + 0.25);
  }
  update(region, heart) {
    if (!this.enabled || !this.ctx) return;
    const arterial = ['pa', 'aorta', 'coronary'].includes(region), cap = ['lung', 'syscap', 'myo'].includes(region);
    const base = cap ? 0.05 : arterial ? 0.12 + 0.28 * heart.P : 0.1;
    this.ambGain.gain.setTargetAtTime(base, this.ctx.currentTime, 0.05);
    this.ambFilter.frequency.setTargetAtTime(cap ? 900 : arterial ? 300 + 500 * heart.P : 260, this.ctx.currentTime, 0.08);
  }
  speak(text, onEnd) {
    if (!this.speechOK) return false;
    this.stopSpeech();
    const u = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    const gb = voices.find(v => /en-GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (gb) u.voice = gb;
    u.lang = 'en-GB'; u.rate = 0.95;
    u.onend = () => onEnd && onEnd(); u.onerror = () => onEnd && onEnd();
    speechSynthesis.speak(u);
    return true;
  }
  stopSpeech() { if (this.speechOK) speechSynthesis.cancel(); }
}
