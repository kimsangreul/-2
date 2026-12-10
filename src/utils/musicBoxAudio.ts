// Pure Web Audio API Music-Box Christmas Carol Synthesizer (zero external assets or APIs)

interface NoteStep {
  freq: number; // Hz (0 = rest)
  beats: number;
}

const NOTE_FREQ: Record<string, number> = {
  R: 0,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
};

// "We Wish You a Merry Christmas" + "Jingle Bells" chorus in gentle music-box tempo
const CAROL_MELODY: NoteStep[] = [
  // We wish you a Merry Christmas
  { freq: NOTE_FREQ.G4, beats: 1 },
  { freq: NOTE_FREQ.C5, beats: 1 },
  { freq: NOTE_FREQ.C5, beats: 0.5 },
  { freq: NOTE_FREQ.D5, beats: 0.5 },
  { freq: NOTE_FREQ.C5, beats: 0.5 },
  { freq: NOTE_FREQ.B4, beats: 0.5 },
  { freq: NOTE_FREQ.A4, beats: 1 },
  { freq: NOTE_FREQ.A4, beats: 1 },
  // We wish you a Merry Christmas
  { freq: NOTE_FREQ.A4, beats: 1 },
  { freq: NOTE_FREQ.D5, beats: 1 },
  { freq: NOTE_FREQ.D5, beats: 0.5 },
  { freq: NOTE_FREQ.E5, beats: 0.5 },
  { freq: NOTE_FREQ.D5, beats: 0.5 },
  { freq: NOTE_FREQ.C5, beats: 0.5 },
  { freq: NOTE_FREQ.B4, beats: 1 },
  { freq: NOTE_FREQ.G4, beats: 1 },
  // We wish you a Merry Christmas
  { freq: NOTE_FREQ.G4, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 0.5 },
  { freq: NOTE_FREQ.F5, beats: 0.5 },
  { freq: NOTE_FREQ.E5, beats: 0.5 },
  { freq: NOTE_FREQ.D5, beats: 0.5 },
  { freq: NOTE_FREQ.C5, beats: 1 },
  { freq: NOTE_FREQ.A4, beats: 1 },
  // And a Happy New Year
  { freq: NOTE_FREQ.G4, beats: 0.5 },
  { freq: NOTE_FREQ.G4, beats: 0.5 },
  { freq: NOTE_FREQ.A4, beats: 1 },
  { freq: NOTE_FREQ.D5, beats: 1 },
  { freq: NOTE_FREQ.B4, beats: 1 },
  { freq: NOTE_FREQ.C5, beats: 2 },
  { freq: NOTE_FREQ.R, beats: 1 },

  // Jingle Bells chorus
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 2 },
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 2 },
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.G5, beats: 1 },
  { freq: NOTE_FREQ.C5, beats: 1.5 },
  { freq: NOTE_FREQ.D5, beats: 0.5 },
  { freq: NOTE_FREQ.E5, beats: 3 },
  { freq: NOTE_FREQ.R, beats: 1 },
  { freq: NOTE_FREQ.F5, beats: 1 },
  { freq: NOTE_FREQ.F5, beats: 1 },
  { freq: NOTE_FREQ.F5, beats: 1.5 },
  { freq: NOTE_FREQ.F5, beats: 0.5 },
  { freq: NOTE_FREQ.F5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 1 },
  { freq: NOTE_FREQ.E5, beats: 0.5 },
  { freq: NOTE_FREQ.E5, beats: 0.5 },
  { freq: NOTE_FREQ.G5, beats: 1 },
  { freq: NOTE_FREQ.G5, beats: 1 },
  { freq: NOTE_FREQ.F5, beats: 1 },
  { freq: NOTE_FREQ.D5, beats: 1 },
  { freq: NOTE_FREQ.C5, beats: 3 },
  { freq: NOTE_FREQ.R, beats: 1.5 },
];

class MusicBoxEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playChimeNote(freq: number, startTime: number, durationSec: number, volume = 0.085) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    // Warm celesta / music box fundamental
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.5);

    // Delicate bell overtone (2x frequency)
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.linearRampToValueAtTime(volume * 0.22, startTime + 0.008);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.45, durationSec));

    overtone.connect(overtoneGain);
    overtoneGain.connect(ctx.destination);
    overtone.start(startTime);
    overtone.stop(startTime + Math.min(0.5, durationSec + 0.05));
  }

  private scheduleNext = () => {
    if (!this.isPlaying || !this.ctx) return;

    const note = CAROL_MELODY[this.stepIndex % CAROL_MELODY.length];
    const beatMs = 430;
    const durationSec = (note.beats * beatMs) / 1000;

    if (note.freq > 0) {
      this.playChimeNote(note.freq, this.ctx.currentTime + 0.02, durationSec);
    }

    this.stepIndex = (this.stepIndex + 1) % CAROL_MELODY.length;
    this.timerId = window.setTimeout(this.scheduleNext, note.beats * beatMs);
  };

  public start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public playSparkleFlourish() {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.B5];
    notes.forEach((f, idx) => {
      this.playChimeNote(f, now + idx * 0.065, 0.35, 0.055);
    });
  }
}

export const musicBox = new MusicBoxEngine();
