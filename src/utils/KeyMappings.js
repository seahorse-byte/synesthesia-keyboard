// Map keys to musical notes and visual properties
export const KEY_MAPPINGS = {
  // Lowercase letters
  a: { note: "C4", colorHue: 0 },
  s: { note: "D4", colorHue: 30 },
  d: { note: "E4", colorHue: 60 },
  f: { note: "F4", colorHue: 90 },
  g: { note: "G4", colorHue: 120 },
  h: { note: "A4", colorHue: 150 },
  j: { note: "B4", colorHue: 180 },
  k: { note: "C5", colorHue: 210 },
  l: { note: "D5", colorHue: 240 },
  ";": { note: "E5", colorHue: 270 },
  "'": { note: "F5", colorHue: 300 },

  // Uppercase letters
  Q: { note: "C#4", colorHue: 15 },
  W: { note: "D#4", colorHue: 45 },
  E: { note: "F#4", colorHue: 75 },
  R: { note: "G#4", colorHue: 105 },
  T: { note: "A#4", colorHue: 135 },
  Y: { note: "C#5", colorHue: 165 },
  U: { note: "D#5", colorHue: 195 },
  I: { note: "F#5", colorHue: 225 },
  O: { note: "G#5", colorHue: 255 },
  P: { note: "A#5", colorHue: 285 },
  "[": { note: "C#6", colorHue: 315 },
  "]": { note: "D#6", colorHue: 345 },

  // Numbers
  1: { note: "C3", colorHue: 0, saturation: 100 },
  2: { note: "D3", colorHue: 30, saturation: 90 },
  3: { note: "E3", colorHue: 60, saturation: 80 },
  4: { note: "F3", colorHue: 90, saturation: 70 },
  5: { note: "G3", colorHue: 120, saturation: 60 },
  6: { note: "A3", colorHue: 150, saturation: 50 },
  7: { note: "B3", colorHue: 180, saturation: 40 },
  8: { note: "C4", colorHue: 210, saturation: 30 },
  9: { note: "D4", colorHue: 240, saturation: 20 },
  0: { note: "E4", colorHue: 270, saturation: 10 },

  // Special characters
  " ": { note: "LowB2", colorHue: 0, brightness: 30 }, // Space bar
  Enter: { note: "HighC6", colorHue: 180, brightness: 90 },
  Backspace: { note: "LowC2", colorHue: 0, brightness: 20 },

  // Symbols
  z: { note: "F2", colorHue: 75 },
  x: { note: "G2", colorHue: 105 },
  c: { note: "A2", colorHue: 135 },
  v: { note: "B2", colorHue: 165 },
  b: { note: "C3", colorHue: 195 },
  n: { note: "D3", colorHue: 225 },
  m: { note: "E3", colorHue: 255 },
  ",": { note: "F3", colorHue: 285 },
  ".": { note: "G3", colorHue: 315 },
  "/": { note: "A3", colorHue: 345 },
};

// Generate mappings for keys not explicitly defined
export function getDynamicMapping(key) {
  const charCode = key.charCodeAt(0);
  const hue = (charCode * 137.5) % 360; // Golden angle for good distribution
  const noteIndex = charCode % 24;
  const octaves = Math.floor(noteIndex / 12);
  const notes = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
  ];
  const note = notes[noteIndex % 12] + (3 + octaves);

  return {
    note: note,
    colorHue: hue,
  };
}
