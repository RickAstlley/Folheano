import * as THREE from 'three';

// Spoiler do Brasil EP06 — cenas animadas em Three.js no estilo do CasoFrio nº 036
// (bonecos articulados sem rosto, luz de recorte, neblina, câmera sempre andando), com a paleta do Brasil:
// azul-marinho no fundo, amarelo na luz principal, verde e branco de apoio. Nada vermelho, nada preto puro.
// Cada cena recebe os tempos (s, locais ao plano) das palavras em que as coisas acontecem.

export const W = 1920;
export const H = 1080;
const NAVY = 0x0a1a3f;
const YEL = 0xffdf00;
const WARM = 0xffe7a3;
const GRN = 0x009c3b;
const WHITE = 0xf4f6fb;

export type Label = {text: string; x: number; y: number; o: number; big?: boolean};
export type Shot = {s: THREE.Scene; c: THREE.PerspectiveCamera; update: (t: number) => void; labels?: (t: number) => Label[]};

// ───────── utilidades ─────────
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const eo = (k: number) => 1 - Math.pow(1 - clamp(k), 3);
const eio = (k: number) => {
  k = clamp(k);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
};
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const M = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({color, roughness: 0.7, metalness: 0.05, ...o});
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const box = (w: number, h: number, d: number, m: THREE.Material) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const FONT = (w: number, px: number, fam = 'Oswald') => `${w} ${px}px ${fam}, sans-serif`;

function canvasTex(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return {c, g: c.getContext('2d')!, t};
}
let _dot: THREE.Texture | null = null;
const dotTex = () => {
  if (_dot) return _dot;
  const {g, t} = canvasTex(64, 64);
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.35, 'rgba(255,255,255,0.6)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  _dot = t;
  return t;
};
function glow(color: number, size: number, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false}));
  s.scale.set(size, size, 1);
  return s;
}
function points(n: number, gen: (r: () => number, i: number) => [number[], number], size: number, seed = 1) {
  const r = rng(seed);
  const pos: number[] = [];
  const col: number[] = [];
  for (let i = 0; i < n; i++) {
    const [p, c] = gen(r, i);
    pos.push(...p);
    const cc = new THREE.Color(c);
    col.push(cc.r, cc.g, cc.b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({size, map: dotTex(), vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false}));
}
function beam(color: number, len: number, radius: number, opacity = 0.07) {
  const g = new THREE.ConeGeometry(radius, len, 32, 1, true);
  g.translate(0, -len / 2, 0);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide}));
}
function ground(color = 0x0c1d47, size = 300) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), M(color, {roughness: 0.3, metalness: 0.35}));
  m.rotation.x = -Math.PI / 2;
  return m;
}
function base(fog = 0.03, col = NAVY) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(col);
  s.fog = new THREE.FogExp2(col, fog);
  return s;
}
const cam = (fov = 38) => new THREE.PerspectiveCamera(fov, W / H, 0.05, 2000);
const project = (c: THREE.Camera, p: THREE.Vector3) => {
  const v = p.clone().project(c);
  return {x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H};
};

// ───────── boneco (mesmo modelo do CasoFrio: articulado, rosto sem detalhes) ─────────
type Person = {
  root: THREE.Group;
  body: THREE.Group;
  arms: {sho: THREE.Group; el: THREE.Group; hand: THREE.Mesh}[];
  legs: {hip: THREE.Group; knee: THREE.Group}[];
  head: THREE.Group;
  walk: (ph: number, amt?: number) => void;
};
function person(o: {top?: number; pants?: number; skin?: number; hair?: number; shirt?: number} = {}): Person {
  const top = M(o.top ?? 0x1d3a7a, {roughness: 0.6});
  const skin = M(o.skin ?? 0x8a5a3c, {roughness: 0.85});
  const pants = M(o.pants ?? 0x152a5c);
  const dark = M(0x0b1430, {roughness: 0.4});
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const cap = (r: number, l: number, m: THREE.Material) => new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 12), m);
  const legs: Person['legs'] = [];
  const arms: Person['arms'] = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(0.11 * s, 0.95, 0);
    body.add(hip);
    const th = cap(0.085, 0.36, pants);
    th.position.y = -0.22;
    hip.add(th);
    const knee = new THREE.Group();
    knee.position.y = -0.46;
    hip.add(knee);
    const sh = cap(0.075, 0.36, pants);
    sh.position.y = -0.22;
    knee.add(sh);
    const shoe = box(0.12, 0.08, 0.28, dark);
    shoe.position.set(0, -0.46, 0.06);
    knee.add(shoe);
    legs.push({hip, knee});
    const sho = new THREE.Group();
    sho.position.set(0.27 * s, 1.47, 0);
    body.add(sho);
    const ua = cap(0.07, 0.26, top);
    ua.position.y = -0.17;
    sho.add(ua);
    const el = new THREE.Group();
    el.position.y = -0.34;
    sho.add(el);
    const fa = cap(0.062, 0.24, top);
    fa.position.y = -0.15;
    el.add(fa);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), skin);
    hand.scale.set(0.8, 1.2, 0.6);
    hand.position.y = -0.34;
    el.add(hand);
    arms.push({sho, el, hand});
    sho.rotation.set(0, 0, s * -0.07);
    el.rotation.x = -0.1;
  }
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.19, 0.62, 16), top);
  torso.scale.z = 0.62;
  torso.position.y = 1.2;
  body.add(torso);
  const shoulders = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.42, 4, 10), top);
  shoulders.rotation.z = Math.PI / 2;
  shoulders.scale.z = 1.2;
  shoulders.position.y = 1.45;
  body.add(shoulders);
  if (o.shirt) {
    const v = box(0.14, 0.28, 0.02, M(o.shirt));
    v.position.set(0, 1.37, 0.118);
    body.add(v);
  }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.12, 10), skin);
  neck.position.y = 1.56;
  body.add(neck);
  const head = new THREE.Group();
  head.position.y = 1.7;
  body.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), skin);
  skull.scale.set(0.92, 1.12, 1);
  head.add(skull);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), M(o.hair ?? 0x1a120c, {roughness: 0.9}));
  hair.scale.set(0.95, 1.1, 1.05);
  hair.position.set(0, 0.01, -0.01);
  head.add(hair);
  return {
    root,
    body,
    arms,
    legs,
    head,
    walk: (ph, amt = 1) => {
      legs.forEach((l, i) => {
        const p = ph + i * Math.PI;
        l.hip.rotation.x = Math.sin(p) * 0.42 * amt;
        l.knee.rotation.x = Math.max(0, -Math.cos(p)) * 0.6 * amt;
      });
      arms.forEach((a, i) => {
        const p = ph + (1 - i) * Math.PI;
        a.sho.rotation.x = Math.sin(p) * 0.32 * amt;
        a.el.rotation.x = -0.25 * amt;
      });
      body.position.y = Math.abs(Math.cos(ph)) * 0.035 * amt;
    },
  };
}
const SKINS = [0x8a5a3c, 0xc99a74, 0x5e3b27, 0xb07a52, 0xe0b48e, 0x6e4630];
const TOPS = [0x1d3a7a, 0x2a6b48, 0xe8e2cf, 0x234a9a, 0x0f7a3d, 0x3b4f80, 0xcfc6a8];

