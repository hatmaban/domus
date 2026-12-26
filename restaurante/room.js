// The restaurant: the 360 photo, and the decorations placed in front of it.
import * as THREE from 'three';
import { L } from './language.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const EYE = 1.6;                              // height of the camera that took the photo
export const room = new THREE.Group();
// A point in the room from its place in the 2000 x 1000 photo and a distance along the floor
const dir = (x, y) => { const a = (x / 2000 - .5) * 2 * Math.PI, p = (.5 - y / 1000) * Math.PI;
  return new THREE.Vector3(Math.cos(a) * Math.cos(p), Math.sin(p), Math.sin(a) * Math.cos(p)); };
const at = (x, y, far) => { const d = dir(x, y), k = far / Math.hypot(d.x, d.z); return new THREE.Vector3(d.x * k, EYE + d.y * k, d.z * k); };
const onFloor = (x, y) => { const d = dir(x, y), k = -EYE / d.y; return new THREE.Vector3(d.x * k, 0, d.z * k); };
export const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// Bandeirinhas: strings of paper flags
const COL = [0x0b8f47, 0xf7c51e, 0x1f5fb0, 0xe2482f, 0xf08a24, 0xd93b84];
const flag = new THREE.Shape([[0, 0], [.2, 0], [.2, -.27], [.1, -.18], [0, -.27]].map(p => new THREE.Vector2(...p)));
// Papel picado: cut paper, for Mexico
const paper = outlineOf([[0, 0], [.25, 0], [.25, -.17], [.2083, -.2], [.1667, -.17], [.125, -.2], [.0833, -.17], [.0417, -.2], [0, -.17]]);
function outlineOf(points) { return new THREE.Shape(points.map(p => new THREE.Vector2(...p))); }
const cut = points => paper.holes.push(new THREE.Path(points.map(p => new THREE.Vector2(...p))));
for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), n = Math.sin(a), at2 = (u, v) => [.125 + c * u - n * v, -.085 + n * u + c * v]; cut([at2(.014, 0), at2(.032, .011), at2(.05, 0), at2(.032, -.011)]); }
for (const x of [.03, .22]) for (const y of [-.035, -.085, -.135]) cut([[x - .011, y], [x, y + .014], [x + .011, y], [x, y - .014]]);
for (const x of [.075, .125, .175]) for (const y of [-.022, -.15]) cut([[x - .012, y], [x, y + .008], [x + .012, y], [x, y - .008]]);
const mexico = L.decor === 'mexico', flagGeo = new THREE.ShapeGeometry(mexico ? paper : flag).translate(mexico ? -.125 : -.1, 0, 0);
const flagMat = COL.map(c => new THREE.MeshStandardMaterial({ color: c, side: 2, roughness: .85 }));
let k = 0;
function bunting(a, b, sag) {
  const mid = a.clone().add(b).multiplyScalar(.5); mid.y -= sag * 2;
  const c = new THREE.QuadraticBezierCurve3(a, mid, b), n = Math.floor(c.getLength() / .27);
  room.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, .006, 5), new THREE.MeshStandardMaterial({ color: 0xe8dfc8 })));
  for (let i = 0; i < n; i++) {
    const f = new THREE.Mesh(flagGeo, flagMat[k++ % 6]), t = c.getTangentAt((i + .5) / n);
    f.position.copy(c.getPointAt((i + .5) / n)); f.rotation.set((rnd() - .5) * .35, Math.atan2(-t.z, t.x), Math.asin(t.y), 'YXZ'); room.add(f);
  }
}
bunting(at(655, 415, 4.4), at(1300, 405, 4.4), .1);
bunting(at(560, 330, 3.5), at(1420, 320, 3.5), .35);
bunting(at(1420, 330, 3.6), at(1960, 330, 3.6), .35);
bunting(at(1360, 380, 5), at(1900, 372, 4.4), .3);

