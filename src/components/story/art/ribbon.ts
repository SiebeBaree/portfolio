/** A point in photo heights from the middle of the photo: right, up and towards the viewer. */
type Point = readonly [x: number, y: number, z: number];

/** The way a ribbon takes, and the stretches of it that pass in front of him. */
type Route = {
  points: readonly Point[];
  /** Indexes of the first and the last point of each stretch. */
  fronts: readonly (readonly [from: number, to: number])[];
};

export type Ribbon = readonly {
  strokeWidth: number;
  opacity: number;
  /** The whole line, drawn behind the photo. */
  loop: string;
  /** Only what passes in front of him, drawn over the photo. */
  front: string;
}[];

/** Photo heights the viewer stands from the photo, and how far left of it. */
const EYE = { x: -0.6, z: 1.9 };

/** Height of a photo in the units of the paths. */
export const PHOTO_HEIGHT = 1000;

/** The seven lines of the hero, wound around a cut-out photo. */
function wind({ points, fronts }: Route): Ribbon {
  return Array.from({ length: 7 }, (_, line) => {
    const flat = points.map(([x, y, z]) => project([x, y - line * 0.013, z]));
    return {
      strokeWidth: line === 0 ? 9 : 2.75,
      opacity: 1 - line * 0.11,
      loop: curve(flat, 0, flat.length - 1),
      front: fronts.map(([from, to]) => curve(flat, from, to)).join(""),
    };
  });
}

/** Where the viewer sees a point, measured from the middle top of the photo. */
function project([x, y, z]: Point) {
  const scale = EYE.z / (EYE.z - z);
  return {
    x: (EYE.x + (x - EYE.x) * scale) * PHOTO_HEIGHT,
    y: (0.5 - y * scale) * PHOTO_HEIGHT,
  };
}

function pair(x: number, y: number): string {
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}

/** A smooth path through the points between two indexes (Catmull-Rom). */
function curve(
  points: readonly ReturnType<typeof project>[],
  from: number,
  to: number,
): string {
  const at = (index: number) =>
    points[Math.min(points.length - 1, Math.max(0, index))] ?? { x: 0, y: 0 };

  let path = `M${pair(at(from).x, at(from).y)}`;
  for (let i = from; i < to; i++) {
    const [before, start, end, after] = [
      at(i - 1),
      at(i),
      at(i + 1),
      at(i + 2),
    ];
    path += `C${pair(start.x + (end.x - before.x) / 6, start.y + (end.y - before.y) / 6)} ${pair(end.x - (after.x - start.x) / 6, end.y - (after.y - start.y) / 6)} ${pair(end.x, end.y)}`;
  }
  return path;
}

/** Comes in behind his helmet, takes the hairpin and leaves across his chest. */
export const KARTING_RIBBON = wind({
  points: [
    [0.95, 0.13, -0.02],
    [0.62, 0.16, -0.02],
    [0.36, 0.06, -0.02],
    [0, 0.02, -0.02],
    [-0.34, -0.04, 0.02],
    [-0.5, -0.12, 0.2],
    [-0.4, -0.23, 0.44],
    [-0.12, -0.26, 0.54],
    [0.16, -0.19, 0.52],
    [0.36, -0.24, 0.44],
    [0.62, -0.17, 0.3],
    [0.95, -0.22, 0.2],
  ],
  fronts: [[5, 11]],
});

/** Goes around him twice, once across his chest and once at his waist. */
export const GYM_RIBBON = wind({
  points: [
    [0.95, 0.2, -0.02],
    [0.6, 0.17, -0.02],
    [0.2, 0.12, -0.02],
    [-0.3, 0.09, 0.02],
    [-0.52, 0.03, 0.2],
    [-0.36, -0.03, 0.44],
    [0, -0.05, 0.54],
    [0.38, -0.05, 0.44],
    [0.58, -0.09, 0.2],
    [0.36, -0.15, 0.02],
    [0, -0.17, -0.02],
    [-0.32, -0.18, 0.02],
    [-0.52, -0.23, 0.2],
    [-0.36, -0.29, 0.44],
    [0, -0.3, 0.54],
    [0.4, -0.27, 0.44],
    [0.95, -0.24, 0.2],
  ],
  fronts: [
    [4, 8],
    [12, 16],
  ],
});
