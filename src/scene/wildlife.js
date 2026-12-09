/**
 * Things that are alive: gulls wheeling over the islands, and dolphins working the
 * open water in pods.
 *
 * Gulls and dolphins are pure scenery. Dolphins spend most of each cycle below the
 * surface (hidden by the opaque water) and breach in an arc, kicking up a splash on the
 * way out and back in.
 *
 * Orcas cruise in pods, surfacing to blow every few seconds, and the lead whale breaches
 * now and then. One pod is curious: sail close and it comes over, circles tighter and
 * tighter, and gives the boat a nudge (main.js handles the bump from `orcas`).
 */
import { M, MAT, GEO, Batch, buildModel, mesh, xf } from './primitives.js';
import { findOpenWater, waveH } from '../utils.js';
import ORCA from './models/orca.js';

const TAU = Math.PI * 2;

const WMAT = {
  skin: M(0x50718c),
  belly: M(0xc8d6dd),
};

const SHAPE = {
  sphere: new THREE.SphereGeometry(1, 8, 6),
  cone: new THREE.ConeGeometry(1, 1, 8),
  wing: (() => {
    const g = new THREE.BoxGeometry(1.6, 0.06, 0.55);
    g.translate(0.8, 0, 0);
    return g;
  })(),
};

/* ------------------------------------------------------------------- gulls */

/**
 * @param {Array<{x: number, z: number, radius: number, height: number}>} anchors
 *   one circling gull per anchor
 */
function createGulls(scene, rng, anchors) {
  return anchors.map((a, i) => {
    const g = new THREE.Group();
    mesh(GEO.box, MAT.gull, g, 0, 0, 0, false).scale.set(0.35, 0.3, 1.1);
    const wl = mesh(SHAPE.wing, MAT.gull, g, 0.1, 0.05, 0, false);
    const wr = mesh(SHAPE.wing, MAT.gull, g, -0.1, 0.05, 0, false);
    wr.rotation.y = Math.PI;
    scene.add(g);
    return {
      g, wl, wr,
      cx: a.x, cz: a.z, R: a.radius, h: a.height,
      sp: (i % 2 ? -1 : 1) * (0.25 + rng() * 0.15),
      ph: rng() * 6,
    };
  });
}

function updateGulls(gulls, time) {
  for (const g of gulls) {
    const a = time * g.sp + g.ph;
    g.g.position.set(
      g.cx + Math.cos(a) * g.R,
      g.h + Math.sin(time * 0.7 + g.ph) * 1.5,
      g.cz + Math.sin(a) * g.R
    );
    const tx = -Math.sin(a) * Math.sign(g.sp);
    const tz = Math.cos(a) * Math.sign(g.sp);
    g.g.rotation.set(0, Math.atan2(tx, tz), -Math.sign(g.sp) * 0.25);
    const flap = Math.sin(time * 7 + g.ph) * 0.5;
    g.wl.rotation.z = flap;
    g.wr.rotation.z = flap;
  }
}

/* ---------------------------------------------------------------- dolphins */

/** A single rigid dolphin, batched down to two draw calls. */
function buildDolphin(group) {
  const b = new Batch();
  b.add(WMAT.skin, xf(SHAPE.sphere, 0, 0, 0, 0, 0, 0, 0.5, 0.58, 1.75));
  b.add(WMAT.skin, xf(SHAPE.cone, 0, 0, 1.95, Math.PI / 2, 0, 0, 0.26, 1.0, 0.26));
  b.add(WMAT.belly, xf(SHAPE.sphere, 0, -0.2, 0.1, 0, 0, 0, 0.38, 0.36, 1.35));
  /* dorsal fin */
  b.add(WMAT.skin, xf(GEO.cone, 0, 0.62, -0.1, -0.35, 0, 0, 0.5, 0.95, 0.16));
  /* tail stock and flukes */
  b.add(WMAT.skin, xf(SHAPE.sphere, 0, 0.02, -1.75, 0, 0, 0, 0.18, 0.2, 0.55));
  for (const s of [-1, 1]) {
    b.add(WMAT.skin, xf(GEO.cone, s * 0.42, 0.02, -2.15, 0, 0, s * 1.35, 0.55, 0.9, 0.12));
  }
  /* flippers */
  for (const s of [-1, 1]) {
    b.add(WMAT.skin, xf(GEO.cone, s * 0.45, -0.18, 0.55, 0.5, 0, s * 1.1, 0.42, 0.8, 0.12));
  }
  b.build(group, true, false);
}

