// Audio/Sound system for Zambia Defence Act Learning System
// Uses Web Audio API for reliable sound playback

export type SoundType =
  | 'correct'
  | 'wrong'
  | 'streak'
  | 'achievement'
  | 'levelup'
  | 'click'
  | 'timer-warning'
  | 'complete';

interface SoundConfig {
  frequency: number;
  duration: number;
  type: OscillatorType;
  gain: number;
  delay?: number;
}

const SOUNDS: Record<SoundType, SoundConfig | SoundConfig[]> = {
  correct: { frequency: 523.25, duration: 0.15, type: 'sine', gain: 0.3 }, // C5
  wrong: { frequency: 200, duration: 0.3, type: 'sawtooth', gain: 0.2 }, // Low buzz
  streak: [
    { frequency: 523.25, duration: 0.1, type: 'sine', gain: 0.2 }, // C5
    { frequency: 659.25, duration: 0.1, type: 'sine', gain: 0.2 }, // E5
    { frequency: 783.99, duration: 0.15, type: 'sine', gain: 0.25 }, // G5
  ],
  achievement: [
    { frequency: 392, duration: 0.15, type: 'sine', gain: 0.2 }, // G4
    { frequency: 523.25, duration: 0.15, type: 'sine', gain: 0.25 }, // C5
    { frequency: 659.25, duration: 0.15, type: 'sine', gain: 0.25 }, // E5
    { frequency: 783.99, duration: 0.25, type: 'sine', gain: 0.3 }, // G5
  ],
  levelup: [
    { frequency: 261.63, duration: 0.2, type: 'sine', gain: 0.25 }, // C4
    { frequency: 329.63, duration: 0.2, type: 'sine', gain: 0.25 }, // E4
    { frequency: 392, duration: 0.2, type: 'sine', gain: 0.25 }, // G4
    { frequency: 523.25, duration: 0.35, type: 'sine', gain: 0.3 }, // C5
  ],
  click: { frequency: 800, duration: 0.05, type: 'sine', gain: 0.1 },
  'timer-warning': { frequency: 440, duration: 0.1, type: 'square', gain: 0.15 },
  complete: [
    { frequency: 392, duration: 0.15, type: 'sine', gain: 0.2 }, // G4
    { frequency: 523.25, duration: 0.15, type: 'sine', gain: 0.25 }, // C5
    { frequency: 659.25, duration: 0.4, type: 'sine', gain: 0.3 }, // E5
  ],
};

class AudioManager {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;
  private volume: number = 0.5;

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    // Resume if suspended (browser autoplay policy)
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.audioContext;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  play(sound: SoundType) {
    if (!this.enabled) return;

    const configs = Array.isArray(SOUNDS[sound]) ? SOUNDS[sound] : [SOUNDS[sound]];
    const ctx = this.getContext();
    const now = ctx.currentTime;

    configs.forEach((config, index) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = config.type;
      oscillator.frequency.setValueAtTime(config.frequency, now);

      const startTime = now + (config.delay || 0) + index * (config.duration * 0.8);
      const endTime = startTime + config.duration;

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(config.gain * this.volume, startTime + 0.02);
      gainNode.gain.linearRampToValueAtTime(0, endTime);

      oscillator.start(startTime);
      oscillator.stop(endTime + 0.01);
    });
  }

  // Play a custom tone sequence (for special events)
  playToneSequence(notes: { freq: number; duration: number; delay?: number }[]) {
    if (!this.enabled) return;

    const ctx = this.getContext();
    const now = ctx.currentTime;

    notes.forEach((note, index) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(note.freq, now);

      const startTime = now + (note.delay || 0) + index * 0.15;
      const endTime = startTime + note.duration;

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.3 * this.volume, startTime + 0.02);
      gainNode.gain.linearRampToValueAtTime(0, endTime);

      oscillator.start(startTime);
      oscillator.stop(endTime + 0.01);
    });
  }
}

export const audioManager = new AudioManager();

// React hook for using audio in components
import { useCallback, useEffect, useState } from 'react';

export function useAudio() {
  const [isEnabled, setIsEnabled] = useState(true);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    // Load saved settings
    const savedEnabled = localStorage.getItem('sound-enabled');
    const savedVolume = localStorage.getItem('sound-volume');

    if (savedEnabled !== null) {
      setIsEnabled(savedEnabled === 'true');
      audioManager.setEnabled(savedEnabled === 'true');
    }
    if (savedVolume !== null) {
      const vol = parseFloat(savedVolume);
      setVolume(vol);
      audioManager.setVolume(vol);
    }
  }, []);

  const toggleSound = useCallback(() => {
    setIsEnabled(prev => {
      const newValue = !prev;
      audioManager.setEnabled(newValue);
      localStorage.setItem('sound-enabled', String(newValue));
      return newValue;
    });
  }, []);

  const updateVolume = useCallback((newVolume: number) => {
    setVolume(newVolume);
    audioManager.setVolume(newVolume);
    localStorage.setItem('sound-volume', String(newVolume));
  }, []);

  const play = useCallback((sound: SoundType) => {
    audioManager.play(sound);
  }, []);

  return {
    isEnabled,
    volume,
    toggleSound,
    updateVolume,
    play,
    audioManager,
  };
}
