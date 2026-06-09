/**
 * Pure utility helpers used across the app.
 */

/**
 * Clamps a number between min and max (inclusive).
 * Used to ensure the counter never goes below 0.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Increments a counter value by 1.
 */
export function increment(current: number): number {
  return current + 1;
}

/**
 * Decrements a counter value by 1, floored at 0.
 */
export function decrement(current: number): number {
  return clamp(current - 1, 0, Infinity);
}

/**
 * Resets a counter to 0.
 */
export function reset(): number {
  return 0;
}
