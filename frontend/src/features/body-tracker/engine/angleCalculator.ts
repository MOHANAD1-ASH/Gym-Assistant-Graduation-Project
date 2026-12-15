export interface Point2D {
  x: number;
  y: number;
}

/**
 * Calculates joint angle (degrees) at vertex b formed by segments ba and bc.
 */
export function calculateJointAngle(a: Point2D, b: Point2D, c: Point2D): number {
  const radians =
    Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let degrees = Math.abs((radians * 180) / Math.PI);
  if (degrees > 180) {
    degrees = 360 - degrees;
  }
  return degrees;
}
