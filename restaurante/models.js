// The waiter, the food and the things on the table. All sizes are in metres.
import * as THREE from 'three';
import { shade, join } from './room.js';

const mat = (color, roughness = .5, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, side: 2, ...more });
const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); return o; };
const turned = points => new THREE.LatheGeometry(points.map(p => new THREE.Vector2(...p)), 40);
const ball = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = mesh(new THREE.SphereGeometry(r, 24, 16), m, x, y, z); o.scale.set(sx, sy, sz); return o; };
let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

const CHINA = 0xf7f3ea, STEEL = 0xc4c8cd;
const plate = (r = .125) => mesh(turned([[0, .006], [r * .62, .006], [r, .02], [r * 1.02, .017], [r * .62, 0], [0, 0]]), mat(CHINA, .3));
const bowl = () => mesh(turned([[0, .008], [.045, .012], [.08, .05], [.084, .05], [.05, .004], [0, 0]]), mat(CHINA, .3));
const glass = () => { const o = mesh(turned([[0, 0], [.028, 0], [.037, .125], [.035, .125], [.027, .006], [0, .006]]), mat(0xffffff, .05, { transparent: true, opacity: .32 })); o.userData.live = true; return o; };
const thick = (shape, d) => new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 16 }).rotateX(-Math.PI / 2);
const outline = pts => new THREE.Shape(pts.map(p => new THREE.Vector2(...p)));

