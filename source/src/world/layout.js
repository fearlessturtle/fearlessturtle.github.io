// Works out where the islands float. More projects make a wider circle.
import * as THREE from 'three';

export function makeLayout(places) {
  const n = places.length, from = THREE.MathUtils.degToRad(212), to = THREE.MathUtils.degToRad(-32);
  const step = n > 1 ? (from - to) / (n - 1) : 1, R = Math.max(62, 44 / step);
  const slots = Array.from({ length: n }, (_, i) => (n > 1 ? from - step * i : Math.PI / 2));
  // CV and contact (the last two) take the ends; projects fill the middle first.
  const inner = slots.slice(1, -1).sort((a, b) => Math.abs(a - Math.PI / 2) - Math.abs(b - Math.PI / 2));
  const order = [...inner, slots[n - 1], slots[0]], heights = [5, -5, 13, -9, 3, 7];
  const plots = places.map((place, i) => {
    const a = order[i], out = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
    const centre = out.clone().multiplyScalar(R + [0, 9, -4][i % 3]).setY(heights[i % 6]);
    const yaw = Math.atan2(-out.x, -out.z); // the front looks at the middle
    const at = (x, y, z) => new THREE.Vector3(x, y, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw).add(centre);
    return { ...place, angle: a, out, yaw, centre, r: 14, depth: 24 + (i % 3) * 7, site: at(0, 0, -3), pad: at(0, 2, 8.2), at };
  });
  return { plots, R, hub: { centre: new THREE.Vector3(0, -3, 0), r: 16, depth: 34 }, start: new THREE.Vector3(0, 7, 56), far: R + 95 };
}

// A flight path from here to a place: up, around the big tree, and in from the front.
export function makeRoute(layout, pos, h, plot) {
  const f = new THREE.Vector3(Math.sin(h), 0, Math.cos(h)), front = plot.at(0, 9, 30), pts = [pos.clone()];
  const lift = pos.clone().addScaledVector(f, 7).add(new THREE.Vector3(0, 4, 0)); pts.push(lift);
  if (lift.distanceTo(front) > 34) {
    const mid = lift.clone().lerp(front, 0.5), d = Math.hypot(mid.x, mid.z);
    if (d < 30) { const s = d > 3 ? new THREE.Vector3(mid.x / d, 0, mid.z / d) : new THREE.Vector3(-plot.out.z, 0, plot.out.x); mid.x = s.x * 30; mid.z = s.z * 30; }
    mid.y = Math.max(lift.y, front.y) + 7; pts.push(mid);
  }
  pts.push(front, plot.pad.clone());
  return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
}
