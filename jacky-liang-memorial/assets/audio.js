/**
 * MemorialElegyAudio — Zero-Copyright Native Web Audio API Chamber Synthesis
 * Key: D natural minor (Aeolian) -> F major (relative major warm resolution)
 * Tempo: 50 BPM, 4/4 time (4.80s / bar, 38.40s seamless 8-bar loop)
 * Target Loudness: ~ -18.0 LUFS, Peak Limiter ceiling <= -3.0 dBFS
 * Policy: Strictly Muted-First (AudioContext created ONLY on explicit user gesture),
 *         180ms pop-free fade-out + suspend on visibilitychange (document.hidden) & pagehide.
 */
export class MemorialElegyAudio {
  constructor({
    onPlayStateChange = () => {},
    onBarChange = () => {},
    onBackgroundPause = () => {},
    externalMp3Url = null
  } = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.limiter = null;
    this.isPlaying = false;
    this.pausedByBackground = false;
    this.barIndex = 0;
    this.nextBarTime = 0;
    this.barDuration = 4.8; // 50 BPM, 4/4: 1.20s * 4 = 4.80s
    this.timerId = null;
    this.barUiTimers = [];
    this.onPlayStateChange = onPlayStateChange;
    this.onBarChange = onBarChange;
    this.onBackgroundPause = onBackgroundPause;
    this.externalMp3Url = externalMp3Url;
    this.htmlAudio = null;

    this.progression = [
      {
        chord: 'Dm(add9)',
        moodZh: '静默守夜',
        moodHant: '靜默守夜',
        moodEn: 'Silent Vigil',
        bass: 73.42,
        piano: [220.00, 293.66, 329.63, 349.23]
      },
      {
        chord: 'Bbmaj7/D',
        moodZh: '故乡记忆',
        moodHant: '故鄉記憶',
        moodEn: 'Memories of Home',
        bass: 73.42,
        piano: [233.08, 293.66, 349.23, 440.00]
      },
      {
        chord: 'Gm7',
        moodZh: '冬夜归途',
        moodHant: '冬夜歸途',
        moodEn: 'Winter Ride Home',
        bass: 98.00,
        piano: [233.08, 293.66, 349.23, 392.00]
      },
      {
        chord: 'Asus4(no3)',
        moodZh: '未竟牵挂',
        moodHant: '未竟牽掛',
        moodEn: 'Unfinished Dreams',
        bass: 110.00,
        piano: [220.00, 293.66, 329.63, 440.00]
      },
      {
        chord: 'Dm/F',
        moodZh: '破暗转折',
        moodHant: '破暗轉折',
        moodEn: 'Turning Toward Light',
        bass: 87.31,
        piano: [220.00, 293.66, 349.23, 440.00]
      },
      {
        chord: 'Fmaj9',
        moodZh: '遗爱微光',
        moodHant: '遺愛微光',
        moodEn: 'Gift of Life',
        bass: 87.31,
        piano: [220.00, 261.63, 329.63, 392.00]
      },
      {
        chord: 'Bbmaj7',
        moodZh: '守望同行',
        moodHant: '守望同行',
        moodEn: 'Standing Together',
        bass: 116.54,
        piano: [220.00, 293.66, 349.23, 440.00]
      },
      {
        chord: 'C6sus4/A',
        moodZh: '温和回环',
        moodHant: '溫和回環',
        moodEn: 'Gentle Return',
        bass: 110.00,
        piano: [196.00, 261.63, 329.63, 392.00]
      }
    ];

    this._registerVisibilityGuards();
  }

  static isSupported() {
    return typeof window !== 'undefined' && Boolean(window.AudioContext || window.webkitAudioContext);
  }

  _ensureAudioGraph() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();

