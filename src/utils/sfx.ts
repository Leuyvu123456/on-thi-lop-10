export type SoundEffect =
  | 'click'
  | 'correct'
  | 'wrong'
  | 'ding'
  | 'chest'
  | 'record'
  | 'levelup'
  | 'shield';

let sharedCtx: AudioContext | null = null;
let sfxEnabled = true;

export function setSfxEnabled(enabled: boolean): void {
  sfxEnabled = enabled;
}

export function isSfxEnabled(): boolean {
  return sfxEnabled;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (sharedCtx) {
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume().catch(() => undefined);
    }
    return sharedCtx;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    sharedCtx = new AudioCtx();
    return sharedCtx;
  } catch {
    return null;
  }
}

function playTone(
  ctx: AudioContext,
  opts: {
    freq: number;
    endFreq?: number;
    startOffset?: number;
    duration: number;
    type?: OscillatorType;
    gain?: number;
  }
): void {
  const now = ctx.currentTime + (opts.startOffset ?? 0);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = opts.type ?? 'sine';
  osc.frequency.setValueAtTime(opts.freq, now);
  if (opts.endFreq) {
    osc.frequency.exponentialRampToValueAtTime(opts.endFreq, now + opts.duration);
  }
  const peak = opts.gain ?? 0.06;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + opts.duration + 0.02);
}

export function playSfx(effect: SoundEffect): void {
  if (!sfxEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (effect) {
      case 'click':
        playTone(ctx, { freq: 620, endFreq: 480, duration: 0.055, type: 'triangle', gain: 0.035 });
        break;
      case 'correct':
        playTone(ctx, { freq: 523.25, duration: 0.12, type: 'sine', gain: 0.06 });
        playTone(ctx, { freq: 659.25, startOffset: 0.08, duration: 0.2, type: 'sine', gain: 0.065 });
        break;
      case 'wrong':
        playTone(ctx, { freq: 240, endFreq: 165, duration: 0.2, type: 'sawtooth', gain: 0.03 });
        break;
      case 'ding':
        playTone(ctx, { freq: 587.33, duration: 0.16, type: 'sine', gain: 0.06 });
        playTone(ctx, { freq: 880, startOffset: 0.06, duration: 0.35, type: 'sine', gain: 0.055 });
        break;
      case 'chest':
        playTone(ctx, { freq: 392, duration: 0.14, type: 'triangle', gain: 0.065 });
        playTone(ctx, { freq: 523.25, startOffset: 0.09, duration: 0.16, type: 'triangle', gain: 0.065 });
        playTone(ctx, { freq: 659.25, startOffset: 0.18, duration: 0.18, type: 'triangle', gain: 0.065 });
        playTone(ctx, { freq: 783.99, startOffset: 0.27, duration: 0.42, type: 'sine', gain: 0.075 });
        break;
      case 'record':
      case 'levelup':
        playTone(ctx, { freq: 523.25, duration: 0.12, type: 'triangle', gain: 0.06 });
        playTone(ctx, { freq: 659.25, startOffset: 0.09, duration: 0.12, type: 'triangle', gain: 0.06 });
        playTone(ctx, { freq: 783.99, startOffset: 0.18, duration: 0.12, type: 'triangle', gain: 0.065 });
        playTone(ctx, { freq: 1046.5, startOffset: 0.28, duration: 0.48, type: 'sine', gain: 0.075 });
        break;
      case 'shield':
        playTone(ctx, { freq: 440, endFreq: 660, duration: 0.22, type: 'sine', gain: 0.055 });
        playTone(ctx, { freq: 880, startOffset: 0.15, duration: 0.28, type: 'triangle', gain: 0.05 });
        break;
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn phát âm thanh
  }
}