const MAKE = {
  sopa(g) { g.add(bowl(), mesh(new THREE.CircleGeometry(.074, 32).rotateX(-Math.PI / 2), mat(0xe8862e, .25), 0, .043, 0));
    for (let i = 0; i < 12; i++) { const a = i * 2.4, r = .016 * Math.sqrt(i + 1); g.add(ball(.006, mat(i % 3 ? 0x3e8f3a : 0xf6d9a0), Math.cos(a) * r, .045, Math.sin(a) * r, 1.3, .5, 1)); } },
  tacos(g) { g.add(plate()); const shell = mat(0xe9b44c, .8), half = new THREE.Shape(); half.absarc(0, 0, .052, 0, Math.PI);
    [-.05, 0, .05].forEach((z, n) => { const t = new THREE.Group();
      for (const s of [-1, 1]) { const side = mesh(new THREE.ExtrudeGeometry(half, { depth: .003, bevelEnabled: false, curveSegments: 20 }), shell); side.rotation.x = s * .24; side.position.z = s * .003; t.add(side); }
      for (let i = 0; i < 13; i++) { const a = .3 + i / 12 * 2.54; t.add(ball(.0095, mat([0x7a3f20, 0x4f9e36, 0xd9302a, 0xfff3d0][i % 4], .7), Math.cos(a) * .046, Math.sin(a) * .047 + .003, 0, 1.2, 1, 1.1)); }
      t.position.set(0, .016, z); t.rotation.x = .22; t.rotation.y = (n - 1) * .06; g.add(t); });
    g.add(ball(.017, mat(0x86bf3c, .5), .083, .024, .035, 1, .7, .7)); },
  peixe(g) { g.add(plate()); const skin = mat(0x7fa3b5, .3);
    g.add(ball(.075, skin, -.012, .03, 0, 1, .26, .42), mesh(thick(outline([[.05, 0], [.108, .038], [.094, 0], [.108, -.038]]), .012), skin, 0, .022, 0));
    g.add(ball(.0065, mat(0xffffff), -.062, .042, .009), ball(.0035, mat(0x111111), -.0635, .0475, .010));
    for (const x of [-.03, -.005, .02]) g.add(mesh(new THREE.TorusGeometry(.021, .0018, 6, 16, Math.PI), mat(0x54788a), x, .036, 0).rotateY(Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(.022, .022, .006, 24), mat(0xf6d936), .035, .023, .073)); },
  arroz(g) { g.add(bowl(), ball(.074, mat(0xfffdf4, .9), 0, .04, 0, 1, .55, 1)); const grain = mat(0xffffff, .8);
    for (let i = 0; i < 90; i++) { const a = i * 2.4, r = .0076 * Math.sqrt(i), o = ball(.0055, grain, Math.cos(a) * r, .04 + .041 * Math.sqrt(Math.max(0, 1 - (r / .074) ** 2)), Math.sin(a) * r, 1.7, .7, .7); o.rotation.y = rnd() * 6; g.add(o); } },
  feijao(g) { g.add(bowl(), mesh(new THREE.CircleGeometry(.074, 32).rotateX(-Math.PI / 2), mat(0x2b130d, .25), 0, .043, 0)); const bean = mat(0x3a1a12, .22);
    for (let i = 0; i < 46; i++) { const a = i * 2.4, r = .0104 * Math.sqrt(i), o = ball(.0098, bean, Math.cos(a) * r, .046, Math.sin(a) * r, 1.45, .8, .85); o.rotation.y = rnd() * 6; g.add(o); } },
  salada(g) { g.add(bowl());
    for (let i = 0; i < 22; i++) { const a = i * 2.4, r = .0135 * Math.sqrt(i), o = ball(.03, mat([0x4f9e36, 0x79b83f, 0x2f7d32][i % 3], .6), Math.cos(a) * r, .05 + .02 * rnd(), Math.sin(a) * r, 1, .22, .75); o.rotation.set(rnd() - .5, rnd() * 6, rnd() - .5); g.add(o); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05; g.add(ball(.014, mat(0xd9302a, .25), Math.cos(a) * .042, .075, Math.sin(a) * .042)); } },
  suco(g) { g.add(mesh(new THREE.CylinderGeometry(.0335, .027, .096, 32), mat(0xf59a1b, .3), 0, .055, 0), glass()); },
  agua(g) { g.add(mesh(new THREE.CylinderGeometry(.0335, .027, .096, 32), mat(0xa9d8ea, .1), 0, .055, 0), glass()); },
  copo(g) { g.add(glass()); },
  prato(g) { g.add(plate()); },
  garfo(g) { const s = outline([[-.004, .1], [.004, .1], [.003, .0], [.004, -.02], [.013, -.035], [.013, -.085], [.0095, -.085], [.0085, -.045], [.0055, -.045], [.0055, -.085], [.002, -.085], [.002, -.045], [-.002, -.045], [-.002, -.085], [-.0055, -.085], [-.0055, -.045], [-.0085, -.045], [-.0095, -.085], [-.013, -.085], [-.013, -.035], [-.004, -.02], [-.003, 0]].map(([x, z]) => [x, -z])); g.add(mesh(thick(s, .004), mat(STEEL, .3, { metalness: .4 }))); },
  faca(g) { const s = outline([[-.006, .1], [.006, .1], [.005, 0], [.011, -.01], [.011, -.085], [.002, -.108], [-.005, -.108], [-.005, 0]].map(([x, z]) => [x, -z])); g.add(mesh(thick(s, .004), mat(STEEL, .3, { metalness: .4 }))); },
  colher(g) { g.add(mesh(thick(outline([[-.004, -.1], [.004, -.1], [.003, .045], [-.003, .045]]), .004), mat(STEEL, .3, { metalness: .4 })), ball(.02, mat(STEEL, .3, { metalness: .4 }), 0, .004, -.068, .95, .22, 1.5)); }
};
// A thing you can point at. The unseen block around it makes small things easy to hit.
export function thing(key, shadow = true) {
  const g = new THREE.Group(); MAKE[key](g); join(g);
  const box = new THREE.Box3().setFromObject(g), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
  const hit = mesh(new THREE.BoxGeometry(Math.max(size.x, .05) + .02, Math.max(size.y, .03) + .02, size.z + .03), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), mid.x, mid.y, mid.z);
  hit.userData.owner = g; g.userData = { key, hit }; g.add(hit);
  if (shadow) { const r = Math.max(size.x, size.z) * .68, s = mesh(new THREE.PlaneGeometry(Math.max(size.x * 1.5, .05), r * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shade, transparent: true, opacity: .55, depthWrite: false }), 0, .0015, 0); g.add(s); g.userData.shadow = s; }
  return g;
}

