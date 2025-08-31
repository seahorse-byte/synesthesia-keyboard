import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const KeyboardDisplay = ({ activeKeys }) => {
  const activeKeySet = new Set(activeKeys.map((k) => k.key.toLowerCase()));

  const rows = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["z", "x", "c", "v", "b", "n", "m"],
  ];

  return (
    <div className="keyboard-display">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key) => (
            <div
              key={key}
              className={`key ${activeKeySet.has(key) ? "active" : ""}`}
            >
              {key.toUpperCase()}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

function App() {
  const [audioReady, setAudioReady] = useState(false);
  const [activeKeys, setActiveKeys] = useState([]);
  const audioContextRef = useRef(null);

  // Initialize audio on button click
  const initAudio = async () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioContextRef.current = new AudioContext();

      // Resume if needed
      if (audioContextRef.current.state === "suspended") {
        await audioContextRef.current.resume();
      }

      setAudioReady(true);
      console.log("Audio ready!");
    } catch (error) {
      console.error("Audio init failed:", error);
    }
  };

  // Play a note
  const playNote = (frequency) => {
    if (!audioContextRef.current || !audioReady) return;

    try {
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(
        frequency,
        audioContextRef.current.currentTime
      );

      // Simple envelope
      gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);
      gainNode.gain.linearRampToValueAtTime(
        0.1,
        audioContextRef.current.currentTime + 0.01
      );
      gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioContextRef.current.currentTime + 0.5
      );

      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);

      oscillator.start();
      oscillator.stop(audioContextRef.current.currentTime + 0.5);
    } catch (error) {
      console.error("Error playing note:", error);
    }
  };

  // Handle key presses
  const handleKeyDown = (event) => {
    const key = event.key;

    // Only handle single character keys
    if (key.length === 1) {
      event.preventDefault();

      // Map key to frequency (simple mapping)
      const charCode = key.toLowerCase().charCodeAt(0);
      const baseFreq = 200;
      const frequency = baseFreq + (charCode % 20) * 50;

      // Map key to color
      const hue = (charCode * 13) % 360;

      if (audioReady) {
        playNote(frequency);
      }

      // Add to visualizer
      const keyData = {
        key: key,
        frequency: Math.round(frequency),
        hue: hue,
        id: Date.now() + Math.random(),
      };

      setActiveKeys((prev) => [...prev, keyData]);

      // Remove after animation
      setTimeout(() => {
        setActiveKeys((prev) => prev.filter((k) => k.id !== keyData.id));
      }, 1000);
    }
  };

  // Setup keyboard listener
  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [audioReady]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎹 Synesthesia Keyboard 🌈</h1>
        {!audioReady ? (
          <div>
            <p>Click below to enable audio, then start typing!</p>
            <button onClick={initAudio} className="audio-button">
              Enable Audio
            </button>
          </div>
        ) : (
          <p className="ready-message">
            ✅ Audio ready! Start typing anywhere...
          </p>
        )}
      </header>

      <main className="main-content">
        {/* Visualizer */}
        <div className="visualizer">
          {activeKeys.map((keyData) => (
            <div
              key={keyData.id}
              className="key-bubble"
              style={{
                backgroundColor: `hsl(${keyData.hue}, 70%, 60%)`,
                boxShadow: `0 0 20px hsl(${keyData.hue}, 100%, 50%)`,
                left: `${(keyData.id % 1000) / 10}%`,
                animation: "float 1s ease-out",
              }}
            >
              <div className="key-label">{keyData.key}</div>
              <div className="freq-label">{keyData.frequency}Hz</div>
            </div>
          ))}
        </div>

        <KeyboardDisplay activeKeys={activeKeys} />
      </main>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(100px) scale(0);
            opacity: 0;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 1;
          }
          100% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
