import React, { useEffect, useRef } from "react";
import { ColorGenerator } from "../utils/ColorGenerator";

const Visualizer = ({ activeKeys, intensity }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animate = () => {
      time += 1;
      const width = canvas.width;
      const height = canvas.height;

      // Clear with fade effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, width, height);

      // Draw background particles
      for (let i = 0; i < 50; i++) {
        const x = (Math.sin(time * 0.01 + i) * 0.5 + 0.5) * width;
        const y = (Math.cos(time * 0.015 + i * 0.7) * 0.5 + 0.5) * height;
        const size = Math.sin(time * 0.02 + i) * 2 + 3;

        ctx.fillStyle = `hsla(${(time + i * 30) % 360}, 70%, 60%, 0.3)`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw active key visualizations
      activeKeys.forEach((keyData, index) => {
        const { hue, note } = keyData;
        const x = (index / activeKeys.length) * width;
        const y = height / 2 + Math.sin(time * 0.05 + index) * 100;
        const size = 20 + intensity * 30;

        // Main circle
        const mainColor = ColorGenerator.generatePulsingColor(
          hue,
          time + index * 50
        );
        ctx.fillStyle = mainColor;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();

        // Glow effect
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 2);
        gradient.addColorStop(
          0,
          ColorGenerator.generateColor(hue, 80, 70, 0.8)
        );
        gradient.addColorStop(1, ColorGenerator.generateColor(hue, 80, 70, 0));
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Note label
        ctx.fillStyle = "white";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText(note, x, y + 5);
      });

      // Draw connecting lines between active keys
      if (activeKeys.length > 1) {
        ctx.strokeStyle = `hsla(${time % 360}, 80%, 60%, 0.3)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        activeKeys.forEach((keyData, index) => {
          const x = (index / activeKeys.length) * width;
          const y = height / 2 + Math.sin(time * 0.05 + index) * 100;
          if (index === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [activeKeys, intensity]);

  return (
    <div className="visualizer-container">
      <canvas
        ref={canvasRef}
        className="audio-visualizer"
        style={{ width: "100%", height: "300px" }}
      />
    </div>
  );
};

export default Visualizer;