function createDolphins(scene, rng, islands, avoid, pods) {
  const dolphins = [];
  for (let pod = 0; pod < pods; pod++) {
    const spot = findOpenWater(rng, islands, avoid, { inner: 70, outer: 195, spacing: 48, clearance: 26 });
    if (!spot) continue;
    avoid.push(spot);
    const [cx, cz] = spot;
    const dir = rng() < 0.5 ? -1 : 1;
    const period = 5.5 + rng() * 3;
    const count = 2 + Math.floor(rng() * 2);
    for (let i = 0; i < count; i++) {
      const g = new THREE.Group();
      buildDolphin(g);
      g.scale.setScalar(0.9 + rng() * 0.3);
      scene.add(g);
      dolphins.push({
        g, cx, cz,
        R: 15 + i * 3.4 + rng() * 2,
        sp: dir * (0.16 + rng() * 0.05),
        ph: rng() * TAU,
        /* stagger the pod so they porpoise one after another */
        period,
        offset: (i / count) * period + rng() * 0.4,
        leapFrac: 0.3,
        height: 2.6 + rng() * 1.1,
        up: false,
      });
    }
  }
  return dolphins;
}

function updateDolphins(dolphins, time, onSplash) {
  for (const d of dolphins) {
    const a = time * d.sp + d.ph;
    const x = d.cx + Math.cos(a) * d.R;
    const z = d.cz + Math.sin(a) * d.R;
    const surface = waveH(x, z, time);

    const cycle = ((time + d.offset) % d.period) / d.period;
    const leaping = cycle < d.leapFrac;
    let y = surface - 2.4;
    let pitch = 0;
    if (leaping) {
      const k = cycle / d.leapFrac;
      y = surface + Math.sin(k * Math.PI) * d.height - 0.35;
      pitch = -Math.cos(k * Math.PI) * 1.05;
    }
    /* splash on the way out and on the way back in */
    if (leaping !== d.up) {
      d.up = leaping;
      if (onSplash) onSplash(x, z, 3.2);
    }

    d.g.position.set(x, y, z);
    const tx = -Math.sin(a) * Math.sign(d.sp);
    const tz = Math.cos(a) * Math.sign(d.sp);
    d.g.rotation.set(pitch, Math.atan2(tx, tz), Math.sin(a * 2) * 0.12);
  }
}

/* ------------------------------------------------------------------- orcas */

const ORCA_MATS = { dark: M(0x17191d), cream: M(0xf3f3ee), stone: M(0x6f767d) };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function createOrcas(scene, rng, islands, avoid, pods) {
  const orcas = [], podList = [];
  for (let p = 0; p < pods; p++) {
    /* the curious pod lives just off the harbour approach, so every visitor meets it */
    const spot = p === 0
      ? findOpenWater(rng, islands, avoid, { inner: 42, outer: 85, spacing: 30, clearance: 26 })
      : findOpenWater(rng, islands, avoid, { inner: 75, outer: 175, spacing: 55, clearance: 34 });
    if (!spot) continue;
    avoid.push(spot);
    const pod = {
      hx: spot[0], hz: spot[1], x: spot[0], z: spot[1], h: rng() * TAU,
      curious: p === 0, cool: 0, dir: rng() < 0.5 ? -1 : 1, orbit: rng() * TAU, chasing: false
    };
    podList.push(pod);
    const count = p === 0 ? 3 : 2 + Math.floor(rng() * 2);
    for (let i = 0; i < count; i++) {
      const g = new THREE.Group(); g.rotation.order = 'YXZ';
      buildModel(ORCA, g, ORCA_MATS);
      const scale = i === 0 ? 1.0 : 0.7 + rng() * 0.2;   /* a big lead whale, smaller pod-mates */
      g.scale.setScalar(scale);
      scene.add(g);
      /* loose echelon: the lead in front, the others staggered back and to either side */
      const side = i === 0 ? 0 : (i % 2 ? -1 : 1), back = i === 0 ? 0 : 5 + i * 3.5;
      orcas.push({
        g, pod, scale, lead: i === 0,
        ox: side * (4 + i * 1.5), oz: -back,
        x: spot[0] + side * 4, z: spot[1] - back, h: pod.h, v: 4, turn: 0, roll: 0,
        y: -3, vy: 0, airborne: false, pitch: 0,
        period: 9 + rng() * 4, offset: rng() * 12, nextBreach: 12 + rng() * 20, beat: rng() * TAU,
        surfaced: false, blew: false
      });
    }
  }
  return { orcas, pods: podList };
}

