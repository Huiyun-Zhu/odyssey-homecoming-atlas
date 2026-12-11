/** OSM water and maritime-boundary colours, before the atlas CSS filter. */
const WATER = [170, 211, 223] as const;

/** Clear connected blue, grey-purple and grey-green offshore ink without touching warm land pixels. */
export function cleanOceanPixels(pixels: Uint8ClampedArray, width: number, height: number) {
  const count = width * height;
  const visited = new Uint8Array(count);
  const queue = new Int32Array(count);
  let head = 0;
  let tail = 0;
  const isWaterInk = (index: number) => {
    const offset = index * 4;
    const r = pixels[offset] ?? 0;
    const g = pixels[offset + 1] ?? 0;
    const b = pixels[offset + 2] ?? 0;
    return (
      r >= 70 &&
      r <= 235 &&
      g >= 70 &&
      g <= 250 &&
      b >= 100 &&
      b - r >= 8 &&
      g - r >= -35 &&
      b >= g - 50
    );
  };
  // Only connected pixels reachable from actual water are eligible for cleaning.
  for (let index = 0; index < count; index++) {
    const offset = index * 4;
    if (pixels[offset] === WATER[0] && pixels[offset + 1] === WATER[1] && pixels[offset + 2] === WATER[2]) {
      visited[index] = 1;
      queue[tail++] = index;
    }
  }
  const visit = (index: number) => {
    if (!visited[index] && isWaterInk(index)) {
      visited[index] = 1;
      queue[tail++] = index;
    }
  };
  while (head < tail) {
    const index = queue[head++] ?? 0;
    const offset = index * 4;
    pixels[offset] = WATER[0];
    pixels[offset + 1] = WATER[1];
    pixels[offset + 2] = WATER[2];
    if (index % width > 0) visit(index - 1);
    if (index % width < width - 1) visit(index + 1);
    if (index >= width) visit(index - width);
    if (index + width < count) visit(index + width);
  }
}