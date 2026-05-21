const RAMPS = {
  classic: " .:-=+*#%@",
  dense:
    " .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",
  blocks: " ░▒▓█",
  binary: " #",
} as const;

export type RampName = keyof typeof RAMPS;

export function rampForName(name: RampName): string {
  return RAMPS[name];
}

export interface RenderOptions {
  columns: number;
  ramp: string;
  invert: boolean;
}

export function frameToAscii(
  source: HTMLVideoElement,
  ctx: CanvasRenderingContext2D,
  options: RenderOptions,
): string {
  const { columns, ramp, invert } = options;
  if (source.videoWidth === 0 || source.videoHeight === 0) return "";

  const aspect = source.videoHeight / source.videoWidth;
  const rows = Math.max(1, Math.floor(columns * aspect * 0.5));

  ctx.canvas.width = columns;
  ctx.canvas.height = rows;
  ctx.drawImage(source, 0, 0, columns, rows);

  const { data } = ctx.getImageData(0, 0, columns, rows);
  const lines: string[] = [];

  for (let y = 0; y < rows; y++) {
    let line = "";
    for (let x = 0; x < columns; x++) {
      const i = (y * columns + x) * 4;
      const lum =
        (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
      const value = invert ? 1 - lum : lum;
      const idx = Math.min(ramp.length - 1, Math.floor(value * ramp.length));
      line += ramp[idx];
    }
    lines.push(line);
  }

  return lines.join("\n");
}
