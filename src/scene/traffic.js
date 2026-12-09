/**
 * Harbour traffic: a handful of named boats that sail slow loops through open water.
 *
 * Each ship follows its own circle, planned once (seeded) so that it never comes near an
 * island, and rides the same waves as everything else. Ships are solid: main.js checks the
 * player's boat (and the floating cargo) against `circles`, three discs along each hull,
 * and calls back when a bump is hard enough to be worth a joke.
 *
 * Hulls and superstructures are Blender models (blender/*.py); the rival yacht reuses the
 * player's boat with a fresh coat of paint and its own sails.
 */
import { M, MAT, buildModel, mesh } from './primitives.js';
import { waveH } from '../utils.js';
import BOAT from './models/boat.js';
import TUG from './models/tug.js';
import FERRY from './models/ferry.js';
import TRAWLER from './models/trawler.js';

const TAU = Math.PI * 2;

/* How each hull looks and handles. half: half-length; beam: half-width for collisions. */
const KINDS = {
  yacht:   { model: BOAT, half: 2.4, beam: 1.25, speed: 7.5, sails: true,
             mats: { navy: M(0x2f7d4f), yellow: M(0xf3ede1), red: M(0xb5451b) } },
  tug:     { model: TUG, half: 3.45, beam: 1.5, speed: 5.5 },
  ferry:   { model: FERRY, half: 6.2, beam: 2.4, speed: 4.2 },
  trawler: { model: TRAWLER, half: 2.95, beam: 1.3, speed: 4.8 }
};

function buildShip(kind, shadows) {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  buildModel(kind.model, g, Object.assign({}, MAT, kind.mats || {}), shadows);
  if (kind.sails) {
    mesh(new THREE.CylinderGeometry(0.06, 0.09, 4.6, 6), MAT.woodDark, g, 0, 3.1, 0.45);
    const sail = new THREE.BufferGeometry();
    sail.setAttribute('position', new THREE.Float32BufferAttribute([0, 2.08, 0.39, 0, 5.2, 0.39, 0, 2.13, -1.45, 0, 5.0, 0.52, 0, 1.8, 0.66, 0, 1.25, 2.35], 3));
    sail.computeVertexNormals();
    mesh(sail, M(0xfbe7c6, { side: THREE.DoubleSide }), g);
  }
  return g;
}

/**
 * Pick a loop for each ship: a circle whose whole track stays clear of every island
 * (plus the hull length and a margin) and of the world's edge, and that keeps its
 * distance from the loops already chosen.
 */
function planLoops(rng, defs, obstacles, worldR) {
  const loops = [];
  for (const def of defs) {
    const kind = KINDS[def.kind];
    let best = null;
    for (let tries = 0; tries < 400 && !best; tries++) {
      const R = 30 + rng() * 32;
      const d = rng() * (worldR - R - 22), a = rng() * TAU;
      const cx = Math.cos(a) * d, cz = Math.sin(a) * d;
      if (Math.hypot(cx, cz) + R > worldR - 18) continue;
      const clear = obstacles.every(o => Math.abs(Math.hypot(o.x - cx, o.z - cz) - R) > o.r + kind.half + 9);
      const apart = loops.every(l => Math.hypot(l.cx - cx, l.cz - cz) > Math.max(l.R, R) * 0.9 + 12);
      if (clear && apart) best = { cx, cz, R };
    }
    if (best) loops.push(Object.assign(best, { def, kind }));
  }
  return loops;
}

/**
 * @param {object} o
 * @param {THREE.Scene} o.scene
 * @param {Function} o.rng          seeded RNG (separate from the world's, so the layout never shifts)
 * @param {Array<{id, name, kind}>} o.defs   from CONTENT.fun.ships
 * @param {Array<{x, z, r}>} o.obstacles      island colliders
 * @param {number} o.worldR
 * @param {Function} [o.onWake]     (x, z, vx, vz) for the foam trail
 * @param {boolean}  [o.shadows]    whether hulls cast shadows (off on the low tier)
 */
