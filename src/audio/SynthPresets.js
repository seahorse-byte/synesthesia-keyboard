export const SYNTH_PRESETS = {
  default: {
    oscillator: {
      type: "sine",
    },
    envelope: {
      attack: 0.001,
      decay: 0.2,
      sustain: 0.2,
      release: 0.4,
    },
  },

  pad: {
    oscillator: {
      type: "sawtooth",
    },
    envelope: {
      attack: 0.3,
      decay: 0.5,
      sustain: 0.7,
      release: 1.0,
    },
  },

  pluck: {
    oscillator: {
      type: "square",
    },
    envelope: {
      attack: 0.001,
      decay: 0.3,
      sustain: 0.0,
      release: 0.2,
    },
  },

  bell: {
    oscillator: {
      type: "triangle",
    },
    envelope: {
      attack: 0.001,
      decay: 1.0,
      sustain: 0.0,
      release: 1.5,
    },
  },

  bass: {
    oscillator: {
      type: "sine",
    },
    envelope: {
      attack: 0.01,
      decay: 0.3,
      sustain: 0.5,
      release: 0.5,
    },
  },
};
