export const ANGEL_TARGET_PATH = '/prodotto/medaglietta-angelo-custode-battesimo';

export interface AngelFlightPass {
  /** Normalized vertical start within viewport height [0.16, 0.70] */
  startYRatio: number;
  /** Normalized vertical end within viewport height [0.16, 0.70] */
  endYRatio: number;
  /** Gentle vertical sine wave amplitude in px */
  waveAmplitudePx: number;
  /** Number of gentle vertical undulations across the viewport */
  waveCycles: number;
  /** Total time to cross from off-screen left to off-screen right (ms) */
  durationMs: number;
  /** Quiet pause off-screen before the next pass enters from the left (ms) */
  pauseBeforeNextMs: number;
}

export interface AngelFramePosition {
  x: number;
  y: number;
  tiltDeg: number;
  opacity: number;
}

const MIN_Y_RATIO = 0.16;
const MAX_Y_RATIO = 0.70;
const TOP_SAFE_MARGIN_PX = 82;
const BOTTOM_SAFE_MARGIN_PX = 108;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function createRandomFlightPass(randomFn: () => number = Math.random): AngelFlightPass {
  const startYRatio = MIN_Y_RATIO + randomFn() * (MAX_Y_RATIO - MIN_Y_RATIO);
  const drift = (randomFn() - 0.5) * 0.28;
  const endYRatio = clamp(startYRatio + drift, MIN_Y_RATIO, MAX_Y_RATIO);
  const waveAmplitudePx = 10 + randomFn() * 14;
  const waveCycles = 1.25 + randomFn() * 1.1;
  const durationMs = 15500 + randomFn() * 7500;
  const pauseBeforeNextMs = 2600 + randomFn() * 4400;

  return {
    startYRatio,
    endYRatio,
    waveAmplitudePx,
    waveCycles,
    durationMs,
    pauseBeforeNextMs,
  };
}

export function evaluateFlightPosition(
  pass: AngelFlightPass,
  progress: number,
  viewportWidth: number,
  viewportHeight: number,
  angelWidth = 64
): AngelFramePosition {
  const t = clamp(progress, 0, 1);
  const startX = -angelWidth - 16;
  const endX = viewportWidth + 18;
  const x = startX + (endX - startX) * t;

  const baseY =
    (pass.startYRatio + (pass.endYRatio - pass.startYRatio) * t) * viewportHeight;
  const wavePhase = t * Math.PI * 2 * pass.waveCycles;
  const rawY = baseY + Math.sin(wavePhase) * pass.waveAmplitudePx;

  const maxVisibleY = Math.max(TOP_SAFE_MARGIN_PX + 24, viewportHeight - BOTTOM_SAFE_MARGIN_PX);
  const y = clamp(rawY, TOP_SAFE_MARGIN_PX, maxVisibleY);

  // Subtle upward/downward banking tilt matching vertical glide direction
  const slopeY =
    (pass.endYRatio - pass.startYRatio) * viewportHeight +
    Math.cos(wavePhase) * pass.waveAmplitudePx * pass.waveCycles * 1.8;
  const tiltDeg = clamp(slopeY / 42, -5.5, 5.5);

  // Soft fade-in when entering left edge, soft fade-out when exiting right edge
  let opacity = 0.88;
  if (t < 0.08) {
    opacity = (t / 0.08) * 0.88;
  } else if (t > 0.92) {
    opacity = ((1 - t) / 0.08) * 0.88;
  }

  return { x, y, tiltDeg, opacity };
}