// Framed prints
const flagTex = tex(1200, 840, (g, w, h) => {       // the Brazilian flag, on its official 20 x 14 grid
  const u = w / 20, cx = w / 2, cy = h / 2;
  g.fillStyle = '#009739'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fedd00'; g.beginPath(); g.moveTo(1.7 * u, cy); g.lineTo(cx, 1.7 * u); g.lineTo(w - 1.7 * u, cy); g.lineTo(cx, h - 1.7 * u); g.fill();
  g.save(); g.fillStyle = '#012169'; g.beginPath(); g.arc(cx, cy, 3.5 * u, 0, 7); g.fill(); g.clip();
  const bx = 8 * u, by = 14 * u;                     // centre of the white band's curve
  g.strokeStyle = '#fff'; g.lineWidth = .5 * u; g.beginPath(); g.arc(bx, by, 8.25 * u, 0, 7); g.stroke();
  g.fillStyle = '#009739'; g.font = `700 ${.4 * u}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const words = 'ORDEM E PROGRESSO', a0 = -1.745, a1 = -.985;
  [...words].forEach((c, i) => { const a = a0 + (a1 - a0) * (i + .5) / words.length; g.save(); g.translate(bx + Math.cos(a) * 8.25 * u, by + Math.sin(a) * 8.25 * u); g.rotate(a + Math.PI / 2); g.fillText(c, 0, 0); g.restore(); });
  g.fillStyle = '#fff';                              // 27 stars, placed by eye
  for (const [x, y, r] of [[1.2,-1.6,.13],[-2.6,.55,.13],[-2.1,.75,.1],[-2.35,1.1,.1],[-1.9,1.35,.08],[-1.5,1.75,.11],[-1.15,1.5,.08],[-1.35,1.25,.08],[-1.05,2.05,.08],[-.7,.15,.09],[-.3,.35,.08],[0,1.0,.13],[0,2.2,.13],[-.55,1.55,.12],[.45,1.45,.1],[.22,1.85,.07],[0,3.05,.06],[.95,2.0,.08],[1.25,2.3,.08],[1.05,2.5,.08],[2.6,.75,.13],[2.45,1.1,.09],[2.3,1.4,.09],[2.05,1.65,.09],[1.75,1.75,.09],[2.0,2.0,.08],[2.3,1.85,.08]]) {
    g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? .4 : 1) * r * u; g.lineTo(cx + x * u + Math.cos(a) * q, cy + y * u + Math.sin(a) * q); } g.fill(); }
  g.restore(); });
const rio = tex(700, 1000, (g, w, h) => {
  const s = g.createLinearGradient(0, 0, 0, 640); s.addColorStop(0, '#f2a03d'); s.addColorStop(1, '#fbe3a4'); g.fillStyle = s; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e2502f'; g.beginPath(); g.arc(500, 250, 85, 0, 7); g.fill();
  g.fillStyle = '#4c8f7a'; g.beginPath(); g.moveTo(0, 640); g.bezierCurveTo(60, 500, 150, 520, 230, 600); g.lineTo(700, 560); g.lineTo(700, 660); g.lineTo(0, 660); g.fill();
  g.fillStyle = '#17594a'; g.beginPath(); g.moveTo(170, 660); g.bezierCurveTo(230, 560, 235, 330, 330, 320); g.bezierCurveTo(430, 325, 430, 540, 480, 590); g.bezierCurveTo(560, 560, 620, 590, 660, 660); g.fill();
  g.fillStyle = '#1f7fa6'; g.fillRect(0, 655, w, 150); g.fillStyle = '#f3dfb0'; g.beginPath(); g.moveTo(0, 805); g.quadraticCurveTo(350, 690, 700, 790); g.lineTo(700, 1000); g.lineTo(0, 1000); g.fill();
  g.fillStyle = '#17594a'; g.font = '800 92px sans-serif'; g.textAlign = 'center'; g.fillText('RIO', w / 2, 930); });
// The long brick wall, from two points along its foot
const w0 = onFloor(1672, 552), w1 = onFloor(1985, 655), along = w1.clone().sub(w0).normalize();
const out = new THREE.Vector3(-along.z, 0, along.x); if (out.dot(w0) > 0) out.negate();
const pyramid = tex(700, 1000, (g, w, h) => {
  const s = g.createLinearGradient(0, 0, 0, 700); s.addColorStop(0, '#e2557a'); s.addColorStop(1, '#fbd08a'); g.fillStyle = s; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f7c51e'; g.beginPath(); g.arc(350, 270, 120, 0, 7); g.fill();
  g.fillStyle = '#b06a8c'; g.beginPath(); g.moveTo(0, 700); g.lineTo(0, 560); g.lineTo(140, 480); g.lineTo(300, 600); g.lineTo(520, 500); g.lineTo(700, 590); g.lineTo(700, 700); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#b8622f' : '#a9552a'; const half = 270 - i * 40; g.fillRect(350 - half, 690 - i * 58, half * 2, 60); }
  g.fillStyle = '#7d3b1e'; g.fillRect(300, 352, 100, 50); g.fillStyle = '#e0a56a'; g.fillRect(316, 400, 68, 350);
  g.fillStyle = '#d98a4a'; g.fillRect(0, 740, w, 260);
  g.fillStyle = '#17594a'; for (const [x, y, k] of [[110, 850, 1], [590, 850, 1]]) for (let i = -4; i <= 4; i++) { g.save(); g.translate(x, y); g.rotate(i * .33); g.beginPath(); g.moveTo(-15 * k, 0); g.quadraticCurveTo(-20 * k, -70 * k, 0, -135 * k); g.quadraticCurveTo(20 * k, -70 * k, 15 * k, 0); g.fill(); g.restore(); }
  g.fillStyle = '#17594a'; g.font = '800 104px sans-serif'; g.textAlign = 'center'; g.fillText('MÉXICO', w / 2, 955); });
function print(map, x, y, w, h) {
  const o = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ color: 0x4a2c18, roughness: .6 });
  o.add(new THREE.Mesh(new THREE.BoxGeometry(w + .07, h + .07, .035), wood));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: .8 })); p.position.z = .019; o.add(p);
  const d = dir(x, y); o.position.copy(d.multiplyScalar(w0.dot(out) / d.dot(out))); o.position.y += EYE; o.position.addScaledVector(out, .03);
  o.lookAt(o.position.clone().add(out)); room.add(o);
}
if (mexico) { const map = await new THREE.TextureLoader().loadAsync('flag-mx.png'); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; print(map, 1797, 455, 1.26, .72); }
else print(flagTex, 1797, 455, 1.15, .805);
print(mexico ? pyramid : rio, 1960, 440, .8, 1.14);

// Potted plants with split leaves
const leaf = new THREE.Shape(); leaf.moveTo(0, 0); leaf.bezierCurveTo(-.3, .02, -.3, .36, 0, .55);
leaf.bezierCurveTo(.3, .36, .3, .02, 0, 0);
for (const s of [-1, 1]) for (const y of [.16, .27, .38]) { const h = new THREE.Path(); h.moveTo(s * .05, y); h.lineTo(s * .26, y + .05); h.lineTo(s * .26, y + .085); h.closePath(); leaf.holes.push(h); }
const leafGeo = new THREE.ShapeGeometry(leaf, 14); { const p = leafGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -.9 * p.getX(i) ** 2 - .55 * p.getY(i) ** 2); leafGeo.computeVertexNormals(); }
const shade = tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, 'rgba(40,14,4,.7)'); r.addColorStop(1, 'rgba(40,14,4,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
function shadow(p, r) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(p.x, .005, p.z); room.add(m); }
function plant(x, y, s) {
  const g = new THREE.Group(), pot = new THREE.Mesh(new THREE.CylinderGeometry(.21, .15, .36, 28), new THREE.MeshStandardMaterial({ color: 0x1f5fb0, roughness: .35 })); pot.position.y = .18; g.add(pot);
  const soil = new THREE.Mesh(new THREE.CircleGeometry(.195, 24), new THREE.MeshStandardMaterial({ color: 0x2b1a10 })); soil.rotation.x = -Math.PI / 2; soil.position.y = .362; g.add(soil);
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4, up = .45 + .95 * (i / 17), out = .42 - .2 * (i / 17), tip = new THREE.Vector3(Math.cos(a) * out, .36 + up, Math.sin(a) * out);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, .34, 0), new THREE.Vector3(Math.cos(a) * .06, .36 + up * .8, Math.sin(a) * .06), tip), 12, .009, 6), new THREE.MeshStandardMaterial({ color: 0x4f7d35 })));
    const l = new THREE.Mesh(leafGeo, new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(.3 + rnd() * .05, .5, .17 + rnd() * .09), side: 2, roughness: .45 }));
    l.position.copy(tip); l.rotation.set(1.25 + rnd() * .5, -a + Math.PI / 2, 0, 'YXZ'); l.scale.setScalar(.75 + rnd() * .3); g.add(l);
  }
  g.position.copy(onFloor(x, y)); g.scale.setScalar(s); room.add(g); shadow(g.position, .42 * s);
}
plant(1088, 607, .95); plant(1783, 600, .8);


export const ahead = along.clone().negate();         // you face down the length of the room
export { shade };

// Joins the plain-coloured pieces into one, so the headset has far less to draw
export function join(group) {
  group.updateMatrixWorld(true);
  const parts = [], back = group.matrixWorld.clone().invert();
  group.traverse(o => {
    if (!o.isMesh || o.material.map || o.material.transparent || o.userData.live) return;
    const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld).applyMatrix4(back);
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const n = g.attributes.position.count, c = o.material.color;
    g.setAttribute('color', new THREE.BufferAttribute(Float32Array.from({ length: n * 3 }, (_, i) => [c.r, c.g, c.b][i % 3]), 3));
    parts.push([o, g]);
  });
  if (!parts.length) return;
  parts.forEach(([o]) => o.removeFromParent());
  group.add(new THREE.Mesh(mergeGeometries(parts.map(p => p[1])), new THREE.MeshStandardMaterial({ vertexColors: true, side: 2, roughness: .6 })));
}
join(room);

// The photo itself, on the inside of a large ball
export async function photo() {
  const map = await new THREE.TextureLoader().loadAsync('room.jpg');
  map.colorSpace = THREE.SRGBColorSpace; map.generateMipmaps = false; map.minFilter = THREE.LinearFilter;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(40, 64, 40), new THREE.MeshBasicMaterial({ map, side: 2, depthWrite: false }));
  ball.scale.z = -1; ball.position.y = EYE; ball.renderOrder = -1;
  return ball;
}
