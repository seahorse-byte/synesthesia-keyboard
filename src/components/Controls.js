import React from "react";

const Controls = ({
  volume,
  onVolumeChange,
  synthType,
  onSynthTypeChange,
  onClear,
}) => {
  const synthOptions = [
    { value: "default", label: "Default" },
    { value: "pad", label: "Pad" },
    { value: "pluck", label: "Pluck" },
    { value: "bell", label: "Bell" },
    { value: "bass", label: "Bass" },
  ];

  return (
    <div className="controls-panel">
      <h3>🎛️ Controls</h3>

      <div className="control-group">
        <label>Volume: {Math.round(((volume + 30) * 100) / 30)}%</label>
        <input
          type="range"
          min="-30"
          max="0"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="control-slider"
        />
      </div>

      <div className="control-group">
        <label>Synth Type:</label>
        <select
          value={synthType}
          onChange={(e) => onSynthTypeChange(e.target.value)}
          className="control-select"
        >
          {synthOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <button onClick={onClear} className="clear-button">
        Clear Visualizer
      </button>
    </div>
  );
};

export default Controls;