/* A pod "leader point" wanders a slow loop round home, or circles the boat when curious.
   Each whale then steers, with a limited turn rate, toward its slot in the formation, so
   it always swims the way it faces and every turn is a smooth arc. */
function updateOrcas(o, islands, time, dt, onSplash, boat) {
  if (dt <= 0) return;
  const step = Math.min(dt, 1 / 20);
  for (const pod of o.pods) {
    pod.cool = Math.max(0, pod.cool - step);
    const near = pod.curious && boat && pod.cool <= 0 && Math.hypot(boat.x - pod.hx, boat.z - pod.hz) < 110;
    pod.chasing = near;
    let tx, tz;
    if (near) {
      /* swing round the boat in a wide, lazy circle, passing close alongside */
      pod.orbit += 0.32 * pod.dir * step;
      tx = boat.x + Math.cos(pod.orbit) * 9; tz = boat.z + Math.sin(pod.orbit) * 9;
    } else {
      pod.orbit += 0.06 * pod.dir * step;
      tx = pod.hx + Math.cos(pod.orbit) * 26; tz = pod.hz + Math.sin(pod.orbit) * 26;
    }
    const want = Math.atan2(tx - pod.x, tz - pod.z), dist = Math.hypot(tx - pod.x, tz - pod.z);
    let dh = want - pod.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
    const tr = near ? 0.9 : 0.6;
    pod.h += Math.max(-tr * step, Math.min(tr * step, dh * 1.5 * step));
    const sp = near ? Math.min(11, 3 + dist * 0.4) : 3.6;
    pod.x += Math.sin(pod.h) * sp * step; pod.z += Math.cos(pod.h) * sp * step;
    for (const isl of islands) {   /* never herd the pod over land */
      const ex = pod.x - isl.x, ez = pod.z - isl.z, e = Math.hypot(ex, ez), m = isl.r + 12;
      if (e < m && e > 1e-3) { pod.x = isl.x + ex / e * m; pod.z = isl.z + ez / e * m; }
    }
  }

  for (const w of o.orcas) {
    const pod = w.pod, c = Math.cos(pod.h), s = Math.sin(pod.h);
    /* formation slot in the pod's own frame (x to starboard, z forward) */
    let tx = pod.x + w.ox * c + w.oz * s, tz = pod.z - w.ox * s + w.oz * c;
    /* steer: aim at the slot, plus a nudge away from any island close ahead */
    let ax = tx - w.x, az = tz - w.z;
    const dist = Math.hypot(ax, az) || 1;
    ax /= dist; az /= dist;
    for (const isl of islands) {
      const ex = w.x - isl.x, ez = w.z - isl.z, e = Math.hypot(ex, ez), m = isl.r + 10;
      if (e < m + 8) { const k = (m + 8 - e) / 8; ax += ex / e * k * 2; az += ez / e * k * 2; }
    }
    const want = Math.atan2(ax, az);
    let dh = want - w.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
    const turn = Math.max(-0.75, Math.min(0.75, dh * 1.6));
    w.turn += (turn - w.turn) * Math.min(1, step * 2.5);
    w.h += w.turn * step;
    /* speed: cruise, catch up when behind the slot, ease off when ahead */
    const vt = Math.max(2.5, Math.min(pod.chasing ? 12 : 6.5, 3.2 + dist * 0.4));
    w.v += (vt - w.v) * Math.min(1, step * 0.8);
    w.x += Math.sin(w.h) * w.v * step; w.z += Math.cos(w.h) * w.v * step;

    const surface = waveH(w.x, w.z, time);
    if (w.airborne) {
      /* a breach is a real jump: up out of the water, gravity brings it back */
      w.vy -= 15 * step; w.y += w.vy * step;
      if (w.y < surface - 0.6 && w.vy < 0) { w.airborne = false; if (onSplash) onSplash(w.x, w.z, 7.5); }
    } else {
      /* travel: up at the surface most of the cycle, then a short, shallow dive */
      const cyc = ((time + w.offset) % w.period) / w.period;
      const up = cyc < 0.72;
      const target = up ? surface - 0.55 * w.scale : surface - 3.2;
      const vyT = (target - w.y) * 1.6;
      w.vy += (vyT - w.vy) * Math.min(1, step * 3);
      w.y += w.vy * step;
      if (up && !w.blew && w.y > surface - 1.0) { w.blew = true; if (onSplash) onSplash(w.x + Math.sin(w.h) * 2.5 * w.scale, w.z + Math.cos(w.h) * 2.5 * w.scale, 1.1); }
      if (!up) w.blew = false;
      /* the lead whale breaches now and then: from a dive, it drives up and leaps */
      if (w.lead && time > w.nextBreach && !up && w.y < surface - 2) {
        w.airborne = true; w.vy = 13; w.nextBreach = time + 22 + Math.random() * 18;
        if (onSplash) onSplash(w.x, w.z, 7.5);
      }
    }
    /* nose follows the actual climb or dive; bank into turns; a slow tail beat */
    const pitchT = -Math.atan2(w.vy, Math.max(w.v, 2)) * (w.airborne ? 1 : 0.9);
    w.pitch += (pitchT - w.pitch) * Math.min(1, step * (w.airborne ? 8 : 4));
    w.roll += (-w.turn * 0.55 - w.roll) * Math.min(1, step * 3);
    w.beat += step * (1.4 + w.v * 0.12);
    w.g.position.set(w.x, w.y, w.z);
    w.g.rotation.set(w.pitch + Math.sin(w.beat) * 0.03, w.h + Math.sin(w.beat * 0.5) * 0.03, w.roll);
    w.surfaced = w.y > surface - 1.4 && !w.airborne;
  }
}