// ═════════ cenas ═════════

/** "Você saiu sem carteira." — a gaveta de casa fecha com a carteira lá dentro. */
export function shotDrawer(dur: number): Shot {
  const s = base(0.05, 0x0b1a3d);
  s.add(new THREE.HemisphereLight(0x3550a0, 0x070f26, 0.6));
  const wood = M(0x6b4a2e, {roughness: 0.55});
  const woodD = M(0x4a321f, {roughness: 0.6});
  const front = box(2.6, 1.6, 0.1, wood);
  front.position.set(0, 0.8, -0.05);
  s.add(front);
  const top = box(2.8, 0.08, 1.6, M(0xe9e4d6, {roughness: 0.4}));
  top.position.set(0, 1.64, -0.75);
  s.add(top);
  const dr = new THREE.Group();
  s.add(dr);
  const df = box(2.3, 0.5, 0.08, wood);
  df.position.set(0, 0, 0.06);
  dr.add(df);
  const handle = box(0.5, 0.06, 0.06, M(YEL, {metalness: 0.7, roughness: 0.25}));
  handle.position.set(0, 0.05, 0.14);
  dr.add(handle);
  const bottom = box(2.2, 0.04, 1.3, woodD);
  bottom.position.set(0, -0.2, -0.62);
  dr.add(bottom);
  for (const x of [-1.1, 1.1]) {
    const side = box(0.04, 0.42, 1.3, woodD);
    side.position.set(x, 0, -0.62);
    dr.add(side);
  }
  const back = box(2.2, 0.42, 0.04, woodD);
  back.position.set(0, 0, -1.27);
  dr.add(back);
  const wal = new THREE.Group();
  dr.add(wal);
  const w1 = box(0.62, 0.07, 0.42, M(0x3a2414, {roughness: 0.75}));
  wal.add(w1);
  const stitch = box(0.58, 0.004, 0.38, M(0x8a6a4a));
  stitch.position.y = 0.037;
  wal.add(stitch);
  const note = box(0.5, 0.01, 0.22, M(0xc9d8a0, {roughness: 0.8}));
  note.position.set(0.12, 0.03, -0.16);
  note.rotation.y = 0.3;
  wal.add(note);
  wal.position.set(0.2, -0.14, -0.55);
  wal.rotation.y = -0.25;
  const keys = box(0.08, 0.02, 0.3, M(0xb8bfcc, {metalness: 0.9, roughness: 0.2}));
  keys.position.set(-0.6, -0.17, -0.4);
  keys.rotation.y = 0.8;
  dr.add(keys);
  dr.position.set(0, 1.0, 0);
  const lamp = new THREE.SpotLight(WARM, 70, 12, 0.5, 0.5, 1.2);
  lamp.position.set(0.3, 4.2, 0.6);
  lamp.target.position.set(0.2, 0.9, 0.4);
  s.add(lamp, lamp.target);
  const bm = beam(WARM, 3.4, 1.2, 0.05);
  bm.position.set(0.3, 4.2, 0.6);
  s.add(bm);
  const rim = new THREE.PointLight(0x4a7cff, 3, 8);
  rim.position.set(-2.5, 1.5, 1.5);
  s.add(rim);
  s.add(ground(0x101c3c));
  const c = cam(34);
  return {
    s,
    c,
    update(t) {
      const k = eio((t - 0.15) / (dur * 0.75));
      dr.position.z = lerp(1.25, 0.05, k);
      c.position.set(lerp(0.9, 0.3, eo(t / dur)), lerp(3.9, 3.2, eo(t / dur)), lerp(2.9, 3.1, t / dur));
      c.lookAt(0.15, 0.85, lerp(0.75, 0.35, k));
    },
  };
}

