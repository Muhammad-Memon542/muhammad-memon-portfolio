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
    const pod = { hx: spot[0], hz: spot[1], cx: spot[0], cz: spot[1], curious: p === 0, cool: 0, close: 1, dir: rng() < 0.5 ? -1 : 1 };
    podList.push(pod);
    const count = p === 0 ? 3 : 2 + Math.floor(rng() * 2);
    for (let i = 0; i < count; i++) {
      const g = new THREE.Group(); g.rotation.order = 'YXZ';
      buildModel(ORCA, g, ORCA_MATS);
      const scale = i === 0 ? 1.0 : 0.7 + rng() * 0.2;   /* a big lead whale, smaller pod-mates */
      g.scale.setScalar(scale);
      scene.add(g);
      orcas.push({
        g, pod, scale, R: 12 + i * 4.5 + rng() * 3, a: rng() * TAU, sp: (0.06 + rng() * 0.03),
        period: 10 + rng() * 4, offset: rng() * 12, breachEvery: i === 0 ? 3 : 0,
        x: 0, z: 0, y: -5, surfaced: false, breaching: false, up: false, inAir: false
      });
    }
  }
  return { orcas, pods: podList };
}

function updateOrcas(o, islands, time, dt, onSplash, boat) {
  for (const pod of o.pods) {
    pod.cool = Math.max(0, pod.cool - dt);
    let tx = pod.hx, tz = pod.hz, want = 1;
    if (pod.curious && boat && pod.cool <= 0 && Math.hypot(boat.x - pod.hx, boat.z - pod.hz) < 110) {
      tx = boat.x; tz = boat.z;
      want = Math.hypot(boat.x - pod.cx, boat.z - pod.cz) < 12 ? 0.22 : 0.7;   /* tighten in for a look */
    }
    const dx = tx - pod.cx, dz = tz - pod.cz, d = Math.hypot(dx, dz), step = Math.min(d, 6 * dt);
    if (d > 1e-3) { pod.cx += dx / d * step; pod.cz += dz / d * step; }
    pod.close += (want - pod.close) * Math.min(1, dt * 0.6);
    for (const isl of islands) {   /* never herd the pod over land */
      const ex = pod.cx - isl.x, ez = pod.cz - isl.z, e = Math.hypot(ex, ez), m = isl.r + 14;
      if (e < m && e > 1e-3) { pod.cx = isl.x + ex / e * m; pod.cz = isl.z + ez / e * m; }
    }
  }
  for (const w of o.orcas) {
    const pod = w.pod, R = w.R * pod.close;
    w.a += (w.sp * pod.dir * Math.max(1, 12 / Math.max(R, 3))) * dt;
    const x = pod.cx + Math.cos(w.a) * R, z = pod.cz + Math.sin(w.a) * R;
    const surface = waveH(x, z, time);
    const tc = (time + w.offset) / w.period, n = Math.floor(tc), cycle = tc - n;
    const breach = w.breachEvery > 0 && n % w.breachEvery === 0 && cycle < 0.24;
    let y, pitch;
    if (breach) {
      const k = cycle / 0.24;
      y = surface + Math.sin(k * Math.PI) * 5.2 * w.scale - 1.4;
      pitch = -Math.cos(k * Math.PI) * 0.95;
    } else {
      /* travelling: mostly at the surface, back and fin showing, with a short dive each cycle */
      const up = smooth(0, 0.06, cycle) * (1 - smooth(0.74, 0.82, cycle));
      y = surface - 3.4 + up * 2.85;
      pitch = cycle < 0.06 ? -0.22 : (cycle > 0.74 && cycle < 0.82 ? 0.28 : 0);
    }
    const inAir = breach && y > surface;
    if (inAir !== w.inAir) { w.inAir = inAir; if (onSplash) onSplash(x, z, 7); }
    const blowing = !breach && cycle > 0.06 && cycle < 0.11;
    if (blowing && !w.up && onSplash) onSplash(x + Math.cos(w.a) * 0.1, z, 1.2);   /* the blow as it surfaces */
    w.up = blowing;
    w.x = x; w.z = z; w.y = y;
    w.surfaced = y > surface - 1.3;
    w.g.position.set(x, y, z);
    const tx = -Math.sin(w.a) * Math.sign(pod.dir), tz = Math.cos(w.a) * Math.sign(pod.dir);
    w.g.rotation.set(pitch, Math.atan2(tx, tz), Math.sin(time * 0.8 + w.offset) * 0.06);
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
