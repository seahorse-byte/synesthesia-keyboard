export class SoundEngine {
  constructor() {
    this.audioContext = null;
    this.isInitialized = false;
    console.log("SoundEngine created");
  }

  async initialize() {
    if (this.isInitialized) {
      console.log("SoundEngine already initialized");
      return true;
    }

    try {
      console.log("Creating AudioContext...");
      this.audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      console.log("AudioContext created:", this.audioContext.state);

      // Resume if suspended (common in browsers)
      if (this.audioContext.state === "suspended") {
        console.log("Resuming AudioContext...");
        await this.audioContext.resume();
        console.log("AudioContext resumed:", this.audioContext.state);
      }

      this.isInitialized = true;
      console.log("SoundEngine initialized successfully");
      return true;
    } catch (error) {
      console.error("Failed to initialize audio:", error);
      return false;
    }
  }

  playNote(note, synthType = "default", duration = 0.5) {
    if (!this.isInitialized || !this.audioContext) {
      console.log("Audio not initialized");
      return;
    }

    try {
      const frequency = this.noteToFrequency(note);
      console.log("Playing note:", note, "frequency:", frequency);

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      // Set oscillator type based on synth type
      let oscType = "sine";
      if (synthType === "pluck") oscType = "square";
      if (synthType === "bell") oscType = "triangle";
      if (synthType === "pad") oscType = "sawtooth";

      oscillator.type = oscType;
      oscillator.frequency.setValueAtTime(
        frequency,
        this.audioContext.currentTime
      );

      // Simple envelope
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(
        0.2,
        this.audioContext.currentTime + 0.01
      );
      gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        this.audioContext.currentTime + duration
      );

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.error("Error playing note:", error);
    }
  }

  noteToFrequency(note) {
    const noteMap = {
      C1: 32.7,
      "C#1": 34.65,
      D1: 36.71,
      "D#1": 38.89,
      E1: 41.2,
      F1: 43.65,
      "F#1": 46.25,
      G1: 49.0,
      "G#1": 51.91,
      A1: 55.0,
      "A#1": 58.27,
      B1: 61.74,
      C2: 65.41,
      "C#2": 69.3,
      D2: 73.42,
      "D#2": 77.78,
      E2: 82.41,
      F2: 87.31,
      "F#2": 92.5,
      G2: 98.0,
      "G#2": 103.83,
      A2: 110.0,
      "A#2": 116.54,
      B2: 123.47,
      C3: 130.81,
      "C#3": 138.59,
      D3: 146.83,
      "D#3": 155.56,
      E3: 164.81,
      F3: 174.61,
      "F#3": 185.0,
      G3: 196.0,
      "G#3": 207.65,
      A3: 220.0,
      "A#3": 233.08,
      B3: 246.94,
      C4: 261.63,
      "C#4": 277.18,
      D4: 293.66,
      "D#4": 311.13,
      E4: 329.63,
      F4: 349.23,
      "F#4": 369.99,
      G4: 392.0,
      "G#4": 415.3,
      A4: 440.0,
      "A#4": 466.16,
      B4: 493.88,
      C5: 523.25,
      "C#5": 554.37,
      D5: 587.33,
      "D#5": 622.25,
      E5: 659.25,
      F5: 698.46,
      "F#5": 739.99,
      G5: 783.99,
      "G#5": 830.61,
      A5: 880.0,
      "A#5": 932.33,
      B5: 987.77,
      C6: 1046.5,
      "C#6": 1108.73,
      D6: 1174.66,
      "D#6": 1244.51,
      E6: 1318.51,
      F6: 1396.91,
      "F#6": 1479.98,
      G6: 1567.98,
      "G#6": 1661.22,
      A6: 1760.0,
      "A#6": 1864.66,
      B6: 1975.53,
    };

    return noteMap[note] || 440;
  }

  setVolume(volume) {
    // In a real implementation, we'd use a gain node for master volume
    console.log("Volume set to:", volume);
  }
}