/** Celular com a tela desenhada a cada quadro (QR → rodinha → travou). */
function drawPay(g: CanvasRenderingContext2D, t: number, freezeAt: number) {
  const w = 360;
  g.fillStyle = '#F4F6FB';
  g.fillRect(0, 0, w, 720);
  g.fillStyle = '#0A1A3F';
  g.fillRect(0, 0, w, 96);
  g.fillStyle = '#FFDF00';
  g.font = FONT(700, 34);
  g.textAlign = 'center';
  g.fillText('PAGAR COM PIX', w / 2, 62);
  const r = rng(7);
  const frozen = t >= freezeAt;
  g.globalAlpha = frozen ? 0.2 : 1;
  g.fillStyle = '#0A1A3F';
  for (let i = 0; i < 22; i++)
    for (let j = 0; j < 22; j++) {
      const corner = (i < 7 && j < 7) || (i > 14 && j < 7) || (i < 7 && j > 14);
      const ci = i > 14 ? i - 15 : i;
      const cj = j > 14 ? j - 15 : j;
      const on = corner ? ci === 0 || cj === 0 || ci === 6 || cj === 6 || (ci > 1 && ci < 5 && cj > 1 && cj < 5) : r() > 0.5;
      if (on) g.fillRect(70 + i * 10, 140 + j * 10, 10, 10);
    }
  g.globalAlpha = 1;
  const cx = w / 2;
  const cy = 520;
  const ang = (frozen ? freezeAt : t) * 7;
  g.lineWidth = 12;
  g.lineCap = 'round';
  g.strokeStyle = 'rgba(10,26,63,0.12)';
  g.beginPath();
  g.arc(cx, cy, 52, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = frozen ? '#8A93AD' : '#009C3B';
  g.beginPath();
  g.arc(cx, cy, 52, ang, ang + 1.9);
  g.stroke();
  g.fillStyle = '#0A1A3F';
  g.font = FONT(600, 30);
  g.fillText(frozen ? 'Sem conexão' : 'Processando…', cx, 630);
  if (frozen) {
    g.globalAlpha = clamp((t - freezeAt) * 4);
    g.font = FONT(700, 72);
    g.fillText('!', cx, cy + 26);
    g.globalAlpha = 1;
  }
}

/** "O PIX travou. E agora?" — caixa do mercado, celular apontado pro QR, fila esperando. */
export function shotCheckout(freezeAt: number, dur: number): Shot {
  const s = base(0.045, 0x0b1a3d);
  s.add(new THREE.HemisphereLight(0x4a64b0, 0x060c22, 0.6));
  s.add(ground(0x0e1e48));
  const counter = box(3.2, 0.9, 0.9, M(0x1f3672, {roughness: 0.5}));
  counter.position.set(0.4, 0.45, -0.2);
  s.add(counter);
  const belt = box(2.6, 0.03, 0.62, M(0x0c1530, {roughness: 0.35, metalness: 0.2}));
  belt.position.set(0.2, 0.915, -0.2);
  s.add(belt);
  const pc = [0xf4f6fb, 0xffdf00, 0x009c3b, 0xd9c08a, 0x2f6fe0];
  const pdim: [number, number, number][] = [
    [0.36, 0.22, 0.24],
    [0.18, 0.3, 0.18],
    [0.42, 0.16, 0.3],
    [0.2, 0.26, 0.2],
    [0.3, 0.2, 0.22],
  ];
  pdim.forEach((d, i) => {
    const p = box(d[0], d[1], d[2], M(pc[i], {roughness: 0.6}));
    p.position.set(-0.8 + i * 0.5, 0.93 + d[1] / 2, -0.2);
    s.add(p);
  });
  const pos = box(0.16, 0.04, 0.26, M(0x0f1a33, {metalness: 0.4}));
  pos.position.set(1.4, 0.95, 0.05);
  pos.rotation.x = -0.4;
  s.add(pos);
  const r = rng(3);
  for (let row = 0; row < 3; row++) {
    const sh = box(9, 0.05, 0.5, M(0x24407e));
    sh.position.set(0, 0.7 + row * 0.75, -4);
    s.add(sh);
    for (let i = 0; i < 26; i++) {
      const h = 0.2 + r() * 0.35;
      const b = box(0.25, h, 0.25, M([0xf4f6fb, 0xffdf00, 0x009c3b, 0x2f6fe0, 0xd9c08a][Math.floor(r() * 5)], {roughness: 0.7}));
      b.position.set(-4.2 + i * 0.33, 0.73 + row * 0.75 + h / 2, -4);
      s.add(b);
    }
  }
  for (const x of [-2.5, 0, 2.5]) {
    const lt = box(1.6, 0.04, 0.12, new THREE.MeshBasicMaterial({color: 0xfff6d8}));
    lt.position.set(x, 3.4, -1.5);
    s.add(lt);
    const g = glow(WARM, 2.2, 0.3);
    g.position.set(x, 3.35, -1.5);
    s.add(g);
  }
  const me = person({top: 0x0f7a3d, skin: 0xb07a52, shirt: 0xf4f6fb});
  me.root.position.set(-0.2, 0, 0.75);
  me.root.rotation.y = -0.35;
  s.add(me.root);
  const ph = new THREE.Group();
  const shell = box(0.36, 0.72, 0.035, M(0x101b38, {metalness: 0.6, roughness: 0.3}));
  ph.add(shell);
  const scr = canvasTex(360, 720);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.68), new THREE.MeshBasicMaterial({map: scr.t, toneMapped: false}));
  screen.position.z = 0.019;
  ph.add(screen);
  ph.scale.setScalar(0.42);
  s.add(ph);
  const queue: Person[] = [0, 1, 2].map((i) => {
    const p = person({top: TOPS[(i * 3 + 1) % TOPS.length], skin: SKINS[(i + 2) % SKINS.length]});
    p.root.position.set(-1.4 - i * 0.8, 0, 1.0 + i * 0.3);
    p.root.rotation.y = 0.9;
    s.add(p.root);
    return p;
  });
  const key = new THREE.SpotLight(WARM, 90, 14, 0.55, 0.6, 1.3);
  key.position.set(1.2, 4, 3);
  key.target.position.set(0, 1, 0.5);
  s.add(key, key.target);
  const scrGlow = new THREE.PointLight(0xdfe8ff, 1.6, 2.5);
  s.add(scrGlow);
  const c = cam(34);
  const hp = new THREE.Vector3();
  return {
    s,
    c,
    update(t) {
      // braço levanta o celular na frente do corpo
      const lift = eo(t / 0.6);
      const a = me.arms[1];
      a.sho.rotation.set(-1.25 * lift, 0, 0.35 * lift);
      a.el.rotation.x = -0.6 * lift;
      me.head.rotation.x = 0.3 * lift;
      me.root.updateMatrixWorld(true);
      a.hand.getWorldPosition(hp);
      ph.position.copy(hp).add(V(0, 0.12, 0.04));
      ph.lookAt(c.position);
      ph.rotateY(Math.PI);
      drawPay(scr.g, t, freezeAt);
      scr.t.needsUpdate = true;
      scrGlow.position.copy(ph.position).add(V(0, 0, 0.3));
      scrGlow.intensity = t < freezeAt ? 1.6 : 0.5;
      queue.forEach((q, i) => {
        q.head.rotation.y = Math.sin(t * 1.3 + i) * 0.25;
        if (i === 0) {
          // a senhora olha o relógio
          q.arms[1].sho.rotation.x = -0.5;
          q.arms[1].el.rotation.x = -1.5;
          q.head.rotation.x = 0.35;
        }
      });
      // câmera: de trás do caixa, empurrando até o celular
      const k = eio(t / dur);
      c.position.set(lerp(2.0, 0.9, k), lerp(2.0, 1.75, k), lerp(4.6, 3.0, k));
      c.lookAt(lerp(-0.6, ph.position.x, k), lerp(1.2, ph.position.y, k), lerp(0.5, ph.position.z, k));
    },
  };
}