// Beto, the waiter: a felt puppet with a big moustache
export function waiter() {
  const beto = new THREE.Group(), tash = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group();
  const felt = mat(0xb9764a, .95), hair = mat(0x2a1a14, 1), shirt = mat(0xfbf8f0, .9), apron = mat(0x1f6f8b, .9), red = mat(0xd0392b, .8), dark = mat(0x2b2f38, .9);
  body.add(mesh(turned([[0, .72], [.2, .72], [.235, .9], [.225, 1.1], [.19, 1.28], [.1, 1.37], [0, 1.39]]), shirt));
  body.add(mesh(turned([[.212, .7], [.243, .9], [.236, 1.06]]), apron)); 
  for (const x of [-.1, .1]) body.add(mesh(new THREE.CylinderGeometry(.09, .075, .72, 20), dark, x, .38, 0), ball(.09, mat(0x1a1a1a), x, .04, .04, .9, .5, 1.5));
  for (const s of [-1, 1]) { const b = mesh(new THREE.ConeGeometry(.042, .075, 18), red, s * .038, 1.355, .125); b.rotation.z = s * Math.PI / 2; body.add(b); }
  body.add(ball(.017, red, 0, 1.355, .13)); for (const y of [1.14, 1.22]) body.add(ball(.011, dark, 0, y, y > 1.2 ? .215 : .228));
  join(body);
  head.add(ball(.185, felt, 0, .16, 0, 1, 1.12, .95), ball(.05, mat(0xd08a5c, .95), 0, .135, .185, 1, .9, .9));
  for (const s of [-1, 1]) { head.add(ball(.042, felt, s * .185, .15, 0, .6, 1, .8));
    const m = ball(.042, hair, s * .042, .085, .178, 1.35, .5, .5); m.rotation.z = -s * .28; tash.add(m, ball(.022, hair, s * .102, .082, .16, 1.2, .6, .6));
    const b = ball(.034, hair, s * .066, .285, .148, 1.2, .3, .4); b.rotation.z = -s * .15; head.add(b); }
  for (let i = 0; i < 46; i++) { const a = i * 2.4, up = .27 + .13 * (1 - i / 46), r = Math.sqrt(Math.max(0, 1 - ((up - .16) / .215) ** 2)) * .19, z = Math.sin(a) * r; if (z > .1 && up < .33) continue; head.add(ball(.047, hair, Math.cos(a) * r, up, z - .015)); }
  join(head); join(tash); tash.children.forEach(o => o.position.set(0, -.085, -.175)); head.add(tash);              // the moustache is separate, so it can fly off
  const eyes = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .062, .215, .147);
    e.add(ball(.043, mat(0xffffff, .35), 0, 0, 0, 1, 1.1, .7)); const p = ball(.019, mat(0x15100d, .2), 0, 0, .026, 1, 1, .5); e.add(p, ball(.005, mat(0xffffff, .2), .006, .008, .036)); head.add(e); return e; });
  const mouth = ball(.04, mat(0x5a1414, .8), 0, .035, .164, 1.1, .12, .4); head.add(mouth);
  head.position.y = 1.4; body.add(head); beto.add(body);
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .2, 1.27, 0);
    const sleeve = mesh(new THREE.CapsuleGeometry(.055, .2, 6, 14), shirt, 0, -.13, 0), fore = new THREE.Group(); fore.position.y = -.27;
    fore.add(mesh(new THREE.CapsuleGeometry(.045, .17, 6, 14), felt, 0, -.1, 0), ball(.058, felt, 0, -.24, 0, 1, 1.1, .7)); a.add(sleeve, fore); a.userData = { fore, s }; join(fore); body.add(a); return a; });

  // mood: talk is how open the mouth is (0 to 1); the rest are moments, counted down in seconds
  const now = { talk: 0, wave: 0, give: 0, nod: 0, hop: 0, spin: 0, wiggle: 0, duck: 0, search: 0, sneeze: 0, run: 0 }; let blink = 2;
  const LONG = { spin: .9, duck: 2.6, sneeze: 2.4 };
  function live(dt, t) {
    for (const k of Object.keys(now)) if (k !== 'talk') now[k] = Math.max(0, now[k] - dt);
    const part = k => now[k] ? 1 - now[k] / LONG[k] : 0, ease = x => x * x * (3 - 2 * x);
    let y = Math.sin(t * 2.1) * .004, roll = Math.sin(t * 1.3) * .012, lean = 0, hx = now.talk * -.05, hy = Math.sin(t * .7) * .06, hz = Math.sin(t * 1.1) * .035;
    if (now.nod) hx += Math.sin(now.nod * 14) * .16;
    if (now.hop) { y += Math.abs(Math.sin(now.hop * 8)) * .09; roll += Math.sin(now.hop * 8) * .13; hz -= Math.sin(now.hop * 8) * .2; }
    if (now.run) { y += Math.abs(Math.sin(now.run * 13)) * .06; roll += Math.sin(now.run * 13) * .1; }
    if (now.wiggle) hz += Math.sin(now.wiggle * 16) * .16;
    if (now.search) { hy += Math.sin(now.search * 5) * .8; hx += .2; }
    if (now.duck) { const p = part('duck'); y -= 1.15 * ease(Math.min(1, p < .5 ? p * 5 : (1 - p) * 7)); }     // under the table and up again
    tash.position.set(0, .085, .175); tash.rotation.set(0, 0, now.wiggle ? Math.sin(now.wiggle * 22) * .25 : Math.max(0, Math.sin(t * .9) - .93) * Math.sin(t * 24) * 1.6);
    if (now.sneeze) {                                  // ah... ah... CHOO, and the moustache takes off
      const p = part('sneeze'); if (p < .2) hx -= ease(p / .2) * .42; else hx += Math.max(0, .45 - (p - .2) * 1.6);
      if (p > .2) { const q = (p - .2) / .8, up = Math.sin(q * Math.PI); tash.position.set(Math.sin(q * 6.28) * .2, .085 + up * .36, .175 + up * .3); tash.rotation.set(q * 6.283, 0, q * 12.566); } }
    body.rotation.set(lean, part('spin') ? ease(part('spin')) * Math.PI * 2 : 0, roll); body.position.y = y;
    head.rotation.set(hx, hy, hz);
    mouth.scale.y = .12 + now.talk * .75; blink -= dt; if (blink < -.12) blink = 2 + rnd() * 3;
    eyes.forEach(e => { e.scale.y = blink < 0 || (now.sneeze && part('sneeze') < .28 && part('sneeze') > .05) ? .08 : 1; });
    for (const a of arms) { const { fore, s } = a.userData; let up = 0, out = .14, bend = -.5, sway = 0;
      if (now.wave && s > 0) { out = 2.3; bend = 0; sway = Math.sin(t * 11) * .35; }
      if (now.give) { up = -.75; bend = -.75; }
      if (now.hop || now.duck) { out = 2.5; bend = 0; sway = Math.sin(t * 13 + s) * .4; }
      const k = Math.min(1, dt * 9); a.rotation.x += (up - a.rotation.x) * k; a.rotation.z += (s * out - a.rotation.z) * k; fore.rotation.x += (bend - fore.rotation.x) * k; fore.rotation.z += (sway - fore.rotation.z) * k; }
  }
  return { beto, now, live, act(name, seconds) { now[name] = seconds ?? LONG[name] ?? 1.2; } };
}
