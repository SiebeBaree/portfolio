/**
 * The racing line as a bundle of seven paths on a 1200 by 700 canvas. The
 * thick one leads and the others run under it, each a little fainter.
 */
export const RACING_LINES = Array.from({ length: 7 }, (_, i) => ({
  d: `M-50 ${477 + i * 8} C160 ${454 + i * 9} 414 ${493 + i * 10} 480 ${360 + i * 10} S500 ${210 + i * 7} 589 ${211 + i * 7} S751 ${251 + i * 9} 865 ${177 + i * 7} S1032 ${111 + i * 6} 1240 ${148 + i * 8}`,
  strokeWidth: i === 0 ? 4 : 1.75,
  opacity: 1 - i * 0.11,
}));