/** "A Suécia chegou nesse ponto. E teve que voltar atrás." — Estocolmo à noite; na virada a câmera recua. */
export function shotSweden(backAt: number, dur: number): Shot {
  const s = base(0.035, 0x0a1838);
  s.add(new THREE.HemisphereLight(0x5a78c8, 0x060c22, 0.6));
  s.add(ground(0x1a2a52));
  const r = rng(11);
  const fac = [0xc9a46a, 0x9a6a4a, 0xd9c79c, 0x6e7fa8, 0xb8865a, 0xe1d3b0];
  for (const side of [-1, 1])
    for (let i = 0; i < 9; i++) {
      const h = 6 + r() * 5;
      const w = 2.4 + r() * 0.8;
      const z0 = -i * 3.2 + 2;
      const b = box(2.5, h, w, M(fac[Math.floor(r() * fac.length)], {roughness: 0.85}));
      b.position.set(side * 5.2, h / 2, z0);
      s.add(b);
      const roof = box(2.7, 0.25, w + 0.1, M(0x2a3a60));
      roof.position.set(side * 5.2, h + 0.1, z0);
      s.add(roof);
      for (let fy = 0; fy < Math.floor(h / 1.4) - 1; fy++)
        for (let fx = 0; fx < 3; fx++) {
          if (side === -1 && i === 1 && fy === 0) continue;
          const on = r() > 0.42;
          const win = box(0.05, 0.6, 0.42, new THREE.MeshBasicMaterial({color: on ? 0xffd97a : 0x1a2440}));
          win.position.set(side * (5.2 - 1.26), 2.2 + fy * 1.4, z0 - w / 3 + (fx * w) / 3);
          s.add(win);
        }
    }
  // loja com placa "não aceitamos dinheiro"
  const shop = new THREE.Group();
  shop.position.set(-3.93, 0, -1.2);
  shop.rotation.y = Math.PI / 2;
  s.add(shop);
  const glass = box(2.4, 1.6, 0.05, new THREE.MeshStandardMaterial({color: 0xffe7a3, emissive: 0xffd97a, emissiveIntensity: 0.7}));
  glass.position.set(0, 1.0, 0);
  shop.add(glass);
  const sign = canvasTex(1024, 512);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshBasicMaterial({map: sign.t, toneMapped: false}));
  plate.position.set(0, 1.05, 0.05);
  shop.add(plate);
  const awn = box(2.8, 0.08, 0.9, M(0x0f3d8a));
  awn.position.set(0, 2.05, 0.4);
  awn.rotation.x = 0.25;
  shop.add(awn);
  const shopLight = new THREE.PointLight(WARM, 6, 5);
  shopLight.position.set(-3.2, 1.3, -1.2);
  s.add(shopLight);
  for (let i = 0; i < 4; i++) {
    const pole = box(0.08, 3.6, 0.08, M(0x1a2440, {metalness: 0.6}));
    pole.position.set(3.4, 1.8, 1 - i * 5);
    s.add(pole);
    const lg = glow(WARM, 2.4, 0.9);
    lg.position.set(3.2, 3.6, 1 - i * 5);
    s.add(lg);
    const pl = new THREE.PointLight(WARM, 8, 7);
    pl.position.set(3.2, 3.4, 1 - i * 5);
    s.add(pl);
  }
  const ped = person({top: 0x234a9a, skin: 0xe0b48e, hair: 0xc9a46a});
  ped.root.rotation.y = 0;
  s.add(ped.root);
  const snow = points(1800, (rr) => [[(rr() - 0.5) * 16, rr() * 9, -rr() * 26 + 6], 0xffffff], 0.06, 5);
  s.add(snow);
  const c = cam(40);
  let drawn = false;
  return {
    s,
    c,
    update(t) {
      if (t >= 0 || !drawn) {
        const g = sign.g;
        g.fillStyle = '#F4F6FB';
        g.fillRect(0, 0, 1024, 512);
        g.strokeStyle = '#0A1A3F';
        g.lineWidth = 18;
        g.strokeRect(9, 9, 1006, 494);
        g.fillStyle = '#0A1A3F';
        g.textAlign = 'center';
        g.font = FONT(400, 132, 'Anton');
        g.fillText('KONTANTER', 512, 200);
        g.font = FONT(400, 84, 'Anton');
        g.fillText('TAS EJ EMOT', 512, 310);
        g.font = FONT(600, 42);
        g.fillStyle = '#2F4A8A';
        g.fillText('não aceitamos dinheiro · só cartão', 512, 410);
        sign.t.needsUpdate = true;
        drawn = true;
      }
      const sp = snow.geometry.attributes.position as THREE.BufferAttribute;
      const r0 = rng(77);
      for (let i = 0; i < sp.count; i++) {
        const y0 = r0() * 9;
        sp.setY(i, (((y0 - t * 0.9) % 9) + 9) % 9);
      }
      sp.needsUpdate = true;
      ped.root.position.set(-2.3, 0, lerp(-7, -1.5, t / dur));
      ped.walk(t * 5.2);
      const fwd = eo(t / backAt);
      const back = eio((t - backAt) / 1.3);
      c.position.set(lerp(1.0, -0.6, fwd) + back * 0.6, lerp(1.7, 1.5, fwd) + back * 1.1, lerp(9, 3.4, fwd) + back * 6);
      c.lookAt(lerp(-2.0, -3.6, fwd) + back * 2.0, 1.2 + back * 0.6, lerp(-4, -1.3, fwd) - back * 3);
    },
  };
}

