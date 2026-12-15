import {EXPR, LOOKS, SHAPES, type Expr, type Who} from '../../engine/chars/charparts';

// Give the taller version a separate cache key so that a seek across the
// match cut never changes the first child's textures or standing height.
export const olderKid = 'kidOlder26' as Who;
LOOKS[olderKid] = {...LOOKS.kid, scale: 0.837};
SHAPES[olderKid] = {...SHAPES.kid};

// Compose existing kit face parts. The jaw and shoulders move continuously
// through these lid changes (see performance.tsx).
function face(key: string, e: typeof EXPR.neutral.e, b: typeof EXPR.neutral.b, m: typeof EXPR.neutral.m) {
  const id = ('yawns26_' + key) as Expr;
  EXPR[id] = {e, b, m};
  return id;
}
export const smile = face('smile', 'dot', 'up', 'smile');
export const pressed = face('pressed', 'lid', 'worried', 'line');
export const listening = face('listen', 'dot', 'smirk', 'line');
export const bright = face('bright', 'wide', 'high', 'line');
export const curious = face('curious', 'dot', 'high', 'line');
export const heavy = face('heavy', 'tired', 'flat', 'line');
export const inhale = face('inhale', 'tired', 'worried', 'pant');
export const yawning = face('yawning', 'closed', 'worried', 'pant');
