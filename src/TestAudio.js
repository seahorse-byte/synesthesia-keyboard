import React, { useState, useRef } from "react";

export const TestAudio = () => {
  const [isReady, setIsReady] = useState(false);
  const audioContextRef = useRef(null);

  const initAudio = async () => {
    try {
      console.log("Creating AudioContext...");
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      audioContextRef.current = audioContext;
      console.log("AudioContext created:", audioContext);
      setIsReady(true);

      // Play a test tone
      playTestTone();
    } catch (error) {
      console.error("Audio init error:", error);
    }
  };

  const playTestTone = () => {
    if (
      !audioContextRef.current ||
      audioContextRef.current.state !== "running"
    ) {
      console.log("Audio context not ready");
      return;
    }

    try {
      console.log("Playing test tone...");
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(
        440,
        audioContextRef.current.currentTime
      );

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

      console.log("Test tone played");
    } catch (error) {
      console.error("Error playing test tone:", error);
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Audio Test</h2>
      <button
        onClick={initAudio}
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {isReady ? "Audio Ready - Click to Test Sound" : "Initialize Audio"}
      </button>
      {isReady && (
        <div style={{ marginTop: "20px" }}>
          <p>✅ Audio system is ready!</p>
          <button
            onClick={playTestTone}
            style={{
              padding: "10px 20px",
              backgroundColor: "#2196F3",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Play Test Tone
          </button>
        </div>
      )}
    </div>
  );
};