/** "Dá 89% dos adultos do país." — 10×10 bonecos; 89 acendem em amarelo. */
export function shotCrowd89(start: number, len: number): Shot {
  const s = base(0.03, 0x0a1838);
  s.add(new THREE.HemisphereLight(0x5a78c8, 0x060c22, 0.6));
  s.add(ground(0x0d1d45));
  const r = rng(21);
  const order = Array.from({length: 100}, (_, i) => i).sort(() => r() - 0.5);
  const geoB = new THREE.CapsuleGeometry(0.16, 0.5, 4, 10);
  const geoH = new THREE.SphereGeometry(0.13, 14, 12);
  const ppl = Array.from({length: 100}, (_, i) => {
    const x = (i % 10) - 4.5;
    const z = Math.floor(i / 10) - 4.5;
    const mat = new THREE.MeshStandardMaterial({color: 0x3b4f80, roughness: 0.6, emissive: YEL, emissiveIntensity: 0});
    const g = new THREE.Group();
    const b = new THREE.Mesh(geoB, mat);
    b.position.y = 0.42;
    const h = new THREE.Mesh(geoH, mat);
    h.position.y = 0.92;
    g.add(b, h);
    g.position.set(x * 0.72, 0, z * 0.72);
    s.add(g);
    return {g, mat, o: order.indexOf(i)};
  });
  const key = new THREE.SpotLight(WARM, 130, 30, 0.5, 0.6, 1.2);
  key.position.set(0, 12, 6);
  key.target.position.set(0, 0, 0);
  s.add(key, key.target);
  const c = cam(34);
  return {
    s,
    c,
    update(t) {
      const lit = Math.round(89 * eio((t - start) / len));
      ppl.forEach(({g, mat, o}, i) => {
        const on = o < lit;
        mat.color.setHex(on ? YEL : 0x3b4f80);
        mat.emissiveIntensity = on ? 0.3 : 0;
        const at = start + (o / 89) * len;
        g.position.y = on ? Math.max(0, Math.sin(clamp((t - at) * 4) * Math.PI) * 0.18) : 0;
        g.rotation.y = Math.sin(t * 0.8 + i) * 0.2;
      });
      c.position.set(Math.sin(t * 0.25) * 2.2 + 1.5, lerp(9.5, 8.4, t / 6), lerp(8.2, 7.0, t / 6));
      c.lookAt(1.6, 0, 0.6);
    },
  };
}

/** Chave estilizada (extrudada). */
function keyMesh(color = YEL) {
  const sh = new THREE.Shape();
  sh.absarc(0, 0, 0.22, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.1, 0, Math.PI * 2, true);
  sh.holes.push(hole);
  const geo1 = new THREE.ExtrudeGeometry(sh, {depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 24});
  const stem = new THREE.Shape();
  [
    [0.2, -0.045],
    [0.85, -0.045],
    [0.85, -0.16],
    [0.75, -0.16],
    [0.75, -0.1],
    [0.66, -0.1],
    [0.66, -0.18],
    [0.56, -0.18],
    [0.56, 0.045],
    [0.2, 0.045],
  ].forEach(([x, y], i) => (i ? stem.lineTo(x, y) : stem.moveTo(x, y)));
  const geo2 = new THREE.ExtrudeGeometry(stem, {depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2});
  const m = M(color, {metalness: 0.85, roughness: 0.25});
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo1, m), new THREE.Mesh(geo2, m));
  return g;
}