export function createTraffic({ scene, rng, defs, obstacles, worldR, onWake, shadows = true }) {
  const ships = planLoops(rng, defs, obstacles, worldR).map((l) => {
    const g = buildShip(l.kind, shadows);
    scene.add(g);
    return {
      ...l, g, name: l.def.name, id: l.def.id,
      a: rng() * TAU, dir: rng() < 0.5 ? -1 : 1,
      speed: l.kind.speed, k: 1,          /* k: throttle, eased back after a bump */
      x: 0, z: 0, vx: 0, vz: 0, h: 0, y: 0, pitch: 0, roll: 0, wakeT: 0, bumpT: -99
    };
  });
  const circles = [];
  for (const s of ships) for (const f of [-0.62, 0, 0.62]) circles.push({ ship: s, f, x: 0, z: 0, r: s.kind.beam + 0.15, vx: 0, vz: 0 });

  function place(s, time, dt) {
    const w = (s.speed * s.k) / s.R * s.dir;
    s.a += w * dt;
    const x = s.cx + Math.cos(s.a) * s.R, z = s.cz + Math.sin(s.a) * s.R;
    s.vx = dt > 0 ? (x - s.x) / dt : 0; s.vz = dt > 0 ? (z - s.z) / dt : 0;
    s.x = x; s.z = z;
    s.h = Math.atan2(-Math.sin(s.a) * s.dir, Math.cos(s.a) * s.dir);
    const fx = Math.sin(s.h), fz = Math.cos(s.h), L = s.kind.half * 0.8, B = s.kind.beam;
    const hc = waveH(x, z, time), hf = waveH(x + fx * L, z + fz * L, time), hb = waveH(x - fx * L, z - fz * L, time);
    const hl = waveH(x + fz * B, z - fx * B, time), hr = waveH(x - fz * B, z + fx * B, time);
    const k = Math.min(1, dt * 3);
    s.pitch += (Math.atan2(hb - hf, 2 * L) - s.pitch) * k;
    s.roll += (Math.atan2(hl - hr, 2 * B) * 0.8 - s.roll) * k;
    s.y += ((hc + hf + hb) / 3 - s.y) * Math.min(1, dt * 6);
    s.g.position.set(x, s.y, z);
    s.g.rotation.set(s.pitch, s.h, s.roll);
  }
  for (const s of ships) { s.x = s.cx + Math.cos(s.a) * s.R; s.z = s.cz + Math.sin(s.a) * s.R; place(s, 0, 0); }

  return {
    ships,
    circles,
    update(time, dt) {
      for (const s of ships) {
        s.k += ((time - s.bumpT < 2.5 ? 0.15 : 1) - s.k) * Math.min(1, dt * 1.2);
        place(s, time, dt);
        if (onWake && (s.wakeT += dt) > 0.12) {
          s.wakeT = 0;
          const fx = Math.sin(s.h), fz = Math.cos(s.h), lx = fz, lz = -fx, back = s.kind.half * 0.95;
          const out = 0.5 + s.speed * s.k * 0.08;
          for (const side of [-1, 1]) onWake(s.x - fx * back + lx * side * s.kind.beam * 0.5, s.z - fz * back + lz * side * s.kind.beam * 0.5, lx * side * out, lz * side * out, s.kind.half * 0.35 + 0.9);
        }
      }
      for (const c of circles) {
        const s = c.ship, L = s.kind.half * c.f;
        c.x = s.x + Math.sin(s.h) * L; c.z = s.z + Math.cos(s.h) * L; c.vx = s.vx; c.vz = s.vz;
      }
    },
    /** note a bump on a ship; returns true the first time in a while, so the caller can react */
    bump(ship, time) {
      const fresh = time - ship.bumpT > 6;
      ship.bumpT = time;
      return fresh;
    },
    nearest(x, z, within = Infinity) {
      let best = null, bd = within;
      for (const s of ships) { const d = Math.hypot(s.x - x, s.z - z); if (d < bd) { bd = d; best = s; } }
      return best;
    }
  };
}
