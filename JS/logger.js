// Minimal levelled logger, so no module calls console directly.
const LEVELS = Object.freeze({ debug: 10, info: 20, error: 40 });
const DEFAULT_LEVEL = 'info';

/**
 * @param {string} scope Module name shown in every message.
 * @param {keyof typeof LEVELS} [minLevel]
 * @returns {{debug: (...args: unknown[]) => void, info: (...args: unknown[]) => void, error: (...args: unknown[]) => void}}
 * @example createLogger('cart').error('Storage failed', error);
 */
export function createLogger(scope, minLevel = DEFAULT_LEVEL) {
  const write = (level) => (...args) => {
    if (LEVELS[level] >= LEVELS[minLevel]) console[level](`[nitro:${scope}]`, ...args);
  };
  return { debug: write('debug'), info: write('info'), error: write('error') };
}