/** "1 bilhão de chaves… umas 6 por pessoa… CPF, celular, e-mail, aleatória." */
export function shotKeys(diveAt: number, sixAt: number, tags: {text: string; at: number}[]): Shot {
  const s = base(0.035, 0x0a1838);
  s.add(new THREE.HemisphereLight(0x5a78c8, 0x060c22, 0.55));
  s.add(ground(0x0d1d45));
  const swarm = points(5000, (r) => {
    const a = r() * Math.PI * 2;
    const rad = 2 + r() * 14;
    return [[Math.cos(a) * rad, r() * 9, Math.sin(a) * rad - 4], r() > 0.15 ? YEL : WHITE];
  }, 0.09, 9);
  s.add(swarm);
  const crowd = new THREE.Group();
  const r = rng(5);
  for (let i = 0; i < 40; i++) {
    const p = person({top: TOPS[i % TOPS.length], skin: SKINS[i % SKINS.length]});
    const a = r() * Math.PI * 2;
    const rad = 4.5 + r() * 9;
    p.root.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad - 3);
    p.root.rotation.y = r() * 6;
    crowd.add(p.root);
  }
  s.add(crowd);
  const me = person({top: 0x0f7a3d, skin: 0x8a5a3c, shirt: 0xf4f6fb});
  s.add(me.root);
  const keys = Array.from({length: 6}, () => keyMesh());
  keys.forEach((k) => s.add(k));
  const key = new THREE.SpotLight(WARM, 90, 14, 0.45, 0.6, 1.2);
  key.position.set(0.5, 5, 2.5);
  key.target.position.set(0, 1, 0);
  s.add(key, key.target);
  const bm = beam(WARM, 5, 1.6, 0.05);
  bm.position.set(0.5, 5, 2.5);
  bm.rotation.x = -0.45;
  s.add(bm);
  const rim = new THREE.PointLight(0x3c78ff, 6, 8);
  rim.position.set(-2, 2, -2);
  s.add(rim);
  const c = cam(38);
  const kp = (i: number, t: number) => {
    const a = (i / 6) * Math.PI * 2 + t * 0.35;
    return V(Math.cos(a) * 1.0, 1.15 + Math.sin(t * 1.4 + i) * 0.05 + (i % 2) * 0.3, Math.sin(a) * 1.0);
  };
  return {
    s,
    c,
    update(t) {
      swarm.rotation.y = t * 0.12;
      (swarm.material as THREE.PointsMaterial).opacity = 1 - eo((t - diveAt) / 1.6) * 0.85;
      const dive = eio((t - diveAt) / 2.0);
      c.position.set(lerp(0, 0.3, dive) + Math.sin(t * 0.3) * 0.2, lerp(6.5, 1.8, dive), lerp(14, 4.6, dive));
      c.lookAt(0, lerp(2.5, 1.2, dive), 0);
      me.head.rotation.y = Math.sin(t * 0.7) * 0.3;
      keys.forEach((k, i) => {
        const appear = eo((t - sixAt - i * 0.12) / 0.45);
        k.scale.setScalar(appear * 0.5 + 0.0001);
        k.position.copy(kp(i, t));
        k.rotation.set(0.3, t * 1.2 + i, 0.2);
      });
    },
    labels(t) {
      return tags.map((tg, i) => {
        const p = project(c, kp(i, t).add(V(0, 0.3, 0)));
        return {text: tg.text, x: p.x, y: p.y, o: clamp((t - tg.at) / 0.25)};
      });
    },
  };
}

