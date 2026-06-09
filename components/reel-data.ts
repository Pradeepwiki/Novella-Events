// Reverse-engineered from the live page (Playwright capture of the rendered DOM).
// Reference space is 1440 x 900 (the captured viewport); coordinates are scaled
// to the actual stage at runtime.

// The 32 photographs the original reel ships (free-license Unsplash stock, the
// same URLs the live site hotlinks).
export const PHOTOS: string[] = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1444080748397-f442aa95c3e5?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1472213984618-c79aaec7fef0?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1490604001847-b712b0c2f967?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1431794062232-2a99a5431c6c?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1485470733090-0aae1788d5af?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=420&h=560&fit=crop&q=70&auto=format',
  'https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=420&h=560&fit=crop&q=70&auto=format',
];

export const REF_W = 1440;
export const REF_H = 900;

// The parade path the tiny thumbnails travel along (sampled from the live DOM,
// sorted left→right). They sweep up from the bottom-left, arc to a peak near the
// centre-left, then trail off across the right. Reference space 1440x900.
export const PATH_POINTS: [number, number][] = [
  [-858, 1439],
  [-806, 1254],
  [-754, 1099],
  [-702, 953],
  [-650, 834],
  [-598, 714],
  [-546, 614],
  [-494, 529],
  [-442, 454],
  [-390, 382],
  [-338, 337],
  [-286, 284],
  [-234, 260],
  [-182, 232],
  [-130, 211],
  [-78, 203],
  [-26, 200],
  [26, 192],
  [78, 201],
  [130, 220],
  [182, 234],
  [234, 255],
  [286, 270],
  [338, 302],
  [390, 316],
  [453, 333],
  [560, 372],
  [720, 405],
  [900, 414],
  [1010, 412],
  [1117, 411],
  [1170, 411],
  [1222, 415],
  [1274, 423],
  [1326, 422],
  [1378, 426],
  [1430, 421],
  [1482, 423],
  [1560, 430],
];

// The central cluster of larger "broken-formation" compositions. Each is the
// top-left x/y and w/h of the card in reference space; we convert to centre +
// scale at runtime. Sizes vary to create depth.
export const CLUSTER: { x: number; y: number; w: number; h: number; photo: number }[] = [
  { x: 438, y: 141, w: 184, h: 236, photo: 0 },
  { x: 427, y: 241, w: 193, h: 248, photo: 1 },
  { x: 529, y: 179, w: 131, h: 165, photo: 2 },
  { x: 1049, y: 196, w: 212, h: 262, photo: 3 },
  { x: 916, y: 267, w: 116, h: 147, photo: 4 },
  { x: 824, y: 350, w: 146, h: 184, photo: 5 },
  { x: 596, y: 408, w: 137, h: 179, photo: 6 },
  { x: 801, y: 456, w: 126, h: 163, photo: 7 },
  { x: 708, y: 516, w: 165, h: 212, photo: 8 },
  { x: 926, y: 513, w: 151, h: 199, photo: 9 },
  { x: 392, y: 403, w: 82, h: 106, photo: 10 },
  { x: 1086, y: 385, w: 72, h: 94, photo: 11 },
];

// Catmull-Rom spline sampling over PATH_POINTS, returns position at t in [0,1].
export function pathAt(t: number): { x: number; y: number } {
  const pts = PATH_POINTS;
  const n = pts.length - 1;
  const ft = Math.max(0, Math.min(0.99999, t)) * n;
  const i = Math.floor(ft);
  const f = ft - i;
  const p0 = pts[Math.max(0, i - 1)];
  const p1 = pts[i];
  const p2 = pts[Math.min(n, i + 1)];
  const p3 = pts[Math.min(n, i + 2)];
  const cr = (a: number, b: number, c: number, d: number, u: number) => {
    const u2 = u * u;
    const u3 = u2 * u;
    return (
      0.5 *
      (2 * b +
        (-a + c) * u +
        (2 * a - 5 * b + 4 * c - d) * u2 +
        (-a + 3 * b - 3 * c + d) * u3)
    );
  };
  return {
    x: cr(p0[0], p1[0], p2[0], p3[0], f),
    y: cr(p0[1], p1[1], p2[1], p3[1], f),
  };
}
