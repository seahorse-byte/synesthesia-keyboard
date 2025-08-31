export class ColorGenerator {
  static generateColor(hue, saturation = 70, brightness = 60, alpha = 1) {
    return `hsla(${hue}, ${saturation}%, ${brightness}%, ${alpha})`;
  }

  static generateGradient(hue1, hue2, saturation = 70, brightness = 60) {
    return `linear-gradient(45deg, 
      hsl(${hue1}, ${saturation}%, ${brightness}%), 
      hsl(${hue2}, ${saturation}%, ${brightness}%))`;
  }

  static generateComplementaryColor(hue) {
    return (hue + 180) % 360;
  }

  static generateTriadicColors(hue) {
    return [hue, (hue + 120) % 360, (hue + 240) % 360];
  }

  // Generate a pulsing color effect
  static generatePulsingColor(hue, time, amplitude = 20) {
    const pulse = Math.sin(time * 0.01) * amplitude;
    const brightness = 50 + pulse;
    return `hsl(${hue}, 80%, ${brightness}%)`;
  }
}
