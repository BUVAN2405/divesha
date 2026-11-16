/**
 * Web Audio ambient Indian classical Tanpura drone and bell sound synthesizer
 * Provides immersive real-time audio without external network audio files.
 */

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private oscillators: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;

  public toggleSound(shouldPlay?: boolean): boolean {
    const target = shouldPlay !== undefined ? shouldPlay : !this.isPlaying;
    if (target) {
      this.start();
    } else {
      this.stop();
    }
    return this.isPlaying;
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }

  private start() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.stop();

      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 1.2);
      masterGain.connect(this.ctx.destination);
      this.gainNode = masterGain;

      // Authentic Tanpura base frequencies (Root C#3 ~ 138.59 Hz, Pa ~ 207.65 Hz, Sa octaves)
      const baseFreq = 138.59;
      const notes = [
        baseFreq * 1.5, // Pa (fifth)
        baseFreq * 2.0, // Sa (high)
        baseFreq * 2.0 * 1.002, // Sa subtle chorus detune
        baseFreq,       // Sa (low fundamental drone)
      ];

      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.gainNode) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();

        // Warm triangle and sine waves
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Low pass filter for warm organic silk temple feel
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(650 + idx * 120, this.ctx.currentTime);

        noteGain.gain.setValueAtTime(0.08 / (idx + 1), this.ctx.currentTime);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.gainNode);

        osc.start();
        this.oscillators.push(osc);
      });

      this.isPlaying = true;
    } catch {
      this.isPlaying = false;
    }
  }

  private stop() {
    if (this.gainNode && this.ctx) {
      try {
        this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, this.ctx.currentTime);
        this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
      } catch {
        // ignore
      }
    }
    setTimeout(() => {
      this.oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      this.oscillators = [];
      this.isPlaying = false;
    }, 500);
  }
}

export const ambientAudio = new AmbientAudioEngine();