/** "Pensa num dia só, quinta-feira, 6 de novembro de 2026." — calendário folheando até o dia. */
export function shotCalendar(stopAt: number, dur: number): Shot {
  const s = base(0.04, 0x0a1838);
  s.add(new THREE.HemisphereLight(0x5a78c8, 0x060c22, 0.6));
  const desk = box(8, 0.1, 5, M(0x5a3d26, {roughness: 0.55}));
  desk.position.y = -0.05;
  s.add(desk);
  const stand = box(1.7, 0.12, 0.9, M(0x0f2a66));
  stand.position.set(0, 0.06, 0);
  s.add(stand);
  const pageTex = canvasTex(512, 640);
  const nextTex = canvasTex(512, 640);
  const mk = (tex: THREE.Texture) => new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.875), new THREE.MeshStandardMaterial({map: tex, roughness: 0.8, side: THREE.DoubleSide}));
  const back = mk(nextTex.t);
  back.position.set(0, 1.06, 0);
  back.rotation.x = -0.18;
  s.add(back);
  const hinge = new THREE.Group();
  hinge.position.set(0, 1.06 + 0.92, 0.18);
  hinge.rotation.x = -0.18;
  s.add(hinge);
  const page = mk(pageTex.t);
  page.position.set(0, -0.9375, 0.012);
  hinge.add(page);
  const rings = box(1.3, 0.05, 0.05, M(0xc0c6d4, {metalness: 0.9, roughness: 0.2}));
  rings.position.set(0, 1.99, 0.2);
  s.add(rings);
  const lamp = new THREE.SpotLight(WARM, 80, 10, 0.55, 0.5, 1.2);
  lamp.position.set(1.5, 4, 2.5);
  lamp.target.position.set(0, 1, 0);
  s.add(lamp, lamp.target);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.4, 24), M(0xf4f6fb));
  cup.position.set(-1.6, 0.2, 0.5);
  s.add(cup);
  const phoneOnDesk = box(0.4, 0.03, 0.78, M(0x101b38, {metalness: 0.6, roughness: 0.3}));
  phoneOnDesk.position.set(1.5, 0.015, 0.7);
  phoneOnDesk.rotation.y = 0.4;
  s.add(phoneOnDesk);
  const c = cam(34);
  const MON = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  const draw = (g: CanvasRenderingContext2D, d: Date, hi: boolean) => {
    g.fillStyle = '#F4F6FB';
    g.fillRect(0, 0, 512, 640);
    g.fillStyle = hi ? '#009C3B' : '#0A1A3F';
    g.fillRect(0, 0, 512, 130);
    g.fillStyle = hi ? '#FFDF00' : '#F4F6FB';
    g.textAlign = 'center';
    g.font = FONT(700, 64);
    g.fillText(`${MON[d.getMonth()]} ${d.getFullYear()}`, 256, 92);
    g.fillStyle = '#0A1A3F';
    g.font = FONT(400, 300, 'Anton');
    g.fillText(String(d.getDate()).padStart(2, '0'), 256, 470);
    g.font = FONT(700, 60);
    g.fillStyle = hi ? '#009C3B' : '#2F4A8A';
    g.fillText(hi ? 'PIX: RECORDE' : '·', 256, 580);
  };
  const target = new Date(2026, 10, 6, 12);
  const N = 45;
  return {
    s,
    c,
    update(t) {
      const k = eo(clamp(t / stopAt));
      const f = k * N;
      const i = Math.min(N, Math.floor(f));
      const frac = i >= N ? 0 : f - i;
      const day = (n: number) => new Date(target.getTime() - (N - n) * 86400000);
      draw(pageTex.g, day(i), i >= N);
      draw(nextTex.g, day(Math.min(N, i + 1)), i + 1 >= N);
      pageTex.t.needsUpdate = true;
      nextTex.t.needsUpdate = true;
      hinge.rotation.x = -0.18 - frac * Math.PI * 0.92;
      page.visible = i < N;
      const z = eio(t / dur);
      c.position.set(lerp(1.5, 0.15, z), lerp(2.3, 1.5, z), lerp(5.0, 3.5, z));
      c.lookAt(0, 0.92, 0);
    },
  };
}

/** "319,7 milhões de PIX em 24 horas, recorde." — relógio de 24 h girando, pilha de PIX subindo. */
export function shotRecord(len: number, recAt: number): Shot {
  const s = base(0.035, 0x0a1838);
  s.add(new THREE.HemisphereLight(0x5a78c8, 0x060c22, 0.55));
  s.add(ground(0x0d1d45));
  const cx = -2.0;
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.12, 64), M(0xf4f6fb, {roughness: 0.4}));
  dial.rotation.x = Math.PI / 2;
  dial.position.set(cx, 2.0, 0);
  s.add(dial);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.07, 12, 64), M(YEL, {metalness: 0.7, roughness: 0.3}));
  rim.position.set(cx, 2.0, 0.05);
  s.add(rim);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const tk = box(0.05, i % 6 === 0 ? 0.28 : 0.14, 0.03, M(0x0a1a3f));
    tk.position.set(cx + Math.sin(a) * 1.38, 2.0 + Math.cos(a) * 1.38, 0.08);
    tk.rotation.z = -a;
    s.add(tk);
  }
  const hand = new THREE.Group();
  hand.position.set(cx, 2.0, 0.1);
  s.add(hand);
  const hm = box(0.07, 1.2, 0.03, M(GRN));
  hm.position.y = 0.55;
  hand.add(hm);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 20), M(GRN));
  hub.rotation.x = Math.PI / 2;
  hub.position.set(cx, 2.0, 0.12);
  s.add(hub);
  const coins: {m: THREE.Mesh; x: number; z: number; y: number; d: number}[] = [];
  const geo = new THREE.OctahedronGeometry(0.16, 0);
  const r = rng(31);
  for (let i = 0; i < 200; i++) {
    const m = new THREE.Mesh(geo, M(r() > 0.5 ? GRN : YEL, {metalness: 0.5, roughness: 0.35}));
    s.add(m);
    coins.push({m, x: 1.3 + (r() - 0.5) * 1.5, z: (r() - 0.5) * 1.0, y: 0.15 + Math.floor(i / 9) * 0.17 + r() * 0.05, d: i / 200});
  }
  const key = new THREE.SpotLight(WARM, 120, 16, 0.5, 0.6, 1.2);
  key.position.set(0, 7, 4);
  key.target.position.set(0, 1.5, 0);
  s.add(key, key.target);
  const glowR = glow(YEL, 7, 0);
  glowR.position.set(1.3, 2.6, -0.8);
  s.add(glowR);
  const c = cam(40);
  return {
    s,
    c,
    update(t) {
      const k = eio(t / len);
      hand.rotation.z = -k * Math.PI * 2;
      coins.forEach((o) => {
        const a = clamp((k - o.d * 0.95) * 8);
        o.m.position.set(o.x, lerp(6, o.y, eo(a)), o.z);
        o.m.visible = a > 0;
        o.m.rotation.set(t * 0.8 + o.d * 9, t * 1.1 + o.d * 5, 0);
      });
      (glowR.material as THREE.SpriteMaterial).opacity = eo((t - recAt) / 0.3) * 0.55;
      c.position.set(lerp(0.4, -0.2, k), lerp(2.5, 2.3, k), lerp(7.6, 6.6, k));
      c.lookAt(-0.3, 2.0, 0);
    },
  };
}