/* ----------------------------------------------------------------- factory */

/**
 * Build the gulls and dolphin pods.
 *
 * @param {object} o
 * @param {THREE.Scene} o.scene
 * @param {Function} o.rng
 * @param {Array}    o.islands       used to keep pods clear of land
 * @param {Array}    o.gullAnchors   {x, z, radius, height} per gull
 * @param {Array<[number, number]>} [o.avoid]  points the pods should stay away from
 * @param {number}   [o.pods]       how many dolphin pods to create
 * @returns {{update: (time: number, onSplash?: Function) => void, gulls: Array, dolphins: Array}}
 */
export function createWildlife({ scene, rng, orcaRng, islands, gullAnchors, avoid = [], pods = 3, orcaPods = 2 }) {
  const gulls = createGulls(scene, rng, gullAnchors);
  const dolphins = createDolphins(scene, rng, islands, [...avoid], pods);
  /* orcas draw from their own RNG so adding them never moves anything else in the world */
  const orca = createOrcas(scene, orcaRng || rng, islands, [...avoid, ...dolphins.map(d => [d.cx, d.cz])], orcaPods);
  return {
    gulls,
    dolphins,
    orcas: orca.orcas,
    orcaPods: orca.pods,
    update(time, onSplash, dt = 0, boat = null) {
      updateGulls(gulls, time);
      updateDolphins(dolphins, time, onSplash);
      updateOrcas(orca, islands, time, dt, onSplash, boat);
    },
  };
}
