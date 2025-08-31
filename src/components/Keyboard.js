import React, { useState, useEffect } from "react";
import { KEY_MAPPINGS, getDynamicMapping } from "../utils/KeyMappings";
import { ColorGenerator } from "../utils/ColorGenerator";

const Keyboard = ({ onKeyPress, onKeyRelease }) => {
  const [pressedKeys, setPressedKeys] = useState(new Set());
  const [keyColors, setKeyColors] = useState({});

  // Standard QWERTY keyboard layout
  const keyboardLayout = [
    [
      "`",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      "Backspace",
    ],
    ["Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
    ["Caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "Enter"],
    ["Shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "Shift"],
    ["Ctrl", "Win", "Alt", " ", "Alt", "Win", "Menu", "Ctrl"],
  ];

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;
      if (
        key.length === 1 ||
        key === "Backspace" ||
        key === "Enter" ||
        key === " "
      ) {
        event.preventDefault();
        if (!pressedKeys.has(key)) {
          setPressedKeys((prev) => new Set([...prev, key]));
          onKeyPress(key);
        }
      }
    };

    const handleKeyUp = (event) => {
      const key = event.key;
      if (
        key.length === 1 ||
        key === "Backspace" ||
        key === "Enter" ||
        key === " "
      ) {
        event.preventDefault();
        setPressedKeys((prev) => {
          const newSet = new Set(prev);
          newSet.delete(key);
          return newSet;
        });
        onKeyRelease(key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [pressedKeys, onKeyPress, onKeyRelease]);

  const getKeyStyle = (key) => {
    const isPressed = pressedKeys.has(key);
    const mapping = KEY_MAPPINGS[key] || getDynamicMapping(key);
    const hue = mapping.colorHue;

    let backgroundColor, color;
    if (isPressed) {
      backgroundColor = ColorGenerator.generateColor(hue, 90, 30);
      color = "white";
    } else {
      backgroundColor = ColorGenerator.generateColor(hue, 70, 80);
      color = "black";
    }

    return {
      backgroundColor,
      color,
      border: `2px solid ${ColorGenerator.generateColor(hue, 80, 50)}`,
      transform: isPressed ? "scale(0.95)" : "scale(1)",
      transition: "all 0.1s ease",
      boxShadow: isPressed
        ? `0 0 20px ${ColorGenerator.generateColor(hue, 100, 60, 0.8)}`
        : "0 2px 5px rgba(0,0,0,0.2)",
    };
  };

  const getKeyDisplay = (key) => {
    switch (key) {
      case " ":
        return "Space";
      case "Backspace":
        return "⌫";
      case "Enter":
        return "⏎";
      case "Tab":
        return "⇥";
      case "Caps":
        return "Caps";
      case "Shift":
        return "⇧";
      case "Ctrl":
        return "Ctrl";
      case "Alt":
        return "Alt";
      case "Win":
        return "⊞";
      default:
        return key;
    }
  };

  const getKeyWidth = (key) => {
    switch (key) {
      case "Backspace":
        return "80px";
      case "Tab":
        return "60px";
      case "Caps":
        return "80px";
      case "Enter":
        return "80px";
      case "Shift":
        return "100px";
      case " ":
        return "300px";
      default:
        return "40px";
    }
  };

  return (
    <div className="keyboard-container">
      <div className="keyboard-instructions">
        <h3>🎹 Start Typing! Each key creates unique sounds and colors</h3>
        <p>
          Try typing your name or a sentence to create a musical experience!
        </p>
      </div>

      <div className="keyboard">
        {keyboardLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="keyboard-row">
            {row.map((key) => (
              <button
                key={key}
                className="keyboard-key"
                style={{ ...getKeyStyle(key), width: getKeyWidth(key) }}
                onMouseDown={() => {
                  if (!pressedKeys.has(key)) {
                    setPressedKeys((prev) => new Set([...prev, key]));
                    onKeyPress(key);
                  }
                }}
                onMouseUp={() => {
                  setPressedKeys((prev) => {
                    const newSet = new Set(prev);
                    newSet.delete(key);
                    return newSet;
                  });
                  onKeyRelease(key);
                }}
                onMouseLeave={() => {
                  if (pressedKeys.has(key)) {
                    setPressedKeys((prev) => {
                      const newSet = new Set(prev);
                      newSet.delete(key);
                      return newSet;
                    });
                    onKeyRelease(key);
                  }
                }}
              >
                {getKeyDisplay(key)}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Keyboard;