    this.limiter = this.ctx.createDynamicsCompressor();
    this.limiter.threshold.setValueAtTime(-6.0, this.ctx.currentTime);
    this.limiter.knee.setValueAtTime(6.0, this.ctx.currentTime);
    this.limiter.ratio.setValueAtTime(12.0, this.ctx.currentTime);
    this.limiter.attack.setValueAtTime(0.005, this.ctx.currentTime);
    this.limiter.release.setValueAtTime(0.25, this.ctx.currentTime);

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    this.masterGain.connect(this.limiter);
    this.limiter.connect(this.ctx.destination);
    return true;
  }

  _triggerCelloBass(freq, startTime, duration) {
    const gainNode = this.ctx.createGain();
    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(340, startTime);
    lowpass.Q.setValueAtTime(1.05, startTime);

    [-3.5, 3.5].forEach((cents) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(cents, startTime);
      osc.connect(lowpass);
      osc.start(startTime);
      osc.stop(startTime + duration + 2.0);
    });

    const fundamental = this.ctx.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, startTime);
    fundamental.connect(lowpass);
    fundamental.start(startTime);
    fundamental.stop(startTime + duration + 2.0);

    const peak = 0.22;
    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(peak, startTime + 1.15);
    gainNode.gain.exponentialRampToValueAtTime(peak * 0.65, startTime + 2.55);
    gainNode.gain.setValueAtTime(peak * 0.65, startTime + duration);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 1.90);

    lowpass.connect(gainNode);
    gainNode.connect(this.masterGain);
  }

  _triggerFeltPiano(freq, startTime, holdDuration) {
    const gainNode = this.ctx.createGain();
    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.Q.setValueAtTime(0.707, startTime);
    lowpass.frequency.setValueAtTime(920, startTime);
    lowpass.frequency.exponentialRampToValueAtTime(460, startTime + 1.6);

    const mainOsc = this.ctx.createOscillator();
    mainOsc.type = 'triangle';
    mainOsc.frequency.setValueAtTime(freq, startTime);

    const harmonicOsc = this.ctx.createOscillator();
    harmonicOsc.type = 'sine';
    harmonicOsc.frequency.setValueAtTime(freq * 2, startTime);
    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.20, startTime);

    mainOsc.connect(lowpass);
    harmonicOsc.connect(harmonicGain);
    harmonicGain.connect(lowpass);

    const peak = 0.16;
    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(peak, startTime + 0.045);
    gainNode.gain.exponentialRampToValueAtTime(peak * 0.12, startTime + 1.90);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + holdDuration + 2.40);

    lowpass.connect(gainNode);
    gainNode.connect(this.masterGain);

    mainOsc.start(startTime);
    harmonicOsc.start(startTime);
    mainOsc.stop(startTime + holdDuration + 2.50);
    harmonicOsc.stop(startTime + holdDuration + 2.50);
  }

  _clearUiTimers() {
    this.barUiTimers.forEach((id) => window.clearTimeout(id));
    this.barUiTimers = [];
  }

  _runLookaheadScheduler() {
    if (!this.isPlaying || !this.ctx) return;
    while (this.nextBarTime < this.ctx.currentTime + 0.6) {
      const idx = this.barIndex % this.progression.length;
      const bar = this.progression[idx];
      this._triggerCelloBass(bar.bass, this.nextBarTime, this.barDuration);

      bar.piano.forEach((freq, i) => {
        this._triggerFeltPiano(freq, this.nextBarTime + 0.12 + i * 0.095, 2.4);
      });
      this._triggerFeltPiano(bar.piano[1], this.nextBarTime + 2.45, 1.8);
      this._triggerFeltPiano(bar.piano[3], this.nextBarTime + 3.60, 1.4);

      const delayMs = Math.max(0, Math.round((this.nextBarTime - this.ctx.currentTime) * 1000));
      const uiTimer = window.setTimeout(() => {
        if (this.isPlaying) {
          this.onBarChange(idx, bar);
        }
      }, delayMs);
      this.barUiTimers.push(uiTimer);

      this.nextBarTime += this.barDuration;
      this.barIndex += 1;
    }
    this.timerId = window.setTimeout(() => this._runLookaheadScheduler(), 200);
  }

  async toggleVigilAudio() {
    if (!this._ensureAudioGraph()) {
      return false;
    }
    if (this.isPlaying) {
      await this.pause(false);
      return false;
    }
    this.pausedByBackground = false;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    this.isPlaying = true;
    this.nextBarTime = now + 0.08;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.126, now + 2.5);

    this._runLookaheadScheduler();
    this.onPlayStateChange(true);
    return true;
  }

  async pause(fromBackground = false) {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;
    this.pausedByBackground = fromBackground;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this._clearUiTimers();

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    window.setTimeout(() => {
      if (!this.isPlaying && this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }, 210);

    this.onPlayStateChange(false);
    if (fromBackground) {
      this.onBackgroundPause();
    }
  }

  _registerVisibilityGuards() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.isPlaying) {
        this.pause(true);
      }
    });
    window.addEventListener('pagehide', () => {
      if (this.isPlaying) {
        this.pause(true);
      }
    });
  }
}