/** "Pra 22%… o PIX já era o principal pra 46,1%. O PIX ganhou a corrida." */
export function shotRace(cashAt: number, pixAt: number, winAt: number, dur: number): Shot {
  const s = base(0.03, 0x0a1838);
  s.add(new THREE.HemisphereLight(0x5a78c8, 0x060c22, 0.6));
  s.add(ground(0x0d1d45));
  const track = box(6, 0.02, 3, M(0x16306a, {roughness: 0.5}));
  track.position.set(0, 0.01, 0);
  s.add(track);
  for (let i = 0; i < 6; i++) {
    const ln = box(0.04, 0.025, 3, new THREE.MeshBasicMaterial({color: 0x3a5aa0}));
    ln.position.set(-2.5 + i, 0.02, 0);
    s.add(ln);
  }
  const mkBar = (color: number, x: number) => {
    const g = new THREE.Group();
    const b = box(1.1, 1, 1.1, M(color, {roughness: 0.35, metalness: 0.2, emissive: color, emissiveIntensity: 0.1}));
    b.position.y = 0.5;
    g.add(b);
    g.position.set(x, 0, 0);
    s.add(g);
    return g;
  };
  const cash = mkBar(0xf4f6fb, -1.1);
  const pix = mkBar(GRN, 1.1);
  // notas em cima da barra do dinheiro
  const notes = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const n = box(0.7, 0.012, 0.32, M(i % 2 ? 0xc9d8a0 : 0xe8d9a0, {roughness: 0.8}));
    n.position.set((i % 3) * 0.05 - 0.05, i * 0.015, 0);
    n.rotation.y = i * 0.3;
    notes.add(n);
  }
  s.add(notes);
  const crown = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.07, 12, 40), M(YEL, {metalness: 0.8, roughness: 0.25}));
  crown.rotation.x = Math.PI / 2;
  s.add(crown);
  const confetti = points(400, (r) => [[(r() - 0.5) * 4 + 1.1, 3 + r() * 4, (r() - 0.5) * 3], r() > 0.5 ? YEL : GRN], 0.12, 41);
  s.add(confetti);
  const key = new THREE.SpotLight(WARM, 120, 16, 0.55, 0.6, 1.2);
  key.position.set(0, 8, 5);
  key.target.position.set(0, 1.5, 0);
  s.add(key, key.target);
  const c = cam(40);
  const HC = 0.22 * 4.6;
  const HP = 0.461 * 4.6;
  const hc = (t: number) => Math.max(0.001, HC * eo((t - cashAt) / 1.1));
  const hpix = (t: number) => Math.max(0.001, HP * eo((t - pixAt) / 1.3));
  return {
    s,
    c,
    update(t) {
      cash.scale.y = hc(t);
      pix.scale.y = hpix(t);
      notes.position.set(-1.1, hc(t) + 0.01, 0);
      notes.visible = t > cashAt;
      const w = eo((t - winAt) / 0.6);
      crown.position.set(1.1, hpix(t) + 0.35 + (1 - w) * 2, 0);
      crown.scale.setScalar(Math.max(0.001, w));
      crown.rotation.z = t * 1.5;
      const cp = confetti.geometry.attributes.position as THREE.BufferAttribute;
      (confetti.material as THREE.PointsMaterial).opacity = w;
      const r0 = rng(43);
      for (let i = 0; i < cp.count; i++) {
        const y0 = 3 + r0() * 4;
        cp.setY(i, (((y0 - Math.max(0, t - winAt) * 1.6) % 7) + 7) % 7);
      }
      cp.needsUpdate = true;
      const k = eio(t / dur);
      c.position.set(lerp(-1.2, 1.4, k) + Math.sin(t * 0.4) * 0.2, lerp(2.4, 2.9, k), lerp(7.4, 6.8, k));
      c.lookAt(0, 1.1, 0);
    },
    labels(t) {
      const pc = project(c, V(-1.1, hc(t) + 0.4, 0));
      const pp = project(c, V(1.1, hpix(t) + (t > winAt ? 0.95 : 0.4), 0));
      return [
        {text: `DINHEIRO ${Math.round(22 * eo((t - cashAt) / 1.1))}%`, x: pc.x, y: pc.y, o: clamp((t - cashAt) / 0.3)},
        {text: `PIX ${(46.1 * eo((t - pixAt) / 1.3)).toFixed(1).replace('.', ',')}%`, x: pp.x, y: pp.y, o: clamp((t - pixAt) / 0.3), big: true},
      ];
    },
  };
}

// ───────── render compartilhado (um contexto WebGL por aba) ─────────
let _r: THREE.WebGLRenderer | null = null;
export const renderer = () => {
  if (_r) return _r;
  const cv = document.createElement('canvas');
  _r = new THREE.WebGLRenderer({canvas: cv, antialias: true, preserveDrawingBuffer: true});
  _r.setPixelRatio(1);
  _r.setSize(W, H, false);
  _r.toneMapping = THREE.ACESFilmicToneMapping;
  _r.toneMappingExposure = 1.2;
  _r.outputColorSpace = THREE.SRGBColorSpace;
  return _r;
};
