/** Hue in degrees, saturation and brightness in [0, 1]. */
export function rgbToHsv(r: number, g: number, b: number) {
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  const sector = !delta ? 0 : max === r ? (g - b) / delta
    : max === g ? 2 + (b - r) / delta : 4 + (r - g) / delta;
  return { h: (sector * 60 + 360) % 360, s: max ? delta / max : 0, v: max / 255 };
}

export function hsvToRgb(h: number, s: number, v: number) {
  return [5, 3, 1].map(offset => {
    const k = (offset + h / 60) % 6;
    return Math.round(255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))));
  });
}
