export const SPEED_MIN = 0.25;
export const SPEED_MAX = 3.0;
export const SPEED_STEP = 0.05;
export const SPEED_PRESETS = [0.8, 1, 1.2, 1.5, 2];

export const clampRate = (rate: number) => Math.min(Math.max(Math.round(rate * 100) / 100, SPEED_MIN), SPEED_MAX);
