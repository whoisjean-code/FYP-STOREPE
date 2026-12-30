/* Puerto en 3D del inicio (FARID, 2026-12-29): simulación entregada por él como página suelta, adaptada para ir dentro de un recuadro.
   app.js la carga en initPuerto; los estilos están en styles.css (.puerto) y sus datos e imágenes son los archivos puerto-* de esta carpeta.
   The tone curve in this page's shader is from "minimal AgX":
MIT License. Copyright (c) 2024 Missing Deadlines (Benjamin Wrensch)
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
(() => {
var Ge = Object.defineProperty;
var Xe = (t) => t;
function Ye(t, o) {
  this[t] = Xe.bind(null, o);
}
var Ke = (t, o) => {
  for (var r in o) Ge(t, r, { get: o[r], enumerable: !0, configurable: !0, set: Ye.bind(o, r) });
};
var Qt = {};
Ke(Qt, {
  agv: () => Ut,
  clamp: () => I,
  cover: () => Xt,
  hull: () => Yt,
  mix: () => C,
  quay: () => Kt,
  quayCrane: () => gt,
  roof: () => Gt,
  rope: () => Vt,
  smooth: () => ft,
  spreader: () => Wt,
  trolley: () => qt,
  truck: () => Ht,
  yardCrane: () => Dt,
  yardTrolley: () => Ot,
});
var Qe = (t) => [parseInt(t.slice(1, 3), 16), parseInt(t.slice(3, 5), 16), parseInt(t.slice(5, 7), 16)],
  st = (t, o) => [t[0] - o[0], t[1] - o[1], t[2] - o[2]],
  J = (t, o) => [t[0] + o[0], t[1] + o[1], t[2] + o[2]],
  X = (t, o) => [t[0] * o, t[1] * o, t[2] * o],
  ut = (t, o) => [t[1] * o[2] - t[2] * o[1], t[2] * o[0] - t[0] * o[2], t[0] * o[1] - t[1] * o[0]],
  lt = (t) => {
    let o = Math.hypot(...t) || 1;
    return [t[0] / o, t[1] / o, t[2] / o];
  },
  I = (t, o = 0, r = 1) => (t < o ? o : t > r ? r : t),
  C = (t, o, r) => t + (o - t) * r,
  ft = (t, o, r) => {
    let n = I((r - t) / (o - t));
    return n * n * (3 - 2 * n);
  };
class Y {
  constructor() {
    ((this.f = []), (this.n = 0));
  }
  tri(t, o, r, n, e, i, x, a) {
    if (!i) i = x = a = lt(ut(st(o, t), st(r, t)));
    let b = typeof e === "string" ? Qe(e) : e;
    for (let [R, m] of [
      [t, i],
      [o, x],
      [r, a],
    ])
      this.f.push(R[0], R[1], R[2], m[0], m[1], m[2], b[0], b[1], b[2], n);
    return ((this.n += 3), this);
  }
  quad(t, o, r, n, e, i) {
    return (this.tri(t, o, r, e, i), this.tri(t, r, n, e, i));
  }
  hex(t, o, r, n = 0) {
    let e = (i, x, a, b) => this.quad(t[i], t[x], t[a], t[b], o, r);
    if (!(n & 1)) e(3, 2, 1, 0);
    if (!(n & 2)) e(4, 5, 6, 7);
    return (e(0, 1, 5, 4), e(1, 2, 6, 5), e(2, 3, 7, 6), e(3, 0, 4, 7), this);
  }
  box(t, o, r, n, e, i, x, a, b = 0) {
    let R = n / 2,
      m = e / 2,
      u = i / 2;
    return this.hex(
      [
        [t - R, o - m, r - u],
        [t + R, o - m, r - u],
        [t + R, o + m, r - u],
        [t - R, o + m, r - u],
        [t - R, o - m, r + u],
        [t + R, o - m, r + u],
        [t + R, o + m, r + u],
        [t - R, o + m, r + u],
      ],
      x,
      a,
      b,
    );
  }
  beam(t, o, r, n, e, i) {
    let x = lt(st(o, t)),
      a = Math.abs(x[2]) > 0.98 ? [1, 0, 0] : [0, 0, 1],
      b = lt(ut(x, a)),
      R = ut(b, x),
      m = X(b, r / 2),
      u = X(R, n / 2),
      E = (T, f, s) => J(T, J(X(m, f), X(u, s))),
      y = [E(t, -1, -1), E(t, 1, -1), E(o, 1, -1), E(o, -1, -1), E(t, -1, 1), E(t, 1, 1), E(o, 1, 1), E(o, -1, 1)];
    return this.hex(y, e, i);
  }
  cyl(t, o, r, n, e, i, x, a = !0) {
    let b = lt(st(o, t)),
      R = Math.abs(b[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1],
      m = lt(ut(b, R)),
      u = ut(m, b),
      E = (y) => {
        let T = (y / e) * Math.PI * 2;
        return J(X(m, Math.cos(T)), X(u, Math.sin(T)));
      };
    for (let y = 0; y < e; y++) {
      let T = E(y),
        f = E(y + 1),
        s = J(t, X(T, r)),
        h = J(t, X(f, r)),
        F = J(o, X(T, n)),
        v = J(o, X(f, n));
      if ((this.tri(s, v, F, i, x, T, f, T), this.tri(s, h, v, i, x, T, f, f), a)) {
        this.tri(o, F, v, i, x, b, b, b);
        let d = X(b, -1);
        this.tri(t, h, s, i, x, d, d, d);
      }
    }
    return this;
  }
  rail(t, o, r, n = 0.08, e = 4) {
    for (let i = 0; i + 1 < t.length; i++) {
      let x = t[i],
        a = t[i + 1],
        b = Math.hypot(...st(a, x)),
        R = Math.max(1, Math.round(b / e));
      this.beam(J(x, [0, 0, o]), J(a, [0, 0, o]), n, n, 0, r);
      for (let m = 0; m <= R; m++) {
        let u = J(x, X(st(a, x), m / R));
        this.beam(u, J(u, [0, 0, o]), n, n, 0, r);
      }
    }
    return this;
  }
  pack() {
    let t = this.n,
      o = new ArrayBuffer(t * 20),
      r = new Float32Array(o),
      n = new Int8Array(o),
      e = new Uint8Array(o);
    for (let i = 0; i < t; i++) {
      let x = i * 10,
        a = this.f;
      ((r[i * 5] = a[x]), (r[i * 5 + 1] = a[x + 1]), (r[i * 5 + 2] = a[x + 2]));
      for (let b = 0; b < 3; b++) n[i * 20 + 12 + b] = Math.round(I(a[x + 3 + b], -1, 1) * 127);
      for (let b = 0; b < 4; b++) e[i * 20 + 16 + b] = a[x + 6 + b];
    }
    return new Uint8Array(o);
  }
}
function gt(t) {
  let o = new Y();
  for (let a of [3, 33]) {
    for (let b of [-8, 8]) {
      (o.box(b, a, 21, 1.7, 1.5, 35, 0, "#ece8de"), o.box(b, a, 4.2, 2.1, 1.9, 1.6, 0, "#ece8de"), o.box(b, a, 2.2, 6.2, 0.8, 0.7, 0, "#ece8de"));
      for (let R of [-1.9, 1.9]) (o.box(b + R, a, 1.45, 3, 0.9, 0.7, 0, "#e6ad1c"), o.box(b + R, a, 0.55, 2.4, 0.5, 1, 5, "#2a2e31"));
    }
    (o.box(0, a, 5.2, 14.6, 1.3, 1.8, 0, "#ece8de"),
      o.box(0, a, 38.4, 17.6, 1.4, 2.1, 0, "#ece8de"),
      o.beam([-7.4, a, 25], [-0.2, a, 37.4], 0.6, 0.6, 0, "#ece8de"),
      o.beam([7.4, a, 25], [0.2, a, 37.4], 0.6, 0.6, 0, "#ece8de"));
  }
  for (let a of [-8, 8])
    (o.box(a, 18, 17, 1.2, 28.6, 1.8, 0, "#ece8de"),
      o.box(a, 18, 38.4, 1.2, 30, 1.7, 0, "#ece8de"),
      o.beam([a, 4, 18], [a, 32, 37.4], 0.7, 0.7, 0, "#ece8de"),
      o.rail(
        [
          [a + Math.sign(a) * 0.7, 4, 17.9],
          [a + Math.sign(a) * 0.7, 32, 17.9],
        ],
        1.1,
        "#d4d6d2",
        0.08,
        4,
      ));
  let x = (a, b, R) => {
    for (let m of [-3.2, 3.2]) {
      if (t) o.box(m, (a + b) / 2, 43.4, 1.1, b - a, 2.3, 0, R);
      else {
        let E = Math.round((b - a) / 3.8),
          y = (b - a) / E;
        (o.box(m, (a + b) / 2, 44.6, 0.6, b - a, 0.5, 0, R), o.box(m, (a + b) / 2, 42.35, 0.65, b - a, 0.55, 0, R));
        for (let T = 0; T < E; T++) {
          let f = a + T * y;
          (o.beam([m, f, 42.5], [m, f + y / 2, 44.5], 0.32, 0.32, 0, R), o.beam([m, f + y / 2, 44.5], [m, f + y, 42.5], 0.32, 0.32, 0, R));
        }
      }
      let u = Math.sign(m);
      (o.box(m + u * 1.2, (a + b) / 2, 42.7, 0.95, b - a, 0.1, 0, "#8b9296"),
        o.rail(
          [
            [m + u * 1.65, a + 0.3, 42.75],
            [m + u * 1.65, b - 0.3, 42.75],
          ],
          1.1,
          "#d4d6d2",
          0.09,
          5,
        ));
    }
    for (let m = a + 0.6; m <= b; m += 7) o.box(0, m, 44.5, 6.2, 0.5, 0.6, 0, R);
  };
  (x(-52, -3, "#ece8de"), x(-2.4, 52, "#ece8de"), o.box(0, -52.2, 43.3, 8, 0.5, 1.2, 0, "#ece8de"));
  for (let a of [-1, 1]) {
    (o.beam([a * 5.2, 3, 39.4], [a * 2.3, 9, 65], 1.05, 1.05, 0, "#ece8de"),
      o.beam([a * 5.2, 32.5, 39.4], [a * 2.3, 10, 65], 0.8, 0.8, 0, "#ece8de"));
    for (let b of [-47, -22]) o.beam([a * 2.3, 9, 64.8], [a * 3.2, b, 44.9], 0.38, 0.38, 0, "#ece8de");
    o.beam([a * 2.3, 10, 64.8], [a * 3.2, 47, 44.9], 0.38, 0.38, 0, "#ece8de");
  }
  for (let [a, b] of [
    [65, 5.8],
    [57, 7.2],
    [48.5, 9],
  ])
    o.box(0, C(3, 9, (a - 39.4) / 25.6), a, b, 0.75, 0.85, 0, "#ece8de");
  (o.box(0, 9.5, 66, 5.4, 2.6, 0.4, 0, "#8b9296"),
    o.box(0, 41, 48.2, 8.4, 13, 4.8, 0, t ? "#e4e5e1" : "#ece8de"),
    o.box(0, 41, 50.8, 8.9, 13.5, 0.3, 0, "#9a9d9c"));
  for (let a of [36.5, 39.5, 42.5, 45.5]) for (let b of [-1, 1]) o.box(b * 4.22, a, 48.4, 0.06, 1.5, 1, 2, "#10181d");
  o.box(1.8, 41, 51.3, 2, 3, 1, 0, "#8b9296");
  for (let a = 0, b = 3; b < 37; b += 3.4, a++) {
    let R = a % 2 ? 29 : 25,
      m = a % 2 ? 25 : 29;
    o.beam([-10, R, b], [-10, m, b + 3.4], 0.9, 0.14, 0, "#8b9296");
  }
  for (let a of [23.6, 30.4]) o.box(-10, a, 20, 0.2, 0.2, 36, 0, "#ece8de");
  for (let a = 6; a < 38; a += 8) o.box(-9, 30.4, a, 1.6, 0.2, 0.2, 0, "#ece8de");
  o.cyl([9.2, 33, 8.5], [9.9, 33, 8.5], 1.9, 1.9, 14, 5, "#2a2e31");
  for (let a of [-44, -30, -14, 8, 28]) for (let b of [-1, 1]) o.box(b * 4.6, a, 42.1, 0.7, 0.5, 0.35, 3, "#ffedcc");
  return o;
}
function qt() {
  let t = new Y();
  return (
    t.box(0, 0, 42.2, 7.2, 5, 0.5, 0, "#e6ad1c"),
    t.box(0, 0, 42.9, 4.6, 3.4, 0.9, 5, "#2a2e31"),
    t.box(2.7, -3.8, 41, 0.2, 0.2, 2, 0, "#e4e5e1"),
    t.box(2.7, -3.6, 39.2, 2.1, 2.5, 2.5, 0, "#e4e5e1"),
    t.box(2.7, -4.87, 39.1, 1.9, 0.08, 1.7, 2, "#10181d"),
    t.box(1.63, -3.8, 39.2, 0.06, 1.7, 1.3, 2, "#10181d"),
    t.box(3.77, -3.8, 39.2, 0.06, 1.7, 1.3, 2, "#10181d"),
    t
  );
}
function Wt() {
  let t = new Y();
  for (let r of [-0.4, 0.4]) t.box(0, r, 0.32, 11.889999999999999, 0.18, 0.3, 0, "#e6ad1c");
  for (let r of [-1, 1]) t.box(r * 5.975, 0, 0.28, 0.26, 2.44, 0.36, 0, "#e6ad1c");
  return (t.box(0, 0, 0.65, 3.2, 1.7, 0.35, 5, "#2a2e31"), t.box(0, 0, 1.1, 3.4, 1.4, 0.55, 0, "#e6ad1c"), t);
}
function Vt() {
  let t = new Y();
  return (t.box(0, 0, 0.5, 1, 1, 1, 5, "#2a2e31", 3), t);
}
function Dt(t) {
  let o = new Y(),
    r = t ? "#d2d5d2" : "#d9d6ca";
  for (let i of [-15, 15]) {
    for (let x of [-4.4, 4.4]) {
      (o.box(i, x, 10.4, 0.85, 0.95, 17.2, 0, r), o.box(i, x, 0.95, 0.9, 3.4, 0.9, 0, "#e6ad1c"));
      for (let a of [-1, 1]) o.box(i, x + a, 0.42, 0.6, 0.85, 0.85, 5, "#17191b");
    }
    (o.box(i, 0, 2, 0.95, 11.4, 1.1, 0, "#3a4147"),
      o.box(i, 0, 18.9, 1, 10.2, 1.1, 0, r),
      o.beam([i, -4, 12], [i, 0, 18.5], 0.36, 0.36, 0, r),
      o.beam([i, 4, 12], [i, 0, 18.5], 0.36, 0.36, 0, r));
  }
  for (let i of [-3, 3])
    (o.box(0, i, 20, 30.8, 0.85, 1.7, 0, r),
      o.box(0, i * 1.42, 19.5, 30.6, 0.8, 0.1, 0, "#8b9296"),
      o.rail(
        [
          [-15.2, i * 1.55, 19.55],
          [15.2, i * 1.55, 19.55],
        ],
        1.1,
        "#d4d6d2",
        0.08,
        5,
      ));
  for (let i of [-15.2, 15.2]) o.box(i, 0, 20, 0.8, 6.8, 1.5, 0, r);
  o.box(16.2, 0, 9, 1.6, 4.2, 2.8, 0, "#e4e5e1");
  for (let i of [-12, 12]) for (let x of [-5, 5]) o.box(i, x, 19.3, 0.5, 0.4, 0.3, 3, "#ffedcc");
  return o;
}
function Ot() {
  let t = new Y();
  return (t.box(0, 0, 21.2, 4, 6.8, 0.45, 0, "#e6ad1c"), t.box(0, 0, 22, 3.2, 4.2, 1.2, 0, "#e4e5e1"), t);
}
function Ut(t) {
  let o = new Y(),
    r = t ? "#565e64" : "#4b5359",
    n = t ? "#dcddd8" : "#cfd1cd";
  (o.box(0, 0, 1.05, 14, 2.2, 0.55, 5, "#2a2e31"), o.box(0, 0, 1.52, 13.4, 2.9, 0.42, 0, r));
  for (let e of [-1, 1]) {
    (o.box(e * 6.75, 0, 1.12, 1.1, 2.9, 1.25, 0, n), o.box(e * 7.32, 0, 1.05, 0.06, 2, 0.22, 3, "#fff2d9"));
    for (let i of [3.2, 5]) for (let x of [-1.15, 1.15]) o.box(e * i, x, 0.52, 1, 0.45, 1, 5, "#17191b");
    o.box(e * 6.1, 0, 1.74, 0.18, 2.3, 0.06, 5, "#2a2e31");
    for (let i of [-1.4, 1.4]) o.box(e * 5.6, i, 1.86, 0.5, 0.14, 0.34, 0, "#e6ad1c");
    o.box(e * 2, 0, 1.735, 3, 0.9, 0.03, 5, "#9fa3a2");
  }
  return o;
}
function Ht() {
  let t = new Y();
  (t.box(-1, 0, 1.25, 12.6, 1.2, 0.4, 5, "#2a2e31"),
    t.box(6.35, 0, 2.35, 2.1, 2.44, 2.5, 1, "#e4e5e1"),
    t.box(5.9, 0, 3.8, 1.3, 2.3, 0.5, 1, "#e4e5e1"),
    t.box(7.42, 0, 2.85, 0.05, 2.2, 0.95, 2, "#10181d"));
  for (let o of [6.4, 3.7, 2.5, -4.4, -5.7]) for (let r of [-1, 1]) t.box(o, r, 0.5, 0.95, 0.42, 0.95, 5, "#17191b");
  return t;
}
function Gt() {
  let t = new Y();
  return (t.box(0, 0, 0.5, 1, 1, 1, 1, "#e4e5e1", 1), t);
}
function Xt() {
  let t = new Y();
  t.box(0, 0, -0.05, 12.35, 1, 0.8, 0, "#66726c");
  for (let r of [-4, 0, 4]) t.box(r, 0, 0.4, 0.25, 0.985, 0.14, 0, "#59645f");
  return t;
}
function St(t, o, r, n) {
  let e = I(-n / 17),
    i = ft(0, 0.55, e),
    x = C(0, 7.5, Math.pow(I(-n / 9), 0.85)) * (n < -10 ? C(1, 0.75, ft(-10, -14, n)) : 1),
    a = C(0.115, 0.27, i) * t,
    b = I((r - x) / a),
    R = Math.pow(Math.sin((b * Math.PI) / 2), C(0.62, 0.95, i)),
    m = (t - r) / t,
    u = C(0.02, 0.24, ft(0.25, 0.95, e)),
    E = C(0.84, 0.12, ft(0.3, 0.9, e));
  if (m < u + 0.075) R *= C(E, 1, Math.sqrt(ft(0, u + 0.075, m)));
  return ((R * o) / 2) * (e > 0.8 ? C(1, 0.55, ft(0.8, 1, e)) : 1);
}
var it = (t, o) => 5.6 * Math.pow(1 - I(o / 24), 1.35);
function Yt(t, o, r, n, e) {
  let i = new Y(),
    x = [0, -1.6, -3.6, -6, -8.6, -11.5, -14],
    a = [];
  for (let l = 0; l <= 13; l++) a.push(Math.pow(l / 13, 1.6) * t * 0.3);
  for (let l = 1; l <= 5; l++) a.push(t * (0.3 + (0.46 * l) / 5));
  for (let l = 1; l <= 8; l++) a.push(t * (0.76 + (0.24 * l) / 8));
  let R = (l, M) => {
      let w = it(t, l),
        A = C(0, 7.5, Math.pow(I(-M / 9), 0.85)),
        S = Math.max(l, 0) + A * (1 - I(l / 30));
      return [S, St(t, o, S, M), M === 0 ? w : M < -4 ? M : M + w * (1 + M / 4)];
    },
    m = a.map((l) => x.map((M) => R(l, M))),
    u = m.map((l, M) =>
      l.map((w, A) => {
        let S = m[Math.min(M + 1, m.length - 1)][A],
          D = m[Math.max(M - 1, 0)][A],
          q = l[Math.min(A + 1, l.length - 1)],
          Z = l[Math.max(A - 1, 0)],
          H = lt(ut(st(S, D), st(Z, q)));
        return H[1] < 0 ? X(H, -1) : H;
      }),
    ),
    E = (l) => [l[0], -l[1], l[2]];
  for (let l = 0; l + 1 < a.length; l++)
    for (let M = 0; M + 1 < x.length; M++) {
      let w = m[l][M],
        A = m[l + 1][M],
        S = m[l + 1][M + 1],
        D = m[l][M + 1],
        q = u[l][M],
        Z = u[l + 1][M],
        H = u[l + 1][M + 1],
        Q = u[l][M + 1];
      (i.tri(w, S, A, 4, "#e4e5e1", q, H, Z),
        i.tri(w, D, S, 4, "#e4e5e1", q, Q, H),
        i.tri(E(w), E(A), E(S), 4, "#e4e5e1", E(q), E(Z), E(H)),
        i.tri(E(w), E(S), E(D), 4, "#e4e5e1", E(q), E(H), E(Q)));
    }
  {
    let l = m.at(-1);
    for (let M = 0; M + 1 < x.length; M++) {
      let w = l[M],
        A = l[M + 1];
      i.quad(E(w), E(A), A, w, 4, "#e4e5e1");
    }
  }
  let y = (l) => St(t, o, l, 0),
    T = Math.min(o / 2 - 1.2, (n * 2.55) / 2 + 0.2),
    f = (l, M, w) => {
      let A = Math.max(1, Math.ceil((M - l) / 6));
      for (let S = 0; S < A; S++) {
        let D = C(l, M, S / A),
          q = C(l, M, (S + 1) / A),
          Z = it(t, D) * 0.9,
          H = it(t, q) * 0.9;
        if (w === void 0) i.quad([D, -y(D), Z], [q, -y(q), H], [q, y(q), H], [D, y(D), Z], 5, "#74483f");
        else
          for (let Q of [-1, 1]) {
            let At = [
              [D, Q * w, 0],
              [q, Q * w, 0],
              [q, Q * Math.max(w, y(q)), 0],
              [D, Q * Math.max(w, y(D)), 0],
            ];
            i.quad(...(Q > 0 ? At : At.reverse()), 5, "#74483f");
          }
      }
    };
  (f(0.05, 20.35), f(20 + r * 13 - 0.35, t));
  let s = -(e * 2.59 + 0.75),
    h = "#5b4a42";
  for (let l = 0; l < r; l++) {
    let M = 20 + l * 13 + 0.35,
      w = M + 12.3;
    if ((f(M, w, T), l + 1 < r)) i.quad([w, -y(w), 0], [w + 0.7, -y(w), 0], [w + 0.7, y(w), 0], [w, y(w), 0], 5, "#74483f");
    let A = Math.max(0.5, Math.min(T, ...[0.25, 0.5, 0.75, 1].flatMap((D) => [St(t, o, M, s * D) - 0.7, St(t, o, w, s * D) - 0.7]))),
      S = s;
    (i.quad([M, A, 0], [w, A, 0], [w, A, S], [M, A, S], 5, h),
      i.quad([M, -A, 0], [M, -A, S], [w, -A, S], [w, -A, 0], 5, h),
      i.quad([M, -A, 0], [M, A, 0], [M, A, S], [M, -A, S], 5, h),
      i.quad([w, -A, 0], [w, -A, S], [w, A, S], [w, A, 0], 5, h),
      i.quad([M, -A, s], [w, -A, s], [w, A, s], [M, A, s], 5, h));
  }
  for (let l of [-1, 1]) i.box(20 + r * 6.5, l * (T + 0.12), 0.45, r * 13, 0.22, 0.9, 0, "#8b9296");
  for (let l = 0; l <= r; l++) {
    let M = 20 + l * 13;
    for (let A of [3.3, 6.1]) i.box(M, 0, A, 0.62, 2 * T + 1.2, 0.2, 0, "#858c90");
    for (let A = 0; A <= n; A += 3) i.box(M, (Math.min(A, n) - n / 2) * 2.55, 3.05, 0.28, 0.2, 6.1, 0, "#858c90");
    for (let A of [-1, 1]) i.box(M, A * (T + 0.75), 3.6, 0.62, 0.5, 7.2, 0, "#858c90");
  }
  for (let l of [-1, 1])
    for (let M = 0; M < 7; M++) {
      let w = M * 2.5 + 0.05,
        A = w + 2.5,
        S = [
          [w, l * y(w), it(t, w) * 0.9],
          [A, l * y(A), it(t, A) * 0.9],
          [A, l * (y(A) + 0.05), it(t, A) + 1.2],
          [w, l * (y(w) + 0.05), it(t, w) + 1.2],
        ];
      (i.quad(...S, 4, "#e4e5e1"), i.quad(...S.slice().reverse(), 4, "#e4e5e1"));
    }
  for (let l of [-1, 1])
    for (let M = 0; M < 26; M++) {
      let w = 17 + ((t - 17.2) * M) / 26,
        A = 17 + ((t - 17.2) * (M + 1)) / 26,
        S = it(t, w),
        D = it(t, A),
        q = [
          [w, l * y(w), S],
          [A, l * y(A), D],
          [A, l * (y(A) + 0.02), D + 1.5],
          [w, l * (y(w) + 0.02), S + 1.5],
        ];
      i.quad(...q, 4, "#e4e5e1");
    }
  (i.quad([t, -y(t), 0], [t, y(t), 0], [t, y(t), 1.5], [t, -y(t), 1.5], 4, "#e4e5e1"),
    i.beam([16, -y(16) + 1, 1.2], [18, 0, 1.2], 0.2, 3.2, 0, "#e4e5e1"),
    i.beam([16, y(16) - 1, 1.2], [18, 0, 1.2], 0.2, 3.2, 0, "#e4e5e1"),
    i.box(8, 0, 7.5, 0.5, 0.5, 11, 0, "#e4e5e1"),
    i.box(8, 0, 10, 0.25, 3, 0.25, 0, "#e4e5e1"));
  for (let l of [-2.6, 2.6]) i.box(10, l, 2, 1.6, 2.6, 1.2, 0, "#3c6b52");
  let F = 20 + r * 13 + 5,
    v = Math.min(t - 11, Math.max(F + 5, t - 16)),
    d = o * 0.8,
    g = 5.2,
    U = 8,
    B = 2.75;
  for (let l = 0; l < U; l++) {
    let M = d * (l < 2 ? 1 : 0.93),
      w = l * B;
    if ((i.box(v, 0, w + B / 2, 2 * g, M, B, 0, "#e4e5e1", 3), i.box(v, 0, w + B, 2 * g + 0.5, M + 0.5, 0.16, 0, "#c9cbc8"), l)) {
      for (let A = -M / 2 + 2; A < M / 2 - 1.4; A += 3.1) for (let S of [-1, 1]) i.box(v + S * (g + 0.01), A, w + 1.5, 0.06, 1.5, 0.8, 2, "#10181d");
      for (let A = -g + 1.6; A < g - 1; A += 2.6) for (let S of [-1, 1]) i.box(v + A, S * (M / 2 + 0.01), w + 1.5, 1.3, 0.06, 0.8, 2, "#10181d");
    }
  }
  let z = U * B;
  (i.box(v - 1, 0, z + 0.06, 9.5, o + 1.2, 0.16, 0, "#9a9d9c"),
    i.box(v - 0.6, 0, z + 1.7, 7.4, o * 0.62, 3.3, 0, "#e4e5e1"),
    i.box(v - 0.6, 0, z + 1.95, 7.48, o * 0.6, 1.6, 2, "#10181d", 3),
    i.box(v - 0.6, 0, z + 1.95, 6.6, o * 0.624, 1.6, 2, "#10181d", 3));
  for (let l of [-1, 1]) i.box(v - 2.4, l * (o / 2 - 0.6), z + 0.75, 3.4, 1.9, 1.3, 0, "#e4e5e1");
  (i.box(v - 0.6, 0, z + 3.42, 8.2, o * 0.66, 0.2, 0, "#e4e5e1"), i.box(v, 0, z + 7, 0.6, 0.6, 8, 0, "#e4e5e1"));
  for (let [l, M] of [
    [6, 5],
    [8.4, 3.4],
  ])
    i.box(v, 0, z + l, 0.3, M, 0.3, 0, "#e4e5e1");
  let P = Math.min(t - 6.5, v + g + 3.4);
  (i.box(P, 0, (z + 2) / 2 - 3, 5, 9, z - 6, 0, "#e4e5e1"),
    i.hex(
      [
        [P - 2.6, -3.2, z - 7],
        [P + 2.6, -3.2, z - 7],
        [P + 2.6, 3.2, z - 7],
        [P - 2.6, 3.2, z - 7],
        [P - 1.9, -2.6, z + 3],
        [P + 2.3, -2.6, z + 3],
        [P + 2.3, 2.6, z + 3],
        [P - 1.9, 2.6, z + 3],
      ],
      1,
      "#e4e5e1",
    ),
    i.box(P + 0.2, 0, z + 3.3, 4, 5.1, 0.9, 5, "#17191b"));
  for (let l of [-1, 1])
    i.hex(
      [
        [v - 3.2, l * (d / 2 + 1) - 1.1, 5.6],
        [v + 3.2, l * (d / 2 + 1) - 1.1, 5.6],
        [v + 3.2, l * (d / 2 + 1) + 1.1, 5.6],
        [v - 3.2, l * (d / 2 + 1) + 1.1, 5.6],
        [v - 2.6, l * (d / 2 + 1) - 0.8, 8],
        [v + 2.6, l * (d / 2 + 1) - 0.8, 8],
        [v + 2.6, l * (d / 2 + 1) + 0.8, 8],
        [v - 2.6, l * (d / 2 + 1) + 0.8, 8],
      ],
      0,
      "#ee5f1c",
    );
  return i;
}
function Kt() {
  let t = new Y();
  (t.quad([-14, 0, -9], [852, 0, -9], [852, 0, 0], [-14, 0, 0], 5, "#8d877a"), t.box(419, 0.4, 0.12, 866, 0.8, 0.24, 5, "#b9b3a6"));
  for (let n = -6; n < 852; n += 12) t.box(n, -0.55, -1.6, 1.7, 1.1, 3.4, 5, "#17191b");
  for (let n = 0; n < 852; n += 24) t.box(n, 1.4, 0.4, 0.7, 0.6, 0.8, 0, "#e6ad1c");
  for (let n of [3, 33]) t.box(425, n, 0.05, 850, 0.16, 0.12, 5, "#5b5d5e");
  for (let n = 20; n < 850; n += 83)
    for (let e of [128, 456]) {
      (t.cyl([n, e, 0], [n, e, 31], 0.42, 0.2, 6, 0, "#9aa1a4", !1), t.box(n, e, 31.4, 3.6, 3.6, 0.5, 0, "#b4babc"));
      for (let i of [-1, 1]) for (let x of [-1, 1]) t.box(n + i * 1.4, e + x * 1.4, 31, 0.8, 0.8, 0.3, 3, "#fff0d0");
    }
  return t;
}
var jt = (t) => ((t = I(t)), t * t * (3 - 2 * t));
async function Ee(t) {
  return new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}
class Zt {
  constructor(t) {
    let o = new DataView(t.buffer, t.byteOffset),
      r = o.getUint32(0, !0),
      n = (this.M = JSON.parse(new TextDecoder().decode(t.subarray(4, 4 + r)))),
      e = 4 + r,
      i = () => {
        let f = 0,
          s = 0,
          h;
        do ((h = t[e++]), (f |= (h & 127) << s), (s += 7));
        while (h > 127);
        return f >>> 0;
      },
      x = () => {
        let f = i();
        return (f >>> 1) ^ -(f & 1);
      },
      a = n.ag.length,
      b = n.qc.length,
      R = n.yc.length;
    ((this.nA = a), (this.nQ = b), (this.nC = R), (this.T = n.T), (this.ch = []));
    for (let f = 0; f < (a + b + R) * 3; f++) {
      let s = i(),
        h = new Uint16Array(s),
        F = new Int32Array(s),
        v = 0;
      for (let d = 0; d < s; d++) h[d] = v += i();
      v = 0;
      for (let d = 0; d < s; d++) F[d] = v += x();
      this.ch.push({ t: h, v: F, k: 0, n: s });
    }
    let m = i();
    this.P = [0, 1, 2, 3].map((f) => {
      let s = f ? new Float32Array(m) : new Int16Array(m),
        h = 0;
      for (let F = 0; F < m; F++) ((h += x()), (s[F] = f ? h / 20 : h));
      return s;
    });
    let u = (this.nb = i());
    this.loc0 = new Uint16Array(u);
    {
      let f = 0;
      for (let s = 0; s < u; s++) this.loc0[s] = f += x();
    }
    ((this.kind = t.slice(e, e + u)), (e += u));
    let E = (this.nm = i());
    ((this.mt = new Uint32Array(E)), (this.mb = new Uint16Array(E)), (this.mp = new Uint16Array(E)), (this.mo = new Uint16Array(E)));
    {
      let f = 0;
      for (let s = 0; s < E; s++) this.mt[s] = f += i();
    }
    for (let f = 0; f < E; f++) this.mb[f] = i();
    {
      let f = 0;
      for (let s = 0; s < E; s++) this.mp[s] = f += x();
    }
    this.loc = Uint16Array.from(this.loc0);
    for (let f = 0; f < E; f++) ((this.mo[f] = this.loc[this.mb[f]]), (this.loc[this.mb[f]] = this.mp[f]));
    (this.loc.set(this.loc0),
      (this.cur = 0),
      (this.dirty = new Set()),
      (this.A = n.ag.map(() => ({ x: 0, y: 0, h: 0 }))),
      (this.Q = n.qc.map(() => ({ x: 0, y: 0, z: 0 }))),
      (this.C = n.yc.map(() => ({ x: 0, y: 0, z: 0 }))),
      (this.S = n.ships.map(() => null)),
      (this.trk = new Map()),
      n.ships.forEach((f) => {
        let [s, h, F, v] = f.t;
        ((f.a = s < 400 ? 125 : s), (f.m = h ?? s + 1800), (f.o = F ?? 1e9), (f.g = v ?? f.o + 1200), (f.off = 0));
      }));
    let y = n.ships,
      T = (f) => {
        for (let s = y[f].a; s < Math.min(y[f].m, this.T); s += 6) {
          let h = this.ship(f, s);
          if (h)
            for (let F = 0; F < y.length; F++) {
              let v = F !== f && this.ship(F, s);
              if (v && Math.min(h.x + y[f].l, v.x + y[F].l) - Math.max(h.x, v.x) > -12 && (y[f].b + y[F].b) / 2 - Math.abs(h.y - v.y) > -12)
                return !0;
            }
        }
        return !1;
      };
    y.map((f, s) => s)
      .sort((f, s) => y[s].a - y[f].a || y[f].x - y[s].x)
      .forEach((f) => {
        while (y[f].off < 300 && T(f)) y[f].off += 15;
        if (y[f].off >= 300) y[f].off = 0;
      });
  }
  at(t, o) {
    let r = this.ch[t],
      { t: n, n: e, k: i } = r;
    if (n[i] > o || (i + 64 < e && n[i + 64] < o)) {
      let x = 0,
        a = e - 1;
      while (x < a) {
        let b = (x + a + 1) >> 1;
        if (n[b] <= o) x = b;
        else a = b - 1;
      }
      i = x;
    } else while (i + 1 < e && n[i + 1] <= o) i++;
    if (((r.k = i), i + 1 >= e)) return r.v[e - 1];
    return r.v[i] + ((r.v[i + 1] - r.v[i]) * (o - n[i])) / (n[i + 1] - n[i]);
  }
  ship(t, o) {
    let r = this.M.ships[t],
      n = -(r.b / 2 + 3);
    if (o < r.a) return null;
    let e = this.M.tide,
      i = I(o / 600, 0, 35.99),
      x = i | 0,
      a = r.z + (e[x] + (e[x + 1] - e[x]) * (i - x)) / 100;
    if (o < r.m) {
      let m = r.m - r.a,
        u = o - r.a,
        E = -78 - r.b / 2 - r.off;
      return {
        st: 1,
        z: a,
        x: r.x + 3000 * Math.pow(1 - I(u / (0.62 * m)), 2),
        y: C(E - 380 * Math.pow(1 - I(u / (0.48 * m)), 1.3), n, jt((u / m - 0.58) / 0.42)),
      };
    }
    if (o < r.o) return { st: 3, z: a, x: r.x, y: n };
    let b = (o - r.o) / (r.g - r.o),
      R = Math.max(0, b - 0.35);
    if (b > 1.5) return null;
    return { st: 4, z: a, x: r.x + 2600 * R * R, y: C(n, -r.b / 2 - 100, jt(b / 0.5)) - 380 * jt((R - 0.3) / 0.5) };
  }
  seek(t) {
    let o = t * 10,
      r = this;
    while (r.cur < r.nm && r.mt[r.cur] <= o) {
      let n = r.mb[r.cur];
      ((r.loc[n] = r.mp[r.cur++]), r.dirty.add(n));
    }
    while (r.cur > 0 && r.mt[r.cur - 1] > o) {
      let n = r.mb[--r.cur];
      ((r.loc[n] = r.mo[r.cur]), r.dirty.add(n));
    }
  }
  truck(t, o) {
    let [r, n, e, i, x, a] = t,
      [b, R, m] = this.M.gate;
    if (o < r || o > i + 30) return null;
    let u = (T) => b + (T - (m + 1) / 2) * 7,
      E = R - 22,
      y = (T, f) => {
        let s = 0,
          h = [];
        for (let v = 1; v < T.length; v++) {
          let d = Math.hypot(T[v][0] - T[v - 1][0], T[v][1] - T[v - 1][1]);
          (h.push(d), (s += d));
        }
        let F = f * s;
        for (let v = 0; v < h.length; v++) {
          if (F <= h[v] || v === h.length - 1) {
            let d = h[v] ? Math.min(1, F / h[v]) : 0,
              g = T[v],
              U = T[v + 1];
            return { x: g[0] + (U[0] - g[0]) * d, y: g[1] + (U[1] - g[1]) * d, h: Math.atan2(U[1] - g[1], U[0] - g[0]) };
          }
          F -= h[v];
        }
      };
    if (o < n)
      return y(
        [
          [u(2), R + 8],
          [u(2), E],
          [x, E],
          [x, a],
        ],
        (o - r) / Math.max(20, n - r),
      );
    if (o < e) return { x, y: a, h: -Math.PI / 2 };
    return y(
      [
        [x, a],
        [x - 4, E + 8],
        [u(m), E + 8],
        [u(m) + 8, R + 30],
        [u(m) + 8, R + 120],
      ],
      Math.min(1, (o - e) / Math.max(30, i + 30 - e)),
    );
  }
  machines(t) {
    let o = Math.max(0, t) / this.M.dt,
      r = this.A,
      n = this.Q,
      e = this.C,
      i = 0;
    for (let x = 0; x < this.nA; x++)
      ((r[x].x = this.at(i++, o) / 10), (r[x].y = this.at(i++, o) / 10), (r[x].h = ((this.at(i++, o) / 10) * Math.PI) / 180));
    for (let x = 0; x < this.nQ; x++) ((n[x].x = this.at(i++, o) / 10), (n[x].y = this.at(i++, o) / 10), (n[x].z = this.at(i++, o) / 10));
    for (let x = 0; x < this.nC; x++) ((e[x].y = this.at(i++, o) / 10), (e[x].x = this.at(i++, o) / 10), (e[x].z = this.at(i++, o) / 10));
  }
  pose(t) {
    this.machines(t);
    for (let r = 0; r < this.S.length; r++) this.S[r] = this.ship(r, t);
    this.trk.clear();
    let o = this.M.trucks;
    for (let r = 0; r < o.length; r++) {
      let n = this.truck(o[r], t);
      if (n) this.trk.set(r, n);
    }
    this.seek(t);
  }
}
function ye(t) {
  return t.getContext("webgl2", { antialias: !1, alpha: !1, depth: !1, stencil: !1, powerPreference: "high-performance", failIfMajorPerformanceCaveat: !0, preserveDrawingBuffer: !1 });
}
function Ae(t, o, r) {
  let n = t.createProgram(),
    e = (b, R) => {
      let m = t.createShader(b);
      return (t.shaderSource(m, R), t.compileShader(m), t.attachShader(n, m), m);
    },
    i = e(t.VERTEX_SHADER, o),
    x = e(t.FRAGMENT_SHADER, r);
  if ((t.linkProgram(n), !t.getProgramParameter(n, t.LINK_STATUS)))
    throw Error(t.getShaderInfoLog(i) + t.getShaderInfoLog(x) + t.getProgramInfoLog(n));
  let a = {};
  for (let b = 0, R = t.getProgramParameter(n, t.ACTIVE_UNIFORMS); b < R; b++) {
    let m = t.getActiveUniform(n, b),
      u = m.name.replace("[0]", "");
    a[u] = t.getUniformLocation(n, m.name);
  }
  return { p: n, u: a };
}
var O = {
  mul(t, o) {
    let r = new Float32Array(16);
    for (let n = 0; n < 4; n++)
      for (let e = 0; e < 4; e++) r[n * 4 + e] = t[e] * o[n * 4] + t[4 + e] * o[n * 4 + 1] + t[8 + e] * o[n * 4 + 2] + t[12 + e] * o[n * 4 + 3];
    return r;
  },
  persp(t, o, r, n) {
    let e = 1 / Math.tan(t / 2),
      i = new Float32Array(16);
    return ((i[0] = e / o), (i[5] = e), (i[10] = (n + r) / (r - n)), (i[11] = -1), (i[14] = (2 * n * r) / (r - n)), i);
  },
  look(t, o) {
    let r = [o[0] - t[0], o[1] - t[1], o[2] - t[2]],
      n = Math.hypot(...r);
    r = r.map((a) => a / n);
    let e = [r[1], -r[0], 0];
    ((n = Math.hypot(...e) || 1), (e = e.map((a) => a / n)));
    let i = [e[1] * r[2] - e[2] * r[1], e[2] * r[0] - e[0] * r[2], e[0] * r[1] - e[1] * r[0]],
      x = (a) => -(a[0] * t[0] + a[1] * t[1] + a[2] * t[2]);
    return new Float32Array([e[0], i[0], -r[0], 0, e[1], i[1], -r[1], 0, e[2], i[2], -r[2], 0, x(e), x(i), -x(r), 1]);
  },
  ortho(t, o, r, n, e, i) {
    let x = new Float32Array(16);
    return (
      (x[0] = 2 / (o - t)),
      (x[5] = 2 / (n - r)),
      (x[10] = -2 / (i - e)),
      (x[12] = -(o + t) / (o - t)),
      (x[13] = -(n + r) / (n - r)),
      (x[14] = -(i + e) / (i - e)),
      (x[15] = 1),
      x
    );
  },
  inv(t) {
    let o = new Float32Array(16),
      r = t,
      n = [],
      [e, i, x, a, b, R, m, u, E, y, T, f, s, h, F, v] = r;
    ((n[0] = e * R - i * b),
      (n[1] = e * m - x * b),
      (n[2] = e * u - a * b),
      (n[3] = i * m - x * R),
      (n[4] = i * u - a * R),
      (n[5] = x * u - a * m),
      (n[6] = E * h - y * s),
      (n[7] = E * F - T * s),
      (n[8] = E * v - f * s),
      (n[9] = y * F - T * h),
      (n[10] = y * v - f * h),
      (n[11] = T * v - f * F));
    let d = 1 / (n[0] * n[11] - n[1] * n[10] + n[2] * n[9] + n[3] * n[8] - n[4] * n[7] + n[5] * n[6]);
    return (
      (o[0] = (R * n[11] - m * n[10] + u * n[9]) * d),
      (o[1] = (x * n[10] - i * n[11] - a * n[9]) * d),
      (o[2] = (h * n[5] - F * n[4] + v * n[3]) * d),
      (o[3] = (T * n[4] - y * n[5] - f * n[3]) * d),
      (o[4] = (m * n[8] - b * n[11] - u * n[7]) * d),
      (o[5] = (e * n[11] - x * n[8] + a * n[7]) * d),
      (o[6] = (F * n[2] - s * n[5] - v * n[1]) * d),
      (o[7] = (E * n[5] - T * n[2] + f * n[1]) * d),
      (o[8] = (b * n[10] - R * n[8] + u * n[6]) * d),
      (o[9] = (i * n[8] - e * n[10] - a * n[6]) * d),
      (o[10] = (s * n[4] - h * n[2] + v * n[0]) * d),
      (o[11] = (y * n[2] - E * n[4] - f * n[0]) * d),
      (o[12] = (R * n[7] - b * n[9] - m * n[6]) * d),
      (o[13] = (e * n[9] - i * n[7] + x * n[6]) * d),
      (o[14] = (h * n[1] - s * n[3] - F * n[0]) * d),
      (o[15] = (E * n[3] - y * n[1] + T * n[0]) * d),
      o
    );
  },
  unproj(t, o) {
    let r = (n) => t[n] * o[0] + t[4 + n] * o[1] + t[8 + n] * o[2] + t[12 + n],
      w = r(3);
    return [r(0) / w, r(1) / w, r(2) / w];
  },
  proj(t, o) {
    let r = t[0] * o[0] + t[4] * o[1] + t[8] * o[2] + t[12],
      n = t[1] * o[0] + t[5] * o[1] + t[9] * o[2] + t[13],
      e = t[3] * o[0] + t[7] * o[1] + t[11] * o[2] + t[15];
    return [r / e, n / e, e];
  },
};
var Et =
  `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
#define SOFT __SOFT__
#define BYHAND __HAND__
` +
  String.raw`
uniform vec3 uEye;uniform mat4 uSM;
#if BYHAND
uniform highp sampler2D uSh;
#else
uniform sampler2DShadow uSh;
#endif
uniform sampler2D uAO;uniform vec4 uShP;uniform float uT;
uniform vec3 SUN,SUNC;uniform float uG;
float sq(float a){return a*a;}
vec3 sky(vec3 d){float z=max(d.z,0.),s=max(dot(normalize(d.xy+1e-5),normalize(SUN.xy)),-1.),w=.5+.5*s,m=max(dot(d,SUN),0.);
  vec3 hz=mix(mix(vec3(.72,1.18,1.80),vec3(2.1,1.50,1.25),uG),mix(vec3(1.7,2.0,2.2),vec3(6.4,3.7,1.7),uG),w*w*w),mid=mix(mix(vec3(.30,.82,1.85),vec3(.72,.92,1.45),uG),mix(vec3(.75,1.3,2.1),vec3(2.2,1.7,1.4),uG),w*w*w),ze=mix(vec3(.08,.33,1.10),vec3(.16,.36,.92),uG);
  vec3 c=mix(hz,mid,smoothstep(0.,.16,z));c=mix(c,ze,smoothstep(.05,.6,z));return c+SUNC*vec3(.32,.25,.18)*(pow(m,18.)*.5+pow(m,300.)*3.);}
vec3 haze(vec3 d){float s=dot(normalize(d.xy+1e-5),normalize(SUN.xy)),w=.5+.5*s;return mix(mix(vec3(.74,1.10,1.58),vec3(1.75,1.32,1.16),uG),mix(vec3(1.6,1.72,1.8),vec3(4.0,2.5,1.4),uG),w*w*w);}
vec3 air(vec3 c,vec3 p){vec3 d=p-uEye;float l=length(d);vec3 e=exp(-l*vec3(.42,.56,.78)*.62e-4-sq(l*1.4e-4));return c*e+haze(d)*(1.-e);}
float sun(vec3 p,vec3 n){vec4 s=uSM*vec4(p+n*uShP.x,1.);vec3 q=s.xyz*.5+.5;if(any(lessThan(q.xy,vec2(.002)))||any(greaterThan(q.xy,vec2(.998))))return 1.;q.z-=uShP.y;
#if BYHAND
  vec2 u=q.xy*uShP.w-.5,f=fract(u);ivec2 i=ivec2(floor(u));vec4 d=vec4(texelFetch(uSh,i,0).r,texelFetch(uSh,i+ivec2(1,0),0).r,texelFetch(uSh,i+ivec2(0,1),0).r,texelFetch(uSh,i+ivec2(1,1),0).r);d=step(vec4(q.z),d);return mix(mix(d.x,d.y,f.x),mix(d.z,d.w,f.x),f.y);
#elif SOFT
  float r=uShP.z,k=0.;k+=texture(uSh,vec3(q.xy+r*vec2(.92,.38),q.z));k+=texture(uSh,vec3(q.xy+r*vec2(-.38,.92),q.z));k+=texture(uSh,vec3(q.xy+r*vec2(-.92,-.38),q.z));k+=texture(uSh,vec3(q.xy+r*vec2(.38,-.92),q.z));k+=texture(uSh,q);return k*.2;
#else
  return texture(uSh,q);
#endif
}
float open(vec3 p,vec3 n){vec2 u=(p.xy+n.xy*2.2-vec2(-140.,-90.))/vec2(1080.,560.);if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))return 1.;float h=texture(uAO,u).r*30.-3.;return 1.-.60*smoothstep(0.,8.5,h-p.z-n.z*.6);}
vec3 amb(vec3 n){return mix(vec3(.42,.35,.27)*.62,mix(vec3(.56,.70,.96),vec3(.46,.58,.86),uG)*1.02,n.z*.5+.5)+SUNC*vec3(.06,.055,.05)*max(0.,dot(n.xy,normalize(SUN.xy)))*.6;}
vec3 agx(vec3 c){mat3 A=mat3(.842479062,.0423282422,.0423756549,.0784336,.878468636,.0784336,.0792237451,.0791661274,.879142974);vec3 v=A*c;vec3 x=clamp((log2(max(v,1e-10))+12.47393)/16.5,0.,1.),x2=x*x,x4=x2*x2;v=max(15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232,0.);v=pow(v,vec3(1.32));float l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.30;mat3 B=mat3(1.196879,-.0528968518,-.0529716355,-.0980208811,1.1519031,-.09804345,-.0990297441,-.0989611768,1.15107367);return clamp(B*v,0.,1.);}
uniform float uRef;
vec4 fin(vec3 c){if(uRef>.5)return vec4(sqrt(clamp(c*.2,0.,1.)),1.);vec3 v=agx(c*mix(.70,.86,uG));v=mix(v,v*v*(3.-2.*v),.56);return vec4(v,1.);}
`;
var Pt =
    `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform mat4 uVP;vec3 turn(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}` +
    String.raw`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 iP;layout(location=3)in vec4 iC;layout(location=4)in vec4 iM;
uniform vec4 uFr[16];uniform float uOnly;out vec3 vW,vN,vL;flat out vec4 vC;flat out vec4 vM;
void main(){int f=int(iM.x+.5);if(f>15||(uOnly>.5&&f==0)){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 S=vec3(iM.y>.5?6.06:12.19,2.438,2.585);vL=aP*S;vec3 p=turn(vL,iP.w)+iP.xyz+uFr[f].xyz;vW=p;vN=turn(aN,iP.w);vC=iC;vM=vec4(S.x,iM.zw,0.);gl_Position=uVP*vec4(p,1.);}`,
  Re =
    Et +
    String.raw`
in vec3 vW,vN,vL;flat in vec4 vC;flat in vec4 vM;out vec4 o;
void main(){vec3 n=normalize(vN),a=pow(vC.rgb,vec3(2.2));vec3 l=vL,H=vec3(vM.x*.5,1.219,1.2925);float sd=vM.z,fw=length(fwidth(vL));
  vec3 e=H-abs(l);bool top=n.z>.5,end=!top&&e.x<.01;
  // corrugated steel, seen from near
  float near=1.-smoothstep(.05,.16,fw);vec3 g=n;
  if(!top){float u=end?l.y:l.x;float w=sin(u*22.6);float in1=step(.16,end?e.y:e.x)*step(.14,e.z);if(vM.y<.5||end){vec3 t=vec3(-n.y,n.x,0.);g=normalize(n+t*w*.55*near*in1);a*=1.-.10*near*in1*step(.0,w);}}
  else{float w=sin(l.x*15.);a*=1.-.06*near*step(0.,w);a=mix(a,vec3(dot(a,vec3(.33)))+.02,.16);}
  float ed=top?min(e.x,e.y):min(end?e.y:e.x,e.z);a*=mix(.58,1.,smoothstep(.0,.09+fw*1.1,ed));if(!top){float rb=sin((end?l.y:l.x)*6.6);a*=1.-.07*step(0.,rb)*(1.-near)*(1.-smoothstep(.25,.6,fw));}
  if(end&&l.x>0.&&near>0.){float b=abs(abs(l.y)-.62);a*=1.-.35*near*smoothstep(.05,.02,b);a*=1.-.6*near*smoothstep(.03,.01,abs(l.y));}
  a*=.9+.2*fract(sd*7.13);
  float ao=open(vW,n),sh=max(dot(g,SUN),0.);if(sh>0.)sh*=sun(vW,n);
  vec3 V=normalize(uEye-vW),h=normalize(V+SUN);vec3 c=a*(SUNC*sh+amb(n)*ao)+SUNC*sh*(.06*pow(max(dot(g,h),0.),28.)+.05*pow(1.-max(dot(V,n),0.),4.));
  o=fin(air(c,vW));if(uRef<.5)o.a*=vC.a;}`,
  _t =
    `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform mat4 uVP;vec3 turn(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}` +
    String.raw`
layout(location=0)in vec3 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 aC;layout(location=3)in vec4 iP;layout(location=4)in vec4 iS;layout(location=5)in vec4 iC;
out vec3 vW,vN,vC;flat out float vK;flat out float vA;
void main(){vec3 p=turn(aP*iS.xyz,iP.w)+iP.xyz;vW=p;vN=turn(aN.xyz/max(iS.xyz,vec3(.01)),iP.w);float k=floor(aC.a*255.+.5);vK=k;vA=iC.a;vec3 c=pow(aC.rgb,vec3(2.2));vC=k==1.||k==4.?pow(iC.rgb,vec3(2.2)):c;gl_Position=uVP*vec4(p,1.);}`,
  Me =
    Et +
    String.raw`
in vec3 vW,vN,vC;flat in float vK;flat in float vA;out vec4 o;
void main(){if(uRef>.5&&vW.z<-2.15)discard;vec3 n=normalize(vN),V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec3 a=vC;float f0=.04,gl=30.;
  if(vK==4.){float w=vW.z+2.2;if(w<1.25)a=vec3(.15,.035,.028);}
  if(vK==3.){o=fin(air(vC*1.6,vW));if(uRef<.5)o.a*=vA;return;}
  float ao=open(vW,n),sh=max(dot(n,SUN),0.);if(sh>0.)sh*=sun(vW,n);vec3 h=normalize(V+SUN);float fr=pow(1.-max(dot(V,n),0.),5.);
  vec3 c=a*(SUNC*sh+amb(n)*ao);
  if(vK==2.){vec3 r=reflect(-V,n);r.z=abs(r.z)+.02;c=a*amb(n)*.5+sky(r)*(.06+.8*fr)+SUNC*sh*2.*pow(max(dot(n,h),0.),200.);}
  else if(vK!=5.)c+=SUNC*sh*.10*pow(max(dot(n,h),0.),gl)+sky(reflect(-V,n))*fr*.10*ao;
  o=fin(air(c,vW));if(uRef<.5)o.a*=vA;}`,
  Jt = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
void main(){}`,
  $t = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
in vec3 vW;out vec4 o;void main(){o=vec4((vW.z+3.)/30.);}`,
  Te = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform sampler2D uA;uniform vec2 uD;in vec2 vU;out vec4 o;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)*.075);s+=k*texture(uA,vU+uD*float(i));w+=k;}o=s/w;}`,
  Nt = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
out vec2 vU;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vU=p;gl_Position=vec4(p*2.-1.,0.,1.);}`,
  Fe = String.raw`uniform sampler2D uMid,uFar,uPlate,uMidM,uFarM,uNz;uniform vec4 uMidR,uFarR;
vec2 photo(vec2 p){const vec2 A=vec2(5942.,2408.5),U=vec2(-.0123976,.9999231);return A+vec2(U.x*p.x+U.y*p.y,U.y*p.x-U.x*p.y)*.8;}
float wet(vec2 p,vec2 q){vec2 m=(q-uMidR.xy)/uMidR.zw,f=(q-uFarR.xy)/uFarR.zw;float km=texture(uMidM,m).r,kf=texture(uFarM,f).r;if(p.x>-14.&&p.x<1010.&&p.y>=0.&&p.y<470.)return 0.;if(p.x>2.&&p.x<852.&&p.y<0.&&p.y>-700.)return 1.;if(all(greaterThan(m,vec2(.004)))&&all(lessThan(m,vec2(.996))))return km;if(any(lessThan(f,vec2(0.)))||any(greaterThan(f,vec2(1.))))return q.y>3900.?1.:0.;return kf;}
`,
  te = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
layout(location=0)in vec2 aP;uniform mat4 uVP;uniform float uZ;uniform vec2 uC;out vec3 vW;void main(){vec2 p=aP*16000.+uC;vW=vec3(p,uZ);gl_Position=uVP*vec4(vW,1.);}`,
  we =
    Et +
    Fe +
    String.raw`
in vec3 vW;out vec4 o;
void main(){vec2 p=vW.xy,q=photo(p);float w=wet(p,q),fw=max(fwidth(w),.02),cov=1.-smoothstep(.5-fw*.7,.5+fw*.7,w);if(cov<.01)discard;
  vec2 m=(q-uMidR.xy)/uMidR.zw,f=(q-uFarR.xy)/uFarR.zw,t=(p-vec2(-120.,0.))/vec2(980.,470.);
  vec3 gr=vec3(.115,.108,.088);vec3 cf=texture(uFar,f,-.6).rgb,cm=texture(uMid,m,-.9).rgb,ct=texture(uPlate,t,-.5).rgb;
  vec2 ef=min(f,1.-f),em=min(m,1.-m),et=min(t,1.-t);float kf=smoothstep(0.,.03,min(ef.x,ef.y)),km=smoothstep(0.,.04,min(em.x,em.y)),kt=step(0.,t.y)*smoothstep(0.,.012,min(et.x,t.y>.5?et.y:1.));
  vec3 a=mix(gr,cf,kf);a=mix(a,cm,km);{float ap=smoothstep(30.,36.,p.y)*(1.-smoothstep(116.,122.,p.y));ct=mix(ct,textureLod(uPlate,t,5.).rgb,.50+.42*ap);}a=mix(a,ct,kt);
  float n1=texture(uNz,p*.021).r,n2=texture(uNz,p*.13+.3).r,n3=texture(uNz,vec2(p.x*.05,p.y*.006)).r;float d=distance(uEye,vW),nr=1.-smoothstep(120.,900.,d);a*=1.+((n1-.5)*.22+(n3-.5)*.22)*kt;
  if(kt>.5){float nn=1.-smoothstep(60.,420.,d);vec3 soft=texture(uPlate,t,3.2).rgb;a=mix(a,soft,.55*nn);float g=texture(uNz,p*.9).r*.6+texture(uNz,p*.31+.2).r*.4,tr=texture(uNz,vec2(p.x*.004,p.y*.11)).r;a*=1.+((g-.5)*.30-smoothstep(.55,.8,tr)*.16)*nn;
    vec2 fp=fwidth(p);vec2 j=abs(fract(p/vec2(8.,7.)+.5)-.5)*vec2(8.,7.);vec2 jw=vec2(.05)+fp;vec2 jl=(1.-smoothstep(vec2(0.),jw,j))*min(vec2(1.),.10/jw);a*=1.-.45*max(jl.x,jl.y)*nn;
    if(p.y>0.&&p.y<34.&&p.x>0.&&p.x<850.){float ly=abs(fract((p.y-10.)/5.)-.5)*5.,lw=.09+fp.y,on=step(fract(p.x/12.),.42);float k=(1.-smoothstep(lw*.6,lw,ly))*min(1.,.18/lw)*on*step(9.,p.y)*step(p.y,31.);a=mix(a,vec3(.62,.60,.54),k*.6*(1.-smoothstep(150.,650.,d)));}
    if(p.y>38.&&p.y<112.&&p.x>0.&&p.x<850.){float ly=abs(fract((p.y-42.)/12.)-.5)*12.,lw=.10+fp.y;ly=6.-ly;float on=step(fract(p.x/14.),.34);float k=(1.-smoothstep(lw*.6,lw,ly))*min(1.,.2/lw)*on;a=mix(a,vec3(.58,.56,.50),k*.42*(1.-smoothstep(120.,480.,d)));}}
  float L=dot(a,vec3(.2126,.7152,.0722));a=L+(a-L)*1.2;a=mix(a,vec3(L)*vec3(.92,1.,1.1),mix(.58,.34,kt))*mix(.84,1.,kt)*vec3(.93,1.,1.10);a=pow(a*1.9,vec3(1.18))*.56;
  vec3 n=vec3(0.,0.,1.);float ao=open(vW,n),s=SUN.z*sun(vW,n);
  vec3 c=a*(SUNC*s+amb(n)*ao);o=vec4(fin(air(c,vW)).rgb,cov);}`,
  Se =
    Et +
    Fe +
    String.raw`
in vec3 vW;out vec4 o;uniform sampler2D uWv;uniform vec4 uWk[8];uniform int uWN;uniform sampler2D uRx;uniform vec3 uRs;
vec2 wv(vec2 p){return texture(uWv,p).xy*2.-1.;}
float fleck(vec2 p,float k){float n=texture(uNz,p).r*.6+texture(uNz,p*2.7+.4).r*.4;return smoothstep(.60-.36*k,.78-.32*k,n)*min(1.,k*1.9);}
void wake(vec2 p,inout vec2 sl,inout float fo,inout float mi){for(int i=0;i<uWN;i++){vec4 a=uWk[i*2],b=uWk[i*2+1];vec2 r=p-a.xy;float u=-dot(r,a.zw),v=a.z*r.y-a.w*r.x,av=abs(v),len=b.x,hb=b.y,S=clamp(b.z/5.,0.,1.4),run=b.w;if(u<-40.||u>len+run||av>hb+50.+.36*max(u,0.))continue;
  float hw=hb*smoothstep(-.02,.17,u/len),gap=av-hw,x=u-len;vec2 fp=vec2(u,v);if(b.z<.2){float k=exp(-max(gap,0.)/5.)*smoothstep(-6.,10.,u)*smoothstep(len+6.,len-10.,u)*run;fo=max(fo,k*fleck(p*.021+uT*.008,k*.32)*.7);mi=max(mi,k*.6);continue;}
  if(u>-2.&&u<len+4.){float k=exp(-max(gap,0.)/(.8+3.*smoothstep(0.,.5,u/len)*(.4+S)))*min(1.,S*1.2);fo=max(fo,k*fleck(fp*vec2(.012,.05)+uT*.01,k));mi=max(mi,.6*k);}
  float e=.5+.30*max(u,0.),c=exp(-sq((gap-e)/(1.4+.05*max(u,0.))))*exp(-max(u,0.)/(60.+60.*S))*min(1.,S)*step(-2.,u);fo=max(fo,c*fleck(fp*vec2(.03,.045),c)*.9);mi=max(mi,c*.5);
  if(x>-4.){float xx=max(x,0.),W=hb*.62+1.3*sqrt(xx),core=exp(-sq(sq(av/W)))*smoothstep(-4.,3.,x)*smoothstep(run,run*.6,xx),k=core*exp(-xx/(50.+110.*S))*min(1.,.3+S),ed=exp(-sq((av-W*.92)/(1.4+.02*xx)))*exp(-xx/(60.+160.*S))*min(1.,S);k=max(k,.8*ed);fo=max(fo,k*fleck(fp*vec2(.011,.034),k));mi=max(mi,core*exp(-xx/(120.+320.*S))*min(1.,.4+S));sl*=1.-.6*core*exp(-xx/700.);}
  if(u>3.){float k0=9.81/max(b.z*b.z,6.),tt=av/u,q=exp(-sq((tt-.30)/.075))*exp(-u/600.)*min(1.,S)*smoothstep(3.,30.,u);sl+=vec2(-a.z*.8-a.w*sign(v),-a.w*.8+a.z*sign(v))*sin(k0*1.5*(u*.82+av*1.15))*.16*q/(1.+u*.004);}}}
uniform float uLow;void main(){if(uLow>.5){o=vec4(.05,.17,.21,0.);return;}vec2 p=vW.xy;vec3 Vd=vW-uEye;float d=length(Vd);vec3 V=Vd/d;
  mat2 R=mat2(.8,.6,-.6,.8);float f1=smoothstep(2600.,900.,d);vec2 s=wv(p/811.+uT*vec2(.0009,.0006))*.30+f1*(wv(p/143.+uT*vec2(.004,.0025))*.5+wv(R*p/47.+uT*vec2(-.011,.008))*.55*smoothstep(1500.,500.,d)+wv(p/17.-uT*vec2(.018,.022))*.5*smoothstep(1100.,200.,d)+wv(R*p/5.3+uT*vec2(.05,.03))*.35*smoothstep(260.,30.,d));
  float pat=texture(uNz,p*.0011+uT*.0006).r;s*=.085+.11*pat;float fo=0.,mi=0.;wake(p,s,fo,mi);fo*=1.-smoothstep(700.,1900.,d);
  vec3 n=normalize(vec3(-s,1.));if(dot(n,V)>-.02)n=normalize(n-V*(dot(n,V)+.02));
  float al=.07+.10*smoothstep(150.,3500.,d),F=.02+.98*pow(1.-clamp(-dot(n,V),0.,1.),5.)*.85;vec3 r=reflect(V,n);r.z=abs(r.z)+.01;
  vec3 up=vec3(0.,0.,1.);float sh=sun(vW,up),ao=mix(.45,1.,open(vW,up));
  vec3 li=SUNC*SUN.z*sh+amb(up)*ao;
  vec3 body=mix(vec3(.0075,.040,.050),vec3(.010,.052,.056),pat);body=mix(body,vec3(.05,.115,.115),mi*.7);
  vec3 c=body*li*(1.-F);vec3 rf=sky(normalize(r));if(uRs.z>0.){vec2 ru=gl_FragCoord.xy/uRs.xy+vec2(n.x*.30+n.y*.1,n.y*.5)*vec2(.34,.62)*min(1.,260./d);vec2 rk=vec2(.0,.010)*min(1.,300./d);vec4 q=(texture(uRx,ru)*2.+texture(uRx,ru+rk)+texture(uRx,ru-rk)+texture(uRx,ru+rk*2.1)+texture(uRx,ru-rk*2.1))/6.;if(q.a>0.)q.rgb/=q.a;rf=mix(rf,q.rgb*q.rgb*5.,q.a);}c+=rf*F*ao;
  vec3 h=normalize(SUN-V);float nh=max(dot(n,h),0.),a2=al*al,D=a2/(3.1416*sq(nh*nh*(a2*1.-1.)+1.));a2=al*al*al*al;D=a2/(3.1416*sq(nh*nh*(a2-1.)+1.));float Fh=.02+.98*pow(1.-max(dot(-V,h),0.),5.);
  c+=SUNC*sh*min(D*Fh*.35,9.);
  c=mix(c,li*.36,fo*.85);o=vec4(fin(air(c,vW)).rgb,0.);}`,
  ge = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform mat4 uIV;out vec3 vD;uniform vec3 uEye;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;vec4 w=uIV*vec4(p,1.,1.);vD=w.xyz/w.w-uEye;gl_Position=vec4(p,1.,1.);}`,
  De =
    Et +
    String.raw`
in vec3 vD;out vec4 o;uniform sampler2D uNz;
void main(){vec3 d=normalize(vD);vec3 c=sky(d);if(d.z>0.01){vec2 q=d.xy/(d.z+.10);float k=texture(uNz,q*vec2(.021,.035)+uT*.0003).r*.55+texture(uNz,q*vec2(.06,.13)+.2).r*.3+texture(uNz,q*vec2(.2,.31)).r*.15;float g=pow(max(dot(d,SUN),0.),6.);c=mix(c,mix(mix(vec3(2.3,2.35,2.4),vec3(2.4,2.05,1.9),uG),vec3(4.6,3.4,2.3),g),smoothstep(.50,.82,k)*.6*smoothstep(.02,.16,d.z));}float z=d.z;c=mix(haze(d),c,smoothstep(-.01,.09,z));o=vec4(fin(c).rgb,0.);}`,
  Ue = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform sampler2D uA;uniform vec2 uD;in vec2 vU;out vec4 o;void main(){o=.25*(texture(uA,vU+uD*vec2(1.,1.))+texture(uA,vU+uD*vec2(-1.,1.))+texture(uA,vU+uD*vec2(1.,-1.))+texture(uA,vU+uD*vec2(-1.,-1.)));}`,
  Pe =
    `#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
` +
    String.raw`
uniform sampler2D uA,uB,uG;uniform mat4 uIV;uniform vec3 uEye;uniform vec4 uF;uniform float uFade,uX;in vec2 vU;out vec4 o;
void main(){vec3 c=texture(uA,vU).rgb;
  if(uF.w>0.){vec2 p=vU*2.-1.;vec4 w=uIV*vec4(p,1.,1.);vec3 d=normalize(w.xyz/w.w-uEye);float t=d.z<-.0005?min((uEye.z-4.)/-d.z,30000.):30000.;float k=abs(1./uF.x-1./t)*uF.x;k=smoothstep(uF.y,uF.z,t>uF.x?k*.8:k*.5)*uF.w;
    vec3 b=texture(uB,vU).rgb;c=mix(c,b,k);vec3 g=texture(uG,vU).rgb;c+=max(g-.52,0.)*.30*vec3(1.,.86,.66);}
  if(uX>0.){float a=smoothstep(.3,1.,texture(uA,vU).a),l=dot(c,vec3(.2126,.7152,.0722)),g=max(max(texture(uB,vU).a,texture(uG,vU).a*.8)-.08,0.);
    vec3 k=mix(vec3(.018,.040,.062),vec3(.20,.33,.41),l*(.55+.45*l))+(1.-a)*g*vec3(.05,.10,.13);c=mix(c,mix(k,min(c*1.12+.02,1.),a),uX);}
  vec2 q=vU-.5;c*=1.-dot(q,q)*.42;float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)/170.;
  o=vec4(mix(mix(vec3(.93,.78,.62),vec3(.03,.07,.10),uX),c,uFade),1.);}`;
var { clamp: yt, mix: tt } = Qt,
  ee = (t) => [parseInt(t.slice(1, 3), 16), parseInt(t.slice(3, 5), 16), parseInt(t.slice(5, 7), 16)];
function Ze(t) {
  let o = (tt(46, 30, t) * Math.PI) / 180,
    r = (tt(-112, -62, t) * Math.PI) / 180,
    n = yt((30 - (o * 180) / Math.PI) / 17),
    e = n * n * (3 - 2 * n);
  return { d: [Math.cos(o) * Math.cos(r), Math.cos(o) * Math.sin(r), Math.sin(o)], c: [tt(6, 7.2, e), tt(4.95, 4.25, e), tt(3.65, 2, e)], g: e };
}
function zt(t) {
  return (
    (t >>>= 0),
    () => {
      t = (t + 1831565813) >>> 0;
      let o = t;
      return ((o = Math.imul(o ^ (o >>> 15), o | 1)), (o ^= o + Math.imul(o ^ (o >>> 7), o | 61)), ((o ^ (o >>> 14)) >>> 0) / 4294967296);
    }
  );
}
var _e = [
    ["#9c2129", 15],
    ["#c03a2c", 9],
    ["#d8632c", 6],
    ["#1d4a97", 12],
    ["#2c6bc0", 9],
    ["#1b3362", 6],
    ["#4d92c8", 4],
    ["#2c8a53", 9],
    ["#4ea36a", 4],
    ["#99a0a5", 7],
    ["#d9dad6", 10],
    ["#e39c3c", 4],
    ["#dab63c", 2],
  ].flatMap(([t, o]) => Array(o).fill(ee(t))),
  Je = ["#1d2f45", "#27303c", "#1f4450", "#2b2f3a"].map(ee),
  $e = ["#d8d9d5", "#8d8a84", "#5b6166", "#b9b4a8", "#e6e6e2", "#3d4347"].map(ee),
  j = [255, 255, 255];
class oe {
  constructor(t, o, r, n, e, i) {
    ((this.roofs = i), (this.gl = t), (this.day = o), (this.tier = e));
    let x = (m) => m.replaceAll("__SOFT__", e.soft ? "1" : "0").replaceAll("__HAND__", e.byhand ? "1" : "0"),
      a = (this.pr = {});
    for (let [m, u, E] of [
      ["box", Pt, Re],
      ["mesh", _t, Me],
      ["boxD", Pt, Jt],
      ["meshD", _t, Jt],
      ["boxT", Pt, $t],
      ["meshT", _t, $t],
      ["blur", Nt, Te],
      ["down", Nt, Ue],
      ["land", te, we],
      ["water", te, Se],
      ["sky", ge, De],
      ["post", Nt, Pe],
    ])
      a[m] = Ae(t, x(u), x(E));
    ((this.TX = n), (this.aniso = t.getExtension("EXT_texture_filter_anisotropic")), (this.tex = {}));
    let b = (m, u) => {
      let E = t.createTexture();
      if ((t.bindTexture(t.TEXTURE_2D, E), u === "rgb")) t.texImage2D(t.TEXTURE_2D, 0, t.SRGB8_ALPHA8, t.RGBA, t.UNSIGNED_BYTE, r[m]);
      else t.texImage2D(t.TEXTURE_2D, 0, t.R8, t.RED, t.UNSIGNED_BYTE, r[m]);
      if (
        (t.generateMipmap(t.TEXTURE_2D),
        t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR_MIPMAP_LINEAR),
        t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE),
        t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE),
        this.aniso && u === "rgb")
      )
        t.texParameteri(t.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, e.phone ? 4 : 8);
      this.tex[m] = E;
    };
    (b("mid", "rgb"), b("far", "rgb"), b("plate", "rgb"), b("midm"), b("farm"), this.noise(), this.boxes(), this.meshes(), this.maps());
    let R = t.createBuffer();
    ((this.plane = t.createVertexArray()),
      t.bindVertexArray(this.plane),
      t.bindBuffer(t.ARRAY_BUFFER, R),
      t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), t.STATIC_DRAW),
      t.enableVertexAttribArray(0),
      t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0),
      (this.none = t.createVertexArray()),
      t.bindVertexArray(null),
      (this.n = 0),
      (this.wk = new Float32Array(32)),
      (this.wn = 0),
      (this.fr = new Float32Array(64)),
      (this.aoAge = 1e9));
    ((this.xr = new Xray(t)), (this.xm = 0), (this.allDirty = !0), (this.hl = { on: !1, Q: new Set(), A: new Set(), C: new Set(), T: new Set() }));
  }
  noise() {
    let t = this.gl,
      r = zt(7),
      n = (E, y, T, f) => {
        let s = t.createTexture();
        if (
          (t.bindTexture(t.TEXTURE_2D, s),
          t.pixelStorei(t.UNPACK_ALIGNMENT, 1),
          t.texImage2D(t.TEXTURE_2D, 0, y, 256, 256, 0, T, t.UNSIGNED_BYTE, f),
          t.generateMipmap(t.TEXTURE_2D),
          t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR_MIPMAP_LINEAR),
          this.aniso)
        )
          t.texParameteri(t.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
        this.tex[E] = s;
      },
      e = new Float32Array(65536);
    for (let E = 0, y = 8, T = 0.5; E < 5; E++, y *= 2, T *= 0.55) {
      let f = Float32Array.from({ length: y * y }, r);
      for (let s = 0; s < 256; s++)
        for (let h = 0; h < 256; h++) {
          let F = (h * y) / 256,
            v = (s * y) / 256,
            d = F | 0,
            g = v | 0,
            U = F - d,
            B = v - g,
            z = U * U * (3 - 2 * U),
            P = B * B * (3 - 2 * B),
            l = (M, w) => f[(w % y) * y + (M % y)];
          e[s * 256 + h] += T * tt(tt(l(d, g), l(d + 1, g), z), tt(l(d, g + 1), l(d + 1, g + 1), z), P);
        }
    }
    let i = 1e9,
      x = -1e9;
    for (let E of e) {
      if (E < i) i = E;
      if (E > x) x = E;
    }
    n(
      "nz",
      t.R8,
      t.RED,
      Uint8Array.from(e, (E) => ((E - i) / (x - i)) * 255),
    );
    let a = [];
    for (let E = 0; E < 30; E++) {
      let y = 0.6 + (r() - 0.5) * 2.6,
        T = 2 + Math.pow(r(), 1.4) * 17,
        f = Math.round(Math.cos(y) * T),
        s = Math.round(Math.sin(y) * T);
      if (!f && !s) continue;
      let h = Math.hypot(f, s);
      a.push([(f * 2 * Math.PI) / 256, (s * 2 * Math.PI) / 256, r() * 6.28, f / h / Math.pow(h, 0.55), s / h / Math.pow(h, 0.55)]);
    }
    let b = new Float32Array(65536),
      R = new Float32Array(65536),
      m = 0;
    for (let E = 0; E < 256; E++)
      for (let y = 0; y < 256; y++) {
        let T = 0,
          f = 0;
        for (let s of a) {
          let h = Math.cos(s[0] * y + s[1] * E + s[2]);
          ((T += h * s[3]), (f += h * s[4]));
        }
        ((b[E * 256 + y] = T), (R[E * 256 + y] = f), (m = Math.max(m, Math.abs(T), Math.abs(f))));
      }
    let u = new Uint8Array(131072);
    for (let E = 0; E < 65536; E++) ((u[E * 2] = 127.5 + (b[E] / m) * 127), (u[E * 2 + 1] = 127.5 + (R[E] / m) * 127));
    n("wv", t.RG8, t.RG, u);
  }
  boxes() {
    let t = this.gl,
      o = this.day,
      r = zt(3),
      n = [],
      e = zt(11);
    this.fillC = [];
    for (let [s, h, F] of [
      [-88, 161, 330],
      [-52.8, 161, 375],
      [-17.6, 161, 400],
      [404.8, 161, 240],
      [440, 161, 240],
      [475.2, 161, 240],
    ]) {
      if (o.M.blocks.some((v) => Math.abs(v[0] - s) < 8 && v[1] < F)) continue;
      for (let v = h + 6.5; v < F; v += 13)
        for (let d = 0; d < 10; d++) {
          let g = e() < 0.2 ? 0 : Math.floor(e() * 4.4);
          for (let U = 0; U < g; U++) n.push([s + 5.1 + (d + 0.5) * 2.5, v, (U + 0.5) * 2.59 + 0.05]);
        }
      this.fillC.push([s + 17.6, h - 14], [s + 17.6, h + (F - h) * (0.5 + 0.5 * e())]);
    }
    let i = (this.nBox = o.nb + n.length);
    ((this.bf = new Float32Array(i * 6)),
      (this.bu = new Uint8Array(this.bf.buffer)),
      (this.col = new Uint8Array(o.nb * 4)),
      (this.carried = new Map()));
    let x = (s, h) => {
      let F = _e[(r() * _e.length) | 0],
        v = F[0] * 0.3 + F[1] * 0.55 + F[2] * 0.15,
        d = F.map((U) => tt(v, U, 0.8)),
        g = 0.8 + 0.16 * r();
      for (let U = 0; U < 3; U++) this.bu[s * 24 + 16 + U] = Math.min(255, d[U] * g);
      this.bu[s * 24 + 19] = 0;
    };
    for (let s = 0; s < o.nb; s++) {
      let h = o.kind[s];
      (x(s, h >> 2), (this.bu[s * 24 + 21] = h & 1), (this.bu[s * 24 + 22] = (h >> 1) & 1), (this.bu[s * 24 + 23] = r() * 255), this.put(s));
    }
    n.forEach((s, h) => {
      let F = o.nb + h;
      (x(F, 0), this.bf.set([...s, Math.PI / 2], F * 6), (this.bu[F * 24 + 22] = h % 9 === 0 ? 1 : 0), (this.bu[F * 24 + 23] = r() * 255));
    });
    let a = [],
      b = [],
      R = (s, h, F, v, d) => {
        let g = a.length / 3;
        for (let U of [s, h, F, v]) (a.push(...U), b.push(...d));
        m.push(g, g + 1, g + 2, g, g + 2, g + 3);
      },
      m = [],
      u = 0.5;
    (R([-u, -u, u], [u, -u, u], [u, u, u], [-u, u, u], [0, 0, 1]),
      R([-u, -u, -u], [u, -u, -u], [u, -u, u], [-u, -u, u], [0, -1, 0]),
      R([u, -u, -u], [u, u, -u], [u, u, u], [u, -u, u], [1, 0, 0]),
      R([u, u, -u], [-u, u, -u], [-u, u, u], [u, u, u], [0, 1, 0]),
      R([-u, u, -u], [-u, -u, -u], [-u, -u, u], [-u, u, u], [-1, 0, 0]),
      (this.nTop = 30));
    let E = t.createBuffer();
    (t.bindBuffer(t.ARRAY_BUFFER, E), t.bufferData(t.ARRAY_BUFFER, new Float32Array([...a, ...b]), t.STATIC_DRAW));
    let y = a.length * 4,
      T = t.createBuffer(),
      f = (s) => {
        let h = t.createVertexArray();
        (t.bindVertexArray(h),
          t.bindBuffer(t.ARRAY_BUFFER, E),
          t.enableVertexAttribArray(0),
          t.vertexAttribPointer(0, 3, t.FLOAT, !1, 0, 0),
          t.enableVertexAttribArray(1),
          t.vertexAttribPointer(1, 3, t.FLOAT, !1, 0, y),
          t.bindBuffer(t.ARRAY_BUFFER, s),
          t.enableVertexAttribArray(2),
          t.vertexAttribPointer(2, 4, t.FLOAT, !1, 24, 0),
          t.enableVertexAttribArray(3),
          t.vertexAttribPointer(3, 4, t.UNSIGNED_BYTE, !0, 24, 16),
          t.enableVertexAttribArray(4),
          t.vertexAttribPointer(4, 4, t.UNSIGNED_BYTE, !1, 24, 20));
        for (let F of [2, 3, 4]) t.vertexAttribDivisor(F, 1);
        return (t.bindBuffer(t.ELEMENT_ARRAY_BUFFER, T), h);
      };
    ((this.bb = t.createBuffer()),
      t.bindBuffer(t.ARRAY_BUFFER, this.bb),
      t.bufferData(t.ARRAY_BUFFER, this.bf, t.DYNAMIC_DRAW),
      (this.bv = f(this.bb)),
      t.bufferData(t.ELEMENT_ARRAY_BUFFER, new Uint16Array(m), t.STATIC_DRAW),
      (this.cf = new Float32Array(7200)),
      (this.cu = new Uint8Array(this.cf.buffer)),
      (this.cb = t.createBuffer()),
      t.bindBuffer(t.ARRAY_BUFFER, this.cb),
      t.bufferData(t.ARRAY_BUFFER, this.cf.byteLength, t.DYNAMIC_DRAW),
      (this.cv = f(this.cb)),
      t.bindVertexArray(null));
  }
  put(t) {
    let o = this.day,
      r = o.loc[t],
      n = o.P[0][r],
      e = t * 6,
      i = this.bu[t * 24 + 23];
    if (n <= 15)
      ((this.bf[e] = o.P[1][r]),
        (this.bf[e + 1] = o.P[2][r]),
        (this.bf[e + 2] = o.P[3][r]),
        (this.bf[e + 3] = (n === 0 ? Math.PI / 2 : 0) + (i & 1 ? Math.PI : 0)),
        (this.bu[t * 24 + 20] = n),
        this.carried.delete(t));
    else if (((this.bu[t * 24 + 20] = 255), n === 255)) this.carried.delete(t);
    else this.carried.set(t, n);
  }
  meshes() {
    let t = this.gl,
      o = this.day,
      { M: r, nA: n } = o,
      e = r.covers.length,
      i = (T) => [T.l, T.b, T.n, T.r, T.h].join(),
      x = new Map();
    r.ships.forEach((T, f) => {
      let s = i(T);
      if (!x.has(s)) x.set(s, []);
      x.get(s).push(f);
    });
    let a = this.fillC.length,
      b = [
        ["quay", Kt(), 1],
        ["qcA", gt(1), o.nQ],
        ["qcB", gt(0), o.nQ],
        ["trolley", qt(), o.nQ],
        ["spreader", Wt(), o.nQ + o.nC],
        ["rope", Vt(), (o.nQ + o.nC) * 4],
        ["ycS", Dt(1), o.nC + a],
        ["ycO", Dt(0), o.nC],
        ["ytrolley", Ot(), o.nC],
        ["agvK", Ut(1), n],
        ["agvV", Ut(0), n],
        ["~agvK", "agvK", n * 4],
        ["~agvV", "agvV", n * 4],
        ["~trolley", "trolley", o.nQ * 4],
        ["~spreader", "spreader", (o.nQ + o.nC) * 4],
        ["truck", Ht(), 120],
        ["cover", Xt(), Math.max(1, e)],
      ];
    ((this.hullOf = []),
      [...x].forEach(([T, f], s) => {
        let h = r.ships[f[0]];
        (b.push(["hull" + s, Yt(h.l, h.b, h.n, h.r, h.h), f.length]), f.forEach((F) => (this.hullOf[F] = "hull" + s)));
      }),
      b.push(["roof", Gt(), this.roofs.length]));
    let R = 0;
    this.B = {};
    let m = [],
      u = 0;
    for (let [T, f, s] of b) {
      if (typeof f === "string") {
        ((this.B[T] = { ...this.B[f], max: s, at: R, n: 0 }), (R += s));
        continue;
      }
      let h = f.pack();
      ((this.B[T] = { verts: f.n, first: u, max: s, at: R, n: 0 }), (R += s), m.push(h), (u += f.n));
    }
    ((this.mf = new Float32Array(R * 8)),
      (this.mu = new Uint8Array(this.mf.buffer)),
      (this.mi = t.createBuffer()),
      t.bindBuffer(t.ARRAY_BUFFER, this.mi),
      t.bufferData(t.ARRAY_BUFFER, this.mf.byteLength, t.DYNAMIC_DRAW),
      (this.dyn = this.B.roof.at * 8));
    {
      let T = zt(5);
      for (let f of this.roofs) {
        if (Math.hypot(f[0] - 400, f[1] - 200) < 1500) continue;
        let s = Math.hypot(f[0] - 400, f[1] - 200) > 1300,
          h = f[5] * (s ? 0.8 + 1.1 * Math.pow(T(), 3) : 1);
        this.add(
          "roof",
          f[0],
          f[1],
          0,
          f[4],
          ((F) => [f[6] * 0.35 + F, f[7] * 0.35 + F, f[8] * 0.35 + F * 1.04])(((f[6] + f[7] + f[8]) / 3) * 0.4),
          f[2],
          f[3],
          h,
          0,
        );
      }
      t.bufferSubData(t.ARRAY_BUFFER, 0, this.mf);
    }
    let E = t.createBuffer();
    t.bindBuffer(t.ARRAY_BUFFER, E);
    let y = new Uint8Array(u * 20);
    {
      let T = 0;
      for (let f of m) (y.set(f, T), (T += f.length));
    }
    t.bufferData(t.ARRAY_BUFFER, y, t.STATIC_DRAW);
    for (let T of Object.values(this.B)) {
      ((T.v = t.createVertexArray()),
        t.bindVertexArray(T.v),
        t.bindBuffer(t.ARRAY_BUFFER, E),
        t.enableVertexAttribArray(0),
        t.vertexAttribPointer(0, 3, t.FLOAT, !1, 20, 0),
        t.enableVertexAttribArray(1),
        t.vertexAttribPointer(1, 4, t.BYTE, !0, 20, 12),
        t.enableVertexAttribArray(2),
        t.vertexAttribPointer(2, 4, t.UNSIGNED_BYTE, !0, 20, 16),
        t.bindBuffer(t.ARRAY_BUFFER, this.mi));
      let f = T.at * 32;
      (t.enableVertexAttribArray(3),
        t.vertexAttribPointer(3, 4, t.FLOAT, !1, 32, f),
        t.enableVertexAttribArray(4),
        t.vertexAttribPointer(4, 3, t.FLOAT, !1, 32, f + 16),
        t.enableVertexAttribArray(5),
        t.vertexAttribPointer(5, 4, t.UNSIGNED_BYTE, !0, 32, f + 28));
      for (let s of [3, 4, 5]) t.vertexAttribDivisor(s, 1);
    }
    t.bindVertexArray(null);
  }
  add(t, o, r, n, e = 0, i = j, x = 1, a = 1, b = 1, R = 255) {
    let m = this.B[t];
    if (m.n >= m.max) return;
    let u = m.at + m.n++,
      E = this.mf,
      y = u * 8;
    ((E[y] = o), (E[y + 1] = r), (E[y + 2] = n), (E[y + 3] = e), (E[y + 4] = x), (E[y + 5] = a), (E[y + 6] = b));
    let T = this.mu,
      f = u * 32 + 28;
    ((T[f] = i[0]), (T[f + 1] = i[1]), (T[f + 2] = i[2]), (T[f + 3] = R));
  }
  stand(t, o, r = 0) {
    let n = this.gl,
      e = this.day,
      i = e.M;
    e.pose(t);
    for (let s in this.B) if (s !== "roof") this.B[s].n = 0;
    this.add("quay", 0, 0, 0, 0, j, 1, 1, 1, 0);
    let x = new Map();
    for (let s of e.dirty) this.put(s);
    for (let [s, h] of this.carried) if (h >= 200 && h < 400) x.set(h, s);
    let a = (s) => {
      let h = x.get(s);
      return h !== void 0 && this.bu[h * 24 + 21] ? 0.5 : 1;
    };
    if (e.dirty.size || this.allDirty) {
      if ((n.bindBuffer(n.ARRAY_BUFFER, this.bb), e.dirty.size > 60 || this.allDirty)) n.bufferSubData(n.ARRAY_BUFFER, 0, this.bf);
      else for (let s of e.dirty) n.bufferSubData(n.ARRAY_BUFFER, s * 24, this.bf, s * 6, 6);
      if (e.dirty.size > 400) this.aoAge = 1e9;
      (e.dirty.clear(), (this.allDirty = !1));
    }
    let H = this.hl,
      lit = (s, h) => (!H.on || H[s].has(h) ? 255 : s === "A" || s === "T" ? 0 : 70);
    let b = Math.max(0.08, o * 0.00045),
      R = this.fr;
    (R.fill(0),
      e.S.forEach((s, h) => {
        let F = (h + 1) * 4;
        if (!s) {
          R[F + 2] = -5000;
          return;
        }
        ((R[F] = s.x), (R[F + 1] = s.y), (R[F + 2] = s.z));
        let v = i.ships[h];
        this.add(this.hullOf[h], s.x, s.y, s.z, 0, Je[(v.c + (h % 4 === 3 ? 3 : 0)) % 4], 1, 1, 1, 0);
      }),
      e.Q.forEach((s, h) => {
        (this.add(i.qc[h] ? "qcB" : "qcA", s.x, 0, 0, 0, j, 1, 1, 1, lit("Q", h)), this.add("trolley", s.x, s.y, 0, 0, j, 1, 1, 1, lit("Q", h)));
        let F = a(200 + h);
        this.add("spreader", s.x, s.y, s.z, 0, j, F, 1, 1, lit("Q", h));
        let v = s.z + 1.3;
        for (let [d, g] of [
          [-1.3, -0.6],
          [1.3, -0.6],
          [-1.3, 0.6],
          [1.3, 0.6],
        ])
          this.add("rope", s.x + d, s.y + g, v, 0, j, b, b, Math.max(0.1, 42 - v), lit("Q", h));
      }),
      e.C.forEach((s, h) => {
        let [F, v] = i.yc[h];
        (this.add(v ? "ycO" : "ycS", F, s.y, 0, 0, j, 1, 1, 1, lit("C", h)),
          this.add("ytrolley", s.x, s.y, 0, 0, j, 1, 1, 1, lit("C", h)),
          this.add("spreader", s.x, s.y, s.z, Math.PI / 2, j, a(300 + h), 1, 1, lit("C", h)));
        let d = s.z + 1.3;
        for (let [g, U] of [
          [-0.6, -1.3],
          [0.6, -1.3],
          [-0.6, 1.3],
          [0.6, 1.3],
        ])
          this.add("rope", s.x + g, s.y + U, d, 0, j, b * 1.15, b * 1.15, Math.max(0.1, 21 - d), lit("C", h));
      }));
    for (let [s, h] of this.fillC) this.add("ycS", s, h, 0, 0, j, 1, 1, 1, 0);
    e.A.forEach((s, h) => this.add(i.ag[h] ? "agvV" : "agvK", s.x, s.y, 0, s.h, j, 1, 1, 1, lit("A", h)));
    for (let [s, h] of e.trk) this.add("truck", h.x, h.y, 0, h.h, $e[s % 6], 1, 1, 1, lit("T", s));
    for (let s of i.covers) {
      let h = s[4],
        F = null;
      for (let d of h)
        if (d[0] <= t) F = d;
        else break;
      let v = F ? F[1] : "H";
      if (v === "H" || v === "O") {
        let d = v === "H" ? s[0] : F[2][0],
          g = e.S[d];
        if (!g) continue;
        let U = v === "H" ? s[1] : F[2][1],
          B = v === "H" ? s[2] : F[2][2];
        this.add("cover", g.x + U, g.y + B, g.z + (v === "H" ? 0.5 : 1.5), 0, j, 1, s[3], 1, 0);
      } else if (v === "G") this.add("cover", F[2][0], F[2][1], 0.5, 0, j, 1, s[3], 1, 0);
      else {
        let d = e.Q[F[2]];
        if (d) this.add("cover", d.x, d.y, d.z - 0.5, 0, j, 1, s[3], 1, 0);
      }
    }
    let m = 0,
      u = this.cf,
      E = this.cu,
      y = (s, h, F, v, d, g) => {
        if (m >= 1200) return;
        ((u[m * 6] = h), (u[m * 6 + 1] = F), (u[m * 6 + 2] = v), (u[m * 6 + 3] = d));
        for (let U = 16; U < 24; U++) E[m * 24 + U] = this.bu[s * 24 + U];
        ((E[m * 24 + 20] = 0), (E[m * 24 + 19] = g === 255 ? this.bu[s * 24 + 19] : g), m++);
      },
      T = (s, h) => Math.abs(s.x - h.x) + Math.abs(s.y - h.y) + Math.abs((s.z ?? 0) - (h.z ?? 0)) > 1.2,
      f = (s, h) => {
        for (let [F, v] of this.carried)
          if (v < 200) {
            let d = e.A[v - 100];
            if (!h || T(h.A[v - 100], d)) y(F, d.x, d.y, 3.055, d.h, s);
          } else if (v < 300) {
            let d = e.Q[v - 200];
            if (!h || T(h.Q[v - 200], d)) y(F, d.x, d.y, d.z - 1.295, 0, s);
          } else if (v < 400) {
            let d = e.C[v - 300];
            if (!h || T(h.C[v - 300], d)) y(F, d.x, d.y, d.z - 1.295, Math.PI / 2, s);
          } else if (!h) {
            let d = e.trk.get(v - 1000);
            if (d) y(F, d.x - Math.cos(d.h), d.y - Math.sin(d.h), 2.815, d.h, s);
          }
      };
    if ((f(255, null), (this.nC = m), (this.nG = 0), r > 0.35)) {
      let s = (v) => v.map((d) => ({ ...d })),
        h = { A: s(e.A), Q: s(e.Q), C: s(e.C) };
      for (let v = 1; v <= 3; v++) {
        e.machines(t - r * v * 0.62);
        let d = [0, 120, 78, 44][v];
        (e.A.forEach((g, U) => T(h.A[U], g) && this.add(i.ag[U] ? "~agvV" : "~agvK", g.x, g.y, 0, g.h, j, 1, 1, 1, d)),
          e.Q.forEach((g, U) => {
            if (T(h.Q[U], g)) (this.add("~trolley", g.x, g.y, 0, 0, j, 1, 1, 1, d), this.add("~spreader", g.x, g.y, g.z, 0, j, a(200 + U), 1, 1, d));
          }),
          e.C.forEach((g, U) => T(h.C[U], g) && this.add("~spreader", g.x, g.y, g.z, Math.PI / 2, j, a(300 + U), 1, 1, d)),
          f(d, h));
      }
      (e.A.forEach((v, d) => Object.assign(v, h.A[d])),
        e.Q.forEach((v, d) => Object.assign(v, h.Q[d])),
        e.C.forEach((v, d) => Object.assign(v, h.C[d])),
        (this.nG = m - this.nC));
    }
    if ((n.bindBuffer(n.ARRAY_BUFFER, this.mi), n.bufferSubData(n.ARRAY_BUFFER, 0, this.mf, 0, this.dyn), m))
      (n.bindBuffer(n.ARRAY_BUFFER, this.cb), n.bufferSubData(n.ARRAY_BUFFER, 0, u, 0, m * 6));
    this.wn = 0;
    for (let s = 0; s < e.S.length && this.wn < 4; s++) {
      let h = e.S[s];
      if (!h || h.st === 3) continue;
      let F = e.ship(s, t - 2),
        v = e.ship(s, t + 2);
      if (!F || !v) continue;
      let d = (v.x - F.x) / 4,
        g = Math.abs(v.y - F.y) / 4,
        U = i.ships[s],
        B = Math.abs(d);
      if (B < 0.2 && g < 0.02) continue;
      let z = this.wn++ * 8,
        P = this.wk;
      ((P[z] = d < 0 ? h.x : h.x + U.l),
        (P[z + 1] = h.y),
        (P[z + 2] = Math.sign(d) || -1),
        (P[z + 3] = 0),
        (P[z + 4] = U.l),
        (P[z + 5] = U.b / 2),
        (P[z + 6] = B < 0.2 ? 0 : Math.min(B, 8)),
        (P[z + 7] = B < 0.2 ? yt(g / 0.12) : yt(d < 0 ? 3000 - (h.x - U.x) : h.x - U.x, 0, 900)));
    }
  }
  maps() {
    let t = this.gl,
      o = (this.shS = this.tier.shadow),
      r = (e, i, x, a, b, R) => {
        let m = t.createTexture();
        return (
          t.bindTexture(t.TEXTURE_2D, m),
          t.texImage2D(t.TEXTURE_2D, 0, x, e, i, 0, a, b, null),
          t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, R),
          t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, R),
          t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE),
          t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE),
          m
        );
      };
    if (
      ((this.tx = r),
      (this.shT = r(o, o, t.DEPTH_COMPONENT24, t.DEPTH_COMPONENT, t.UNSIGNED_INT, this.tier.byhand ? t.NEAREST : t.LINEAR)),
      !this.tier.byhand)
    )
      t.texParameteri(t.TEXTURE_2D, t.TEXTURE_COMPARE_MODE, t.COMPARE_REF_TO_TEXTURE);
    (t.texParameteri(t.TEXTURE_2D, t.TEXTURE_COMPARE_FUNC, t.LEQUAL),
      (this.shF = t.createFramebuffer()),
      t.bindFramebuffer(t.FRAMEBUFFER, this.shF),
      t.framebufferTexture2D(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.TEXTURE_2D, this.shT, 0),
      t.drawBuffers([t.NONE]),
      t.readBuffer(t.NONE),
      (this.ao = [0, 1].map(() => this.target(540, 280))));
    let n = t.createRenderbuffer();
    (t.bindRenderbuffer(t.RENDERBUFFER, n),
      t.renderbufferStorage(t.RENDERBUFFER, t.DEPTH_COMPONENT16, 540, 280),
      t.bindFramebuffer(t.FRAMEBUFFER, this.ao[0].f),
      t.framebufferRenderbuffer(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.RENDERBUFFER, n),
      t.bindFramebuffer(t.FRAMEBUFFER, null),
      (this.aoVP = O.mul(O.ortho(-140, 940, -90, 470, -120, 120), new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]))));
  }
  target(t, o) {
    let r = this.gl,
      n = this.tx(t, o, r.RGBA8, r.RGBA, r.UNSIGNED_BYTE, r.LINEAR),
      e = r.createFramebuffer();
    return (
      r.bindFramebuffer(r.FRAMEBUFFER, e),
      r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, n, 0),
      { t: n, f: e, w: t, h: o }
    );
  }
  drop(t) {
    if (!t) return;
    (this.gl.deleteTexture(t.t), this.gl.deleteFramebuffer(t.f));
  }
  size(t, o) {
    let r = this.gl;
    if (this.w === t && this.h === o) return;
    if (((this.w = t), (this.h = o), this.drop(this.A), (this.A = this.target(t, o)), this.ms))
      (r.deleteFramebuffer(this.ms), r.deleteRenderbuffer(this.msC), r.deleteRenderbuffer(this.msD));
    let n = Math.min(this.tier.msaa, r.getParameter(r.MAX_SAMPLES));
    ((this.ms = r.createFramebuffer()),
      r.bindFramebuffer(r.FRAMEBUFFER, this.ms),
      (this.msC = r.createRenderbuffer()),
      r.bindRenderbuffer(r.RENDERBUFFER, this.msC),
      r.renderbufferStorageMultisample(r.RENDERBUFFER, n, r.RGBA8, t, o),
      r.framebufferRenderbuffer(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.RENDERBUFFER, this.msC),
      (this.msD = r.createRenderbuffer()),
      r.bindRenderbuffer(r.RENDERBUFFER, this.msD),
      r.renderbufferStorageMultisample(r.RENDERBUFFER, n, r.DEPTH_COMPONENT24, t, o),
      r.framebufferRenderbuffer(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.RENDERBUFFER, this.msD));
    for (let i of ["hf", "q1", "q2", "e1", "e2", "mr"]) this.drop(this[i]);
    if (this.mrD) (r.deleteRenderbuffer(this.mrD), (this.mrD = null));
    let e = (i) => this.target(Math.max(1, (t / i) | 0), Math.max(1, (o / i) | 0));
    if (((this.hf = e(2)), (this.q1 = e(4)), (this.q2 = e(4)), (this.e1 = e(8)), (this.e2 = e(8)), this.tier.mirror))
      ((this.mr = e(2)),
        (this.mrD = r.createRenderbuffer()),
        r.bindRenderbuffer(r.RENDERBUFFER, this.mrD),
        r.renderbufferStorage(r.RENDERBUFFER, r.DEPTH_COMPONENT16, this.mr.w, this.mr.h),
        r.bindFramebuffer(r.FRAMEBUFFER, this.mr.f),
        r.framebufferRenderbuffer(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.RENDERBUFFER, this.mrD));
  }
  drawBoxes(t) {
    let o = this.gl;
    if (
      (o.uniform4fv(t.u.uFr, this.fr), o.bindVertexArray(this.bv), o.drawElementsInstanced(o.TRIANGLES, 30, o.UNSIGNED_SHORT, 0, this.nBox), this.nC)
    )
      (o.bindVertexArray(this.cv), o.drawElementsInstanced(o.TRIANGLES, 30, o.UNSIGNED_SHORT, 0, this.nC));
  }
  drawMeshes(t, see) {
    let o = this.gl,
      was = !1;
    for (let r in this.B) {
      let n = this.B[r];
      if (!n.n || (t ? !t(r) : r[0] === "~")) continue;
      let thin = see && (r === "qcA" || r === "qcB" || r === "trolley" || r === "ycS" || r === "ycO" || r === "ytrolley" || r === "rope");
      if (thin !== was) ((was = thin), thin ? o.enable(o.SAMPLE_ALPHA_TO_COVERAGE) : o.disable(o.SAMPLE_ALPHA_TO_COVERAGE));
      (o.bindVertexArray(n.v), o.drawArraysInstanced(o.TRIANGLES, n.first, n.verts, n.n));
    }
    if (was) o.disable(o.SAMPLE_ALPHA_TO_COVERAGE);
  }
  offset(t) {
    let o = this.gl,
      r = t * 24;
    (o.vertexAttribPointer(2, 4, o.FLOAT, !1, 24, r),
      o.vertexAttribPointer(3, 4, o.UNSIGNED_BYTE, !0, 24, r + 16),
      o.vertexAttribPointer(4, 4, o.UNSIGNED_BYTE, !1, 24, r + 20));
  }
  quad(t) {
    let o = this.gl;
    (o.bindVertexArray(this.none), o.drawArrays(o.TRIANGLES, 0, 3));
  }
  pass(t, o, r, n) {
    let e = this.gl;
    if (
      (e.bindFramebuffer(e.FRAMEBUFFER, r ? r.f : null),
      e.viewport(0, 0, r ? r.w : this.cw, r ? r.h : this.ch),
      e.useProgram(t.p),
      e.activeTexture(e.TEXTURE0),
      e.bindTexture(e.TEXTURE_2D, o),
      t.u.uA)
    )
      e.uniform1i(t.u.uA, 0);
    (n && n(t.u), this.quad());
  }
  draw(t, o, r, n) {
    let e = this.gl,
      { pr: i, tier: x } = this,
      a = Ze(n),
      b = a.d;
    if ((e.disable(e.BLEND), e.enable(e.DEPTH_TEST), e.depthMask(!0), e.disable(e.CULL_FACE), this.aoAge > 24)) {
      this.aoAge = 0;
      let [P, l] = this.ao;
      (e.bindFramebuffer(e.FRAMEBUFFER, P.f), e.viewport(0, 0, P.w, P.h), e.clearColor(0, 0, 0, 1), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT));
      for (let M of ["boxT", "meshT"])
        (e.useProgram(i[M].p),
          e.uniformMatrix4fv(i[M].u.uVP, !1, this.aoVP),
          M === "boxT" ? this.drawBoxes(i[M]) : this.drawMeshes((w) => w.startsWith("hull")));
      (e.disable(e.DEPTH_TEST),
        this.pass(i.blur, P.t, l, (M) => e.uniform2f(M.uD, 1 / P.w, 0)),
        this.pass(i.blur, l.t, P, (M) => e.uniform2f(M.uD, 0, 1 / P.h)),
        e.enable(e.DEPTH_TEST));
    }
    this.aoAge++;
    let R = this.shS,
      m = Math.pow(2, Math.ceil(Math.log2(yt(t.dist * 0.62, 60, 560)) * 3) / 3),
      u = to(t.dist),
      E = [tt(t.tgt[0], 400, u), tt(t.tgt[1], 150, u), 0],
      y = O.look(
        b.map((P) => P * 1600),
        [0, 0, 0],
      ),
      T = y[0] * E[0] + y[4] * E[1] + y[8] * E[2],
      f = y[1] * E[0] + y[5] * E[1] + y[9] * E[2],
      s = (2 * m) / R,
      h = Math.round(T / s) * s,
      F = Math.round(f / s) * s,
      v = O.mul(O.ortho(h - m, h + m, F - m, F + m, 200, 3200), y);
    (e.bindFramebuffer(e.FRAMEBUFFER, this.shF),
      e.viewport(0, 0, R, R),
      e.clear(e.DEPTH_BUFFER_BIT),
      e.enable(e.POLYGON_OFFSET_FILL),
      e.polygonOffset(1.5, 2));
    for (let P of ["boxD", "meshD"])
      (e.useProgram(i[P].p), e.uniformMatrix4fv(i[P].u.uVP, !1, v), P === "boxD" ? this.drawBoxes(i[P]) : this.drawMeshes());
    (e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, this.ms), e.viewport(0, 0, this.w, this.h), e.clear(e.DEPTH_BUFFER_BIT));
    let d = !!this.mr && !this.plain && this.xm < 0.98,
      g = [
        ["uSh", this.shT],
        ["uAO", this.ao[0].t],
        ["uMid", this.tex.mid],
        ["uFar", this.tex.far],
        ["uPlate", this.tex.plate],
        ["uMidM", this.tex.midm],
        ["uFarM", this.tex.farm],
        ["uNz", this.tex.nz],
        ["uWv", this.tex.wv],
        ["uRx", d ? this.mr.t : this.tex.nz],
      ];
    g.forEach(([, P], l) => {
      (e.activeTexture(e.TEXTURE0 + l), e.bindTexture(e.TEXTURE_2D, P));
    });
    let U = (P) => {
      e.useProgram(P.p);
      let l = P.u;
      if (
        (g.forEach(([M], w) => {
          if (l[M]) e.uniform1i(l[M], w);
        }),
        l.uRef)
      )
        e.uniform1f(l.uRef, 0);
      if (l.uOnly) e.uniform1f(l.uOnly, 0);
      if (l.uRs) e.uniform3f(l.uRs, this.w, this.h, d ? 1 : 0);
      if (l.uVP) e.uniformMatrix4fv(l.uVP, !1, t.vp);
      if (l.uIV) e.uniformMatrix4fv(l.uIV, !1, t.iv);
      if (l.uEye) e.uniform3fv(l.uEye, t.eye);
      if (l.SUN) e.uniform3fv(l.SUN, a.d);
      if (l.SUNC) e.uniform3fv(l.SUNC, a.c);
      if (l.uG) e.uniform1f(l.uG, a.g);
      if (l.uSM) e.uniformMatrix4fv(l.uSM, !1, v);
      if (l.uShP) e.uniform4f(l.uShP, s * 1.6, 0.0002, 1.35 / R, R);
      if (l.uT) e.uniform1f(l.uT, o);
      if (l.uMidR) e.uniform4fv(l.uMidR, this.TX.mid);
      if (l.uFarR) e.uniform4fv(l.uFarR, this.TX.far);
      return P;
    };
    if (d) {
      let P = O.mul(t.vp, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, 0, 0, 0, -4.4, 1])),
        l = [t.eye[0], t.eye[1], -4.4 - t.eye[2]];
      (e.activeTexture(e.TEXTURE0 + 9),
        e.bindTexture(e.TEXTURE_2D, null),
        e.bindFramebuffer(e.FRAMEBUFFER, this.mr.f),
        e.viewport(0, 0, this.mr.w, this.mr.h),
        e.clearColor(0, 0, 0, 0),
        e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT));
      for (let M of ["box", "mesh"]) {
        let w = U(i[M]);
        if ((e.uniformMatrix4fv(w.u.uVP, !1, P), e.uniform3fv(w.u.uEye, l), e.uniform1f(w.u.uRef, 1), M === "box"))
          (e.uniform1f(w.u.uOnly, 1), this.drawBoxes(w));
        else this.drawMeshes((A) => A.startsWith("hull") || A === "qcA" || A === "qcB" || A === "quay");
      }
      (e.bindFramebuffer(e.FRAMEBUFFER, this.ms),
        e.viewport(0, 0, this.w, this.h),
        e.activeTexture(e.TEXTURE0 + 9),
        e.bindTexture(e.TEXTURE_2D, this.mr.t));
    }
    (e.enable(e.CULL_FACE), this.drawBoxes(U(i.box)), e.disable(e.CULL_FACE), U(i.mesh), this.drawMeshes(null, this.xm > 0.5), e.bindVertexArray(this.plane));
    let B = U(i.water);
    if (
      (e.uniform1f(B.u.uZ, -2.2),
      e.uniform2f(B.u.uC, t.tgt[0], t.tgt[1]),
      e.uniform4fv(B.u.uWk, this.wk),
      e.uniform1i(B.u.uWN, this.wn),
      e.uniform1f(B.u.uLow, this.xm > 0.98 ? 1 : 0),
      e.drawArrays(e.TRIANGLE_STRIP, 0, 4),
      e.enable(e.BLEND),
      e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE),
      (B = U(i.land)),
      e.uniform1f(B.u.uZ, -0.02),
      e.uniform2f(B.u.uC, t.tgt[0], t.tgt[1]),
      e.drawArrays(e.TRIANGLE_STRIP, 0, 4),
      e.disable(e.BLEND),
      this.nG)
    ) {
      (e.enable(e.BLEND), e.depthMask(!1));
      let P = U(i.mesh);
      (this.drawMeshes((l) => l[0] === "~"),
        (P = U(i.box)),
        e.enable(e.CULL_FACE),
        e.uniform4fv(P.u.uFr, this.fr),
        e.bindVertexArray(this.cv),
        e.bindBuffer(e.ARRAY_BUFFER, this.cb),
        this.offset(this.nC),
        e.drawElementsInstanced(e.TRIANGLES, 30, e.UNSIGNED_SHORT, 0, this.nG),
        this.offset(0),
        e.disable(e.CULL_FACE),
        e.depthMask(!0),
        e.disable(e.BLEND));
    }
    (e.depthFunc(e.LEQUAL),
      U(i.sky),
      this.quad(),
      e.depthFunc(e.LESS),
      this.xm > 0 && this.xr.draw(t, o, this.w, this.h, this.w / 1600),
      e.bindFramebuffer(e.READ_FRAMEBUFFER, this.ms),
      e.bindFramebuffer(e.DRAW_FRAMEBUFFER, this.A.f),
      e.blitFramebuffer(0, 0, this.w, this.h, 0, 0, this.w, this.h, e.COLOR_BUFFER_BIT, e.NEAREST),
      e.invalidateFramebuffer(e.READ_FRAMEBUFFER, [e.COLOR_ATTACHMENT0, e.DEPTH_ATTACHMENT]),
      e.disable(e.DEPTH_TEST));
    let z = x.post && !this.plain;
    if (z) {
      let P = (M, w) => this.pass(i.down, M.t, w, (A) => e.uniform2f(A.uD, 0.5 / M.w, 0.5 / M.h)),
        l = (M, w, A) => {
          (this.pass(i.blur, M.t, w, (S) => e.uniform2f(S.uD, A / M.w, 0)), this.pass(i.blur, w.t, M, (S) => e.uniform2f(S.uD, 0, A / M.h)));
        };
      (P(this.A, this.hf), P(this.hf, this.q1), P(this.q1, this.e1), l(this.q1, this.q2, 0.75), l(this.e1, this.e2, 1.6));
    }
    this.pass(i.post, this.A.t, null, (P) => {
      (e.activeTexture(e.TEXTURE1),
        e.bindTexture(e.TEXTURE_2D, z ? this.q1.t : this.A.t),
        e.uniform1i(P.uB, 1),
        e.activeTexture(e.TEXTURE2),
        e.bindTexture(e.TEXTURE_2D, z ? this.e1.t : this.A.t),
        e.uniform1i(P.uG, 2),
        e.uniformMatrix4fv(P.uIV, !1, t.iv),
        e.uniform3fv(P.uEye, t.eye),
        e.uniform4f(P.uF, t.dist, 0.3, 1.35, z ? 0.75 * (1 - this.xm) : 0),
        e.uniform1f(P.uX, this.xm),
        e.uniform1f(P.uFade, r));
    });
  }
}
var PLAN = [[64,120,255],[40,178,238],[38,208,160],[150,216,72],[248,208,60],[255,140,50],[255,84,110],[222,92,224]];
// ---- X-ray overlay: outlined boxes and the route, drawn over the scene ----
var XR_BV = `#version 300 es
precision highp float;
layout(location=0)in vec3 aP;layout(location=1)in vec4 iP;layout(location=2)in vec4 iS;layout(location=3)in vec4 iC;
uniform mat4 uVP;out vec3 vL;flat out vec3 vH;flat out vec4 vC;flat out float vK;
void main(){vL=aP*iS.xyz;vH=iS.xyz*.5;vC=iC;vK=iS.w;float c=cos(iP.w),s=sin(iP.w);gl_Position=uVP*vec4(c*vL.x-s*vL.y+iP.x,s*vL.x+c*vL.y+iP.y,vL.z+iP.z,1.);}`,
  XR_BF = `#version 300 es
precision highp float;
in vec3 vL;flat in vec3 vH;flat in vec4 vC;flat in float vK;uniform float uT,uW;out vec4 o;
void main(){vec3 e=vH-abs(vL);float lo=min(e.x,min(e.y,e.z)),hi=max(e.x,max(e.y,e.z)),m=e.x+e.y+e.z-lo-hi,f=max(fwidth(m),1e-4)*uW,ed=1.-smoothstep(f*.6,f*1.5,m);
  if(vK>.5&&vK<1.5)ed*=smoothstep(.36,.42,abs(fract((vL.x+vL.y+vL.z)/1.7-uT*.5)-.5)*2.);
  float a=max(ed,vK>1.5?.0:.22)*vC.a;if(a<.01)discard;o=vec4(vC.rgb,a);}`,
  XR_LV = `#version 300 es
precision highp float;
layout(location=0)in vec3 aP;layout(location=1)in vec3 aQ;layout(location=2)in vec4 aI;layout(location=3)in float aK;
uniform mat4 uVP;uniform vec2 uR;uniform float uW;out float vS,vT,vD;flat out float vK;
void main(){vec4 p=uVP*vec4(aP,1.),q=uVP*vec4(aQ,1.);vec2 a=p.xy/max(p.w,.5)*uR,b=q.xy/max(q.w,.5)*uR,d=b-a;d=length(d)<.001?vec2(1.,0.):normalize(d);d*=aI.w;
  vS=aI.x;vT=aI.y;vD=aI.z;vK=aK;p.xy+=vec2(-d.y,d.x)*aI.z*uW/uR*p.w;gl_Position=p;}`,
  XR_LF = `#version 300 es
precision highp float;
in float vS,vT,vD;flat in float vK;uniform float uT,uNow,uGrow;uniform vec3 uC0,uC1;out vec4 o;
void main(){if(vK<.5&&vS>uGrow)discard;float past=step(vT,uNow),e=1.-smoothstep(.55,1.,abs(vD)),run=smoothstep(.0,.25,fract(vS/9.-uT*1.1))*.75+.25;
  float a=e*mix(run,.22,past);o=vec4(vK<.5?uC0:uC1,vK<.5?a:a*.7);}`;
class Xray {
  constructor(t) {
    ((this.gl = t), (this.pb = Ae(t, XR_BV, XR_BF)), (this.pl = Ae(t, XR_LV, XR_LF)));
    let v = [],
      f = (a, b, c, d) => v.push(...a, ...b, ...c, ...a, ...c, ...d),
      c = (x, y, z) => [x - 0.5, y - 0.5, z - 0.5];
    f(c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1));
    f(c(0, 0, 0), c(0, 1, 0), c(1, 1, 0), c(1, 0, 0));
    f(c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1));
    f(c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1));
    f(c(1, 1, 0), c(0, 1, 0), c(0, 1, 1), c(1, 1, 1));
    f(c(0, 1, 0), c(0, 0, 0), c(0, 0, 1), c(0, 1, 1));
    ((this.max = 800), (this.f = new Float32Array(this.max * 12)), (this.n = 0), (this.ln = 0), (this.grow = 1e9), (this.now = 0));
    this.bv = t.createVertexArray();
    t.bindVertexArray(this.bv);
    t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer());
    t.bufferData(t.ARRAY_BUFFER, new Float32Array(v), t.STATIC_DRAW);
    (t.enableVertexAttribArray(0), t.vertexAttribPointer(0, 3, t.FLOAT, !1, 0, 0));
    t.bindBuffer(t.ARRAY_BUFFER, (this.ib = t.createBuffer()));
    t.bufferData(t.ARRAY_BUFFER, this.f.byteLength, t.DYNAMIC_DRAW);
    for (let k = 1; k < 4; k++) (t.enableVertexAttribArray(k), t.vertexAttribPointer(k, 4, t.FLOAT, !1, 48, (k - 1) * 16), t.vertexAttribDivisor(k, 1));
    this.lv = t.createVertexArray();
    t.bindVertexArray(this.lv);
    t.bindBuffer(t.ARRAY_BUFFER, (this.lb = t.createBuffer()));
    [3, 3, 4, 1].forEach((n, k) => (t.enableVertexAttribArray(k), t.vertexAttribPointer(k, n, t.FLOAT, !1, 44, [0, 12, 24, 40][k])));
    t.bindVertexArray(null);
  }
  // kind: 0 filled, 1 dashed outline that moves, 2 thin outline only
  box(p, len, kind, col, a = 1, grow = 0) {
    if (this.n >= this.max) return;
    this.f.set([p.x, p.y, p.z, p.h, len + grow, 2.438 + grow, 2.585 + grow, kind, col[0] / 255, col[1] / 255, col[2] / 255, a], this.n++ * 12);
  }
  route(lines) {
    let v = [],
      t = this.gl;
    for (let { p, k } of lines) {
      let s = 0;
      for (let i = 0; i + 1 < p.length; i++) {
        let a = p[i],
          b = p[i + 1],
          d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
          A = (q, o, sg, S, dir) => v.push(q[0], q[1], q[2], o[0], o[1], o[2], S, q[3], sg, dir, k);
        for (let [w, sg] of [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]]) w ? A(b, a, sg, s + d, -1) : A(a, b, sg, s, 1);
        s += d;
      }
    }
    (t.bindVertexArray(null), t.bindBuffer(t.ARRAY_BUFFER, this.lb), t.bufferData(t.ARRAY_BUFFER, new Float32Array(v), t.STATIC_DRAW));
    this.ln = v.length / 11;
  }
  draw(cam, T, w, h, px) {
    let t = this.gl;
    if (!this.n && !this.ln) return;
    (t.disable(t.DEPTH_TEST), t.enable(t.BLEND), t.blendFuncSeparate(t.SRC_ALPHA, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA));
    if (this.ln) {
      let u = this.pl.u;
      (t.useProgram(this.pl.p), t.uniformMatrix4fv(u.uVP, !1, cam.vp), t.uniform2f(u.uR, w / 2, h / 2), t.uniform1f(u.uW, 3.2 * px));
      (t.uniform1f(u.uT, T), t.uniform1f(u.uNow, this.now), t.uniform1f(u.uGrow, this.grow));
      (t.uniform3f(u.uC0, HOT[0] / 255, HOT[1] / 255, HOT[2] / 255), t.uniform3f(u.uC1, ICE[0] / 255, ICE[1] / 255, ICE[2] / 255));
      (t.bindVertexArray(this.lv), t.drawArrays(t.TRIANGLES, 0, this.ln));
    }
    if (this.n) {
      (t.bindBuffer(t.ARRAY_BUFFER, this.ib), t.bufferSubData(t.ARRAY_BUFFER, 0, this.f, 0, this.n * 12));
      (t.useProgram(this.pb.p), t.uniformMatrix4fv(this.pb.u.uVP, !1, cam.vp), t.uniform1f(this.pb.u.uT, T), t.uniform1f(this.pb.u.uW, 1.3 * px));
      (t.bindVertexArray(this.bv), t.drawArraysInstanced(t.TRIANGLES, 0, 36, this.n));
    }
    (t.disable(t.BLEND), t.enable(t.DEPTH_TEST), t.bindVertexArray(null));
  }
}
var HOT = [255, 122, 36],
  ICE = [120, 205, 255];

// ---- What the recording knows about each container: where it starts, what carries it, where it ends ----
class Story {
  constructor(day) {
    this.d = day;
    let n = day.nb;
    this.at0 = new Uint32Array(n + 1);
    for (let i = 0; i < day.nm; i++) this.at0[day.mb[i] + 1]++;
    for (let i = 0; i < n; i++) this.at0[i + 1] += this.at0[i];
    this.ix = new Uint32Array(day.nm);
    let c = this.at0.slice();
    for (let i = 0; i < day.nm; i++) this.ix[c[day.mb[i]]++] = i;
  }
  kind(l) {
    return this.d.P[0][l];
  }
  rest(k) {
    return k <= 15 || k === 255;
  }
  len(b) {
    return this.d.kind[b] & 1 ? 6.06 : 12.19;
  }
  // world position of container b at place l (a slot, or whatever is carrying it) at time t
  pos(l, t) {
    let d = this.d,
      k = this.kind(l),
      o = Math.max(0, t) / d.M.dt,
      c = (i, j) => d.at(i * 3 + j, o) / 10;
    if (k <= 15) {
      let s = k ? d.ship(k - 1, t) : null;
      if (k && !s) return null;
      return { x: d.P[1][l] + (s ? s.x : 0), y: d.P[2][l] + (s ? s.y : 0), z: d.P[3][l] + (s ? s.z : 0), h: k ? 0 : Math.PI / 2 };
    }
    if (k < 200) return { x: c(k - 100, 0), y: c(k - 100, 1), z: 3.055, h: (c(k - 100, 2) * Math.PI) / 180 };
    if (k < 255) return { x: c(d.nA + k - 200, 0), y: c(d.nA + k - 200, 1), z: c(d.nA + k - 200, 2) - 1.295, h: 0 };
    if (k >= 300 && k < 400) return { y: c(d.nA + d.nQ + k - 300, 0), x: c(d.nA + d.nQ + k - 300, 1), z: c(d.nA + d.nQ + k - 300, 2) - 1.295, h: Math.PI / 2 };
    if (k >= 1000) {
      let q = d.truck(d.M.trucks[k - 1000], t);
      return q && { x: q.x - Math.cos(q.h), y: q.y - Math.sin(q.h), z: 2.815, h: q.h };
    }
    return null;
  }
  legs(b) {
    let d = this.d,
      r = [{ t: 0, l: d.loc0[b] }];
    for (let i = this.at0[b]; i < this.at0[b + 1]; i++) r.push({ t: d.mt[this.ix[i]] / 10, l: d.mp[this.ix[i]] });
    return r;
  }
  // every trip container b makes from one resting place to the next
  trips(b) {
    let g = this.legs(b),
      out = [];
    for (let i = 0; i < g.length; ) {
      let j = i + 1;
      while (j < g.length && !this.rest(this.kind(g[j].l))) j++;
      if (j >= g.length) break;
      if (j > i + 1) out.push({ b, from: g[i].l, to: g[j].l, legs: g.slice(i + 1, j), t0: g[i + 1].t, t1: g[j].t });
      i = j;
    }
    return out;
  }
  // containers that sat on top of this one and were lifted off before it could move
  above(tr) {
    let d = this.d,
      k = this.kind(tr.from),
      out = [];
    if (k > 15) return out;
    let [x, y, z] = [1, 2, 3].map((i) => d.P[i][tr.from]),
      L = this.len(tr.b);
    for (let i = 0; i < d.nm; i++) {
      let t = d.mt[i] / 10;
      if (t >= tr.t0) break;
      if (t < tr.t0 - 1500) continue;
      let l = d.mo[i],
        b = d.mb[i];
      if (b === tr.b || this.kind(l) !== k || d.P[3][l] < z + 1) continue;
      let along = k ? d.P[1][l] - x : d.P[2][l] - y,
        side = k ? d.P[2][l] - y : d.P[1][l] - x;
      if (Math.abs(side) > 1 || Math.abs(along) > (L + this.len(b)) / 2 - 0.5) continue;
      let a = this.trips(b).find((q) => Math.abs(q.t0 - t) < 0.06);
      if (a) out.push(a);
    }
    return out;
  }
  path(tr, upto) {
    let p = [],
      add = (q, t) => {
        if (!q) return;
        let e = p.at(-1);
        if (!e || Math.hypot(q.x - e[0], q.y - e[1], q.z - e[2]) > 0.6) p.push([q.x, q.y, q.z, t]);
      };
    add(this.pos(tr.from, tr.t0), tr.t0);
    tr.legs.forEach((g, i) => {
      let end = i + 1 < tr.legs.length ? tr.legs[i + 1].t : upto;
      for (let t = g.t; t < end; t += 1) add(this.pos(g.l, t), t);
    });
    add(this.pos(tr.to, upto), upto);
    return p;
  }
  job(tr) {
    let k0 = this.kind(tr.from),
      k1 = this.kind(tr.to),
      on = this.above(tr),
      out = k1 === 255,
      last = tr.legs.at(-1).t,
      t1 = out ? Math.min(tr.t1, last + 32) : tr.t1,
      j = { ...tr, on, t1, type: k0 === 255 ? "in" : out ? "out" : k0 ? "ship" : "shift" };
    j.start = Math.max(0, Math.min(tr.t0, ...on.map((q) => q.t0)) - 14);
    j.path = this.path(tr, t1);
    j.src = this.pos(tr.from, tr.t0) ?? this.pos(tr.legs[0].l, tr.t0);
    j.lines = [{ p: j.path, k: 0 }];
    // only show a moved-aside route if it stays in the yard: on a ship each one leaves on its own truck
    if (!k0) for (let q of on) j.lines.push({ p: this.path(q, q.t1), k: 1 });
    // the times when something in this job is moving; the waits between are played faster
    j.busy = [...on.map((q) => [q.t0 - 14, (k0 ? (q.legs[1]?.t ?? q.t1) : q.t1) + 2]), [tr.t0 - 14, t1 + 4]].sort((a, b) => a[0] - b[0]);
    return j;
  }
  tour(lo, hi, ship) {
    let d = this.d,
      S = [],
      Y = [];
    for (let b = 0; b < d.nb; b++) {
      if (this.at0[b] === this.at0[b + 1]) continue;
      for (let tr of this.trips(b)) {
        if (tr.t0 < lo + 20 || tr.t1 > hi - 60) continue;
        let a = this.kind(tr.from),
          c = this.kind(tr.to);
        if (a === ship + 1 && tr.t1 - tr.t0 < 300) S.push(tr);
        else if (a === 0 && c === 255) Y.push(tr);
      }
    }
    let score = (tr) => ({ tr, on: this.above(tr) });
    let first = ({ tr, on }) => Math.min(tr.t0, ...on.map((q) => q.t0));
    S = S.map(score).filter((q) => q.on.length > 1 && q.tr.t0 - first(q) < 260);
    Y = Y.map(score).filter((q) => q.on.length && q.tr.t0 - first(q) < 560);
    [S, Y].forEach((l) => l.sort((p, q) => first(p) - first(q)));
    let out = [],
      t = lo;
    // one buried container for every two from the ship, always moving forward in time
    let digs = [];
    for (let q of Y) if (first(q) > lo + 400 && (!digs.length || first(q) > digs.at(-1).tr.t1 + 400)) digs.push(q);
    for (let q of digs) {
      let c = S.filter((p) => first(p) > t + 5 && p.tr.t1 < first(q) - 5);
      for (let n = 0, u = t; n < 2; n++) {
        let p = c.find((p) => first(p) > u + 5);
        if (!p) break;
        (out.push(p.tr), (u = p.tr.t1));
      }
      (out.push(q.tr), (t = q.tr.t1));
    }
    for (let p of S) if (first(p) > t + 5) (out.push(p.tr), (t = p.tr.t1));
    return out;
  }
  // the first yard slot each of this ship's containers is put in
  plan(ship) {
    let d = this.d,
      out = [];
    for (let b = 0; b < d.nb; b++)
      if (this.kind(d.loc0[b]) === ship + 1) {
        let tr = this.trips(b)[0];
        if (tr && this.kind(tr.to) === 0) out.push({ b, tr, p: this.pos(tr.to, 0) });
      }
    return out;
  }
}
var to = (t) => {
  let o = yt((t - 420) / 500);
  return o * o * (3 - 2 * o);
};
var K = Math.PI / 180,
  
  Ne = (t) => ((t = I(t)), t * t * t * (t * (6 * t - 15) + 10)),
  eo = async (o) => {
    try {
      return await createImageBitmap(o, { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    } catch {
      let r = new Image();
      return ((r.src = URL.createObjectURL(o)), await r.decode(), r);
    }
  },
  V = {"lo":2950,"hi":17150,"ship":2,"start":3000,"pace":150,"tex":{"mid":[4918,1724,2048,2048],"far":[1472,0,9216,7168],"plate":[-120,0,980,470]},"roofs":[[-1619,-253,77,360,1.37,6,185,180,177],[909,-2776,92,289,0.43,6,116,113,104],[-226,2142,208,120,0.54,6,187,183,181],[130,-2856,123,179,0.43,7,115,111,101],[1735,1302,60,352,1.58,9,136,131,121],[-790,1351,95,192,0.06,9,183,177,172],[1897,175,292,60,0.9,8,175,171,169],[2245,522,179,95,0.9,8,183,180,177],[-834,241,189,85,1.16,7,109,106,96],[1123,1892,163,91,0.95,11,115,111,103],[-281,2441,171,73,1.48,7,159,152,138],[-1191,2184,96,118,1.53,6,192,188,186],[-154,2362,98,97,1.11,8,178,176,177],[-1198,2082,89,101,1.58,6,160,153,138],[437,-968,175,51,0.33,7,142,138,126],[-264,2266,79,106,1.58,10,184,179,174],[291,966,180,46,0.75,6,131,125,113],[1366,2159,73,110,0.64,9,145,139,125],[-1604,2371,80,100,1.58,6,116,113,104],[-634,1393,84,91,1.58,15,161,157,152],[-1070,2054,72,105,1.58,7,158,151,135],[-814,-1333,65,104,0.27,6,108,105,97],[2113,-891,81,83,0.33,7,164,156,147],[916,1656,101,62,1.06,11,111,107,99],[2769,1684,134,46,0.69,8,118,114,106],[836,-2055,35,163,0.33,7,112,109,99],[-1062,2344,94,60,1.58,8,180,176,173],[-1139,-2004,37,149,0.06,6,135,131,121],[-1387,-2119,60,90,0.06,7,184,179,174],[-39,2752,35,153,0.64,7,113,110,102],[-775,1803,78,66,1.48,11,178,172,166],[-687,1681,92,55,1.53,7,160,153,140],[-258,2794,31,161,1.27,7,159,153,139],[-463,2608,91,54,1.48,8,184,178,173],[-90,-1300,70,67,0.38,11,182,176,169],[-767,-2253,38,122,0.22,7,118,114,105],[-1224,1930,86,53,1.53,8,177,172,166],[826,1150,94,46,1.58,7,110,108,100],[-1968,2453,45,86,0.17,13,142,137,123],[-1588,-1314,48,80,1.58,12,156,152,144],[1600,90,67,57,0.54,7,136,132,121],[-784,2073,48,78,1.58,8,114,110,102],[-1223,-505,29,129,0.59,6,138,132,119],[-1926,-1701,61,60,1.58,8,185,179,175],[1778,2011,41,89,0.22,7,110,109,102],[293,-2312,107,34,0.22,9,162,156,146],[526,-765,71,49,0.12,10,113,109,100],[-74,2102,56,62,0.06,8,145,139,127],[-766,-2440,142,24,0.12,7,159,154,145],[1845,2028,83,40,1.53,7,107,106,99],[-1066,-2342,100,32,0.95,8,114,112,103],[-2259,1312,57,56,0.38,7,179,174,168],[-900,1801,80,39,1.58,11,183,178,174],[-1914,-1798,57,52,0.33,9,185,180,176],[-1741,-62,97,30,1.22,10,178,172,168],[-617,-2179,27,106,0.22,8,133,128,116],[-2468,-1707,74,38,1.48,6,107,107,98],[-957,-1791,35,78,0.27,6,115,112,102],[-376,2160,69,37,1.48,10,194,191,191],[-2181,1598,116,22,1.58,7,160,155,148],[-1039,2118,48,53,1.53,8,179,175,170],[-961,2021,46,55,1.58,10,180,175,171],[-757,1667,39,64,0.12,6,156,150,141],[-459,1066,54,46,0.06,10,189,185,184],[-821,2022,42,59,1.58,7,181,176,173],[-687,2141,41,60,1.58,10,153,150,142],[-546,2633,36,68,1.58,6,137,135,130],[-1095,1186,59,41,1.58,9,155,150,141],[2137,-802,73,33,0.22,8,108,106,100],[3141,1746,37,65,1.53,7,183,180,178],[-2471,2145,49,49,0.06,8,159,154,146],[-2370,2743,24,100,1.58,8,180,173,161],[-757,2195,30,80,0.06,9,178,173,168],[-1638,960,80,30,0.38,8,140,134,123],[-505,1559,92,26,1.53,6,107,104,96],[-400,1163,68,35,1.58,7,175,170,167],[-802,1493,26,90,1.58,7,175,169,162],[-2020,-1277,26,90,0.38,7,152,144,129],[-907,-525,32,73,0.43,7,183,178,172],[-530,2301,70,33,0.06,7,179,172,166],[-1982,2148,55,42,1.53,6,110,108,100],[-441,-2394,79,29,0.06,7,159,154,146],[-1553,-86,47,47,1.48,6,186,182,180],[-2312,1571,48,46,0.12,7,177,170,163],[-1974,82,81,27,1.53,7,142,137,124],[-1675,-2884,22,99,0.38,6,159,154,143],[-1752,-2796,33,66,1.53,7,110,108,100],[-376,-2384,72,30,0.06,9,159,154,146],[-511,1256,74,29,1.58,8,108,104,96],[-695,1547,82,26,1.58,15,178,173,167],[-1450,1149,37,57,0.95,7,154,148,134],[1665,848,20,105,1.58,8,111,118,108],[-1487,-170,46,45,1.11,6,186,180,173],[-1943,-1471,47,44,0.54,8,185,180,175],[-2269,1736,21,98,1.58,8,110,107,99],[-2261,-733,34,60,1.43,7,107,105,98],[435,1102,55,37,0.8,6,109,105,97],[-1085,1950,42,48,1.58,7,177,172,166],[-1913,2635,36,56,1.58,7,158,152,139],[2034,-682,55,36,0.12,10,195,190,185],[3068,1980,99,20,1.53,6,108,105,97],[-633,2580,44,44,1.53,6,185,180,176],[-1393,-191,45,43,1.11,6,192,188,186],[-694,1958,43,45,1.11,12,176,172,167],[-2099,2208,69,28,1.37,7,181,175,167],[-1495,-2075,44,43,1.27,9,193,189,189],[-767,2458,46,41,1.58,6,155,151,145],[-2459,1769,19,98,1.58,6,192,187,185],[-1987,2635,37,50,1.53,11,159,152,137],[-690,2339,35,52,1.53,8,175,167,156],[-2247,-544,67,27,1.53,9,184,180,178],[-1167,1951,44,41,1.58,6,176,171,165],[-2309,-511,58,31,1.58,7,151,147,138],[-899,1258,46,39,1.58,6,155,149,140],[398,-2427,78,23,0.22,13,133,127,115],[-2060,426,64,28,1.58,6,141,137,126],[-1308,1050,32,56,1.53,6,136,132,124],[-2380,2147,38,47,0.06,9,170,165,158],[-405,1010,60,29,0.75,15,187,181,178],[-1495,-1789,42,41,1.27,10,193,189,189],[3066,2106,81,21,1.53,6,107,104,96],[-550,2025,50,34,1.58,12,166,164,162],[212,1547,100,17,1.06,9,135,129,118],[-1853,1946,30,56,1.58,16,180,177,175],[-1483,-640,42,40,1.58,7,188,184,181],[-1499,2155,54,31,1.58,7,154,148,134],[-611,1578,64,26,1.53,7,182,177,174],[1868,1642,28,59,0.06,6,117,113,105],[1244,524,41,40,0.33,11,189,184,180],[-2238,1953,39,42,1.53,8,182,177,173],[-136,-1423,42,39,1.11,14,158,152,142],[-455,1653,58,28,1.58,10,174,169,163],[-1238,1577,62,26,1.58,10,155,150,143],[-1162,347,40,40,0.27,7,194,189,188],[1226,576,40,40,1.58,12,190,185,184],[-1361,2019,39,41,0.06,9,185,180,177],[-1236,2460,43,37,1.53,14,179,173,165],[-458,2203,87,18,1.48,8,109,106,97],[-1860,493,34,46,1.27,8,109,104,95],[-412,1263,65,24,0.8,6,185,178,171],[658,-1407,24,65,0.27,6,135,132,123],[-1300,1517,44,35,1.58,7,185,180,174],[-517,2458,44,35,1.48,15,160,159,157],[-897,2012,48,32,0.06,8,182,177,172],[-701,1901,48,32,1.58,12,177,173,168],[-1490,1574,26,59,0.06,8,156,151,143],[1128,797,25,61,1.37,7,105,103,95],[-149,-1359,39,39,1.48,13,185,179,175],[-2402,-1311,16,95,1.53,7,191,187,184],[-991,-2362,38,40,0.9,10,141,136,124],[-1739,-2236,44,34,0.17,9,159,154,144],[-1392,-1999,31,48,1.58,6,185,179,174],[203,-2528,24,62,0.54,9,112,109,100],[261,-1073,38,39,0.8,10,158,154,148],[-181,227,20,73,0.06,7,102,98,90],[-2260,2872,91,16,1.58,8,179,172,158],[-2486,-838,56,26,1.58,7,107,104,96],[-960,-486,21,69,0.43,6,99,99,92],[-1834,2026,40,36,0.27,9,157,153,144],[-2180,64,36,40,1.37,6,144,139,130],[-475,2523,53,27,0.27,14,184,180,177],[-1227,2304,34,42,1.32,7,178,173,167],[-2143,-38,34,42,1.27,6,164,157,146],[-444,2765,32,44,1.58,9,182,176,173],[-1578,2230,25,55,1.58,6,189,185,184],[2535,1597,55,25,1.43,8,114,110,102],[-565,1321,37,37,0.8,10,176,171,168],[-1142,208,39,35,0.43,7,185,180,177],[-554,2365,59,23,1.43,16,182,176,169],[388,-2314,19,71,1.43,8,158,153,144],[-2040,1507,48,28,1.58,9,142,137,123],[-1747,2589,21,64,1.53,7,105,103,96],[-251,-112,70,19,1.58,9,185,180,174],[2877,1724,34,39,1.48,6,132,127,115],[-1696,2151,55,24,1.37,15,184,179,175],[-1992,2206,60,22,1.48,10,157,153,144],[-1302,2454,44,30,0.06,7,110,107,100],[-1266,2043,82,16,1.53,7,111,109,100],[-2360,277,27,48,0.33,7,163,157,147],[1946,2024,39,33,1.53,7,179,174,170],[-2170,2428,33,39,0.12,7,112,109,100],[-1322,1201,18,71,1.58,12,184,179,176],[-1477,1954,31,41,0.12,6,184,178,172],[-974,2510,27,46,0.12,11,180,175,171],[-448,1299,62,20,0.8,10,184,177,170],[-1973,-2542,59,21,0.06,7,142,137,123],[978,-887,65,19,0.38,8,156,148,135],[2549,1285,47,26,0.12,7,109,106,99],[-2041,2359,42,29,1.58,6,152,147,139],[-330,1416,76,16,1.32,10,164,157,144],[-835,368,76,16,1.27,6,102,101,96],[-1754,1740,15,81,1.58,7,108,104,97],[-1101,1902,35,34,1.53,6,130,125,114],[-1746,2151,22,54,0.17,11,184,179,175],[-1569,1897,27,44,1.58,7,178,174,169],[2172,-842,37,32,0.33,12,184,178,175],[-962,-2317,37,32,0.9,8,139,135,123],[-2314,2358,42,28,1.58,8,153,149,141],[-1074,1778,42,28,1.58,7,144,138,125],[-466,969,47,25,1.32,10,107,105,98],[-1913,2021,45,26,1.32,7,151,146,138],[-939,1425,45,26,1.58,9,158,152,144],[3066,1839,61,19,1.58,6,109,106,98],[-1754,-1699,34,34,1.58,8,185,179,174],[-128,-1485,35,33,0.59,7,160,153,141],[-966,2704,24,48,0.59,14,180,172,164],[-2153,1739,16,72,1.53,7,106,104,97],[-540,-2409,67,17,0.17,7,169,164,156],[-875,-179,27,42,0.38,6,184,179,174],[-629,1940,24,47,1.58,8,154,150,141],[-2182,1121,59,19,1.58,7,141,136,126],[-1303,2588,28,40,1.58,7,161,157,152],[-954,1310,40,28,1.58,7,161,156,151],[-1266,1681,80,14,1.58,9,107,105,97],[-522,2546,14,80,1.58,8,111,108,99],[2068,1206,32,35,1.58,7,105,103,96],[-2346,-755,36,31,1.37,7,136,130,119],[-1600,421,36,31,0.43,7,140,134,120],[-552,2149,46,24,0.43,10,176,173,171],[-664,2391,38,29,1.53,8,158,156,153],[373,-1558,22,50,0.06,7,132,126,114],[-1233,2836,28,39,1.53,7,157,152,145],[880,-2172,39,28,1.43,6,113,109,100],[-1571,1950,33,33,1.53,12,180,174,167],[-900,2695,24,45,1.43,14,158,154,147],[-755,2709,25,43,0.38,6,159,154,144],[-556,2074,25,43,0.06,16,140,135,123],[888,1070,16,67,0.33,7,105,103,96],[-1476,2022,41,26,1.58,8,160,156,150],[-2145,2347,26,41,1.53,7,145,140,129],[-590,-2264,26,41,0.48,7,134,129,119],[-1757,-2701,28,38,0.8,6,143,137,124],[-1311,240,32,33,1.58,8,195,191,190],[-1285,278,32,33,1.58,8,195,191,190],[2911,1726,50,21,1.58,6,178,174,169],[2793,1369,42,25,1.48,6,130,126,115],[-1641,1955,36,29,1.58,15,180,175,170],[-1613,2875,40,26,1.58,9,155,151,144],[-706,2023,45,23,1.48,9,181,176,172],[-2481,-1534,54,19,1.58,7,116,114,103],[-1265,237,32,32,1.58,8,195,191,190],[-1204,326,32,32,1.58,7,194,190,189],[2873,1352,73,14,1.58,9,116,112,104],[-1302,1593,26,39,1.58,9,183,177,173],[-214,-15,39,26,1.58,6,161,154,143],[-2043,1426,48,21,1.58,7,157,152,146],[-1371,1777,42,24,1.58,7,156,151,142],[-1564,2581,40,25,1.53,9,152,145,132],[-1268,2329,71,14,1.53,6,108,104,95],[-1436,1829,22,45,1.27,6,184,179,174],[-261,1769,23,43,0.43,11,182,177,174],[-1361,2579,47,21,1.58,10,137,132,123],[-1879,2596,29,34,0.33,6,181,174,163],[-941,-2461,70,14,0.12,12,167,163,155],[689,-1529,18,54,0.38,7,100,98,92],[-873,-1324,19,51,0.64,6,133,129,119],[-1170,2762,22,44,1.48,7,185,180,177],[-398,1933,21,46,1.58,11,180,175,169],[-1638,2697,26,37,1.53,7,151,146,138],[1136,2241,53,18,1.48,12,180,173,165],[11,-2742,53,18,0.27,9,105,103,97],[-2403,-614,34,28,1.58,9,143,137,127],[1067,2197,34,28,1.48,9,115,110,102],[-2183,-40,25,38,1.58,6,161,156,147],[-358,1901,43,22,1.48,10,178,173,166],[-1165,1790,22,43,1.16,6,155,150,141],[2624,1276,45,21,1.48,7,133,128,118],[2872,1184,63,15,1.53,10,115,112,104],[-1302,1562,36,26,0.06,8,145,139,127],[-1906,2482,26,36,1.58,10,105,101,90],[-899,2442,19,49,1.58,7,158,153,146],[-1141,-2086,30,31,0.22,7,119,117,108],[-1359,1950,42,22,1.58,13,193,190,190],[-1909,1953,42,22,1.58,8,175,171,168],[-632,2350,22,42,1.53,8,137,135,129],[-266,1947,42,22,1.43,10,140,135,125],[-1178,1707,46,20,1.58,7,139,137,130],[619,1442,46,20,1.11,9,134,131,123],[2549,1457,20,46,1.53,6,109,106,99],[1168,2108,57,16,1.16,8,117,113,105],[-885,2577,26,35,0.27,7,182,177,172],[-269,1114,14,65,1.58,6,135,129,117],[-570,2453,30,30,1.53,7,176,171,165],[-2369,498,45,20,0.48,7,156,150,138],[-821,1654,18,50,1.58,9,156,150,142],[-496,604,15,60,0.06,8,137,132,120],[-831,-1648,13,69,0.27,6,103,100,94],[-1159,1137,28,32,1.58,6,155,150,141],[-677,-1984,47,19,0.33,8,120,116,105],[-908,-1934,17,52,0.27,6,178,174,170],[-1294,1161,49,18,1.58,13,185,180,177],[2211,-2344,44,20,1.32,6,145,140,130],[-1797,1863,40,22,0.17,6,107,104,97],[-412,1838,23,38,0.06,7,180,173,164],[-1804,2178,58,15,1.58,8,106,103,95],[-2478,-377,31,28,0.06,7,157,152,143],[-1806,2858,57,15,1.58,7,112,109,100],[-257,-2834,34,25,0.95,14,111,108,97],[-1943,-2051,42,20,1.58,7,112,108,97],[-2135,355,32,26,1.53,6,153,147,137],[-2356,131,32,26,1.53,7,145,141,131],[2372,2031,18,46,0.8,8,112,108,100],[2626,1321,15,55,0.12,6,112,109,101],[-1858,1776,43,19,1.43,6,162,158,153],[-2037,2036,51,16,0.06,8,107,107,99],[-2256,2798,37,22,1.53,7,183,175,163],[-227,1954,22,37,1.53,8,102,105,108],[-1564,-1664,29,28,0.48,9,192,189,187],[-1374,1487,29,28,1.58,8,157,151,139],[-1435,-79,27,30,0.8,6,182,178,174],[-1375,1709,45,18,1.58,7,162,156,145],[-1032,1383,23,35,1.58,7,153,147,138],[-766,2009,20,40,1.58,10,178,172,166],[-632,2317,21,38,1.43,14,185,182,180],[-804,2633,42,19,1.58,8,155,150,142],[-842,1953,44,18,1.58,6,184,179,176],[1269,472,28,28,1.58,9,189,184,182],[1289,504,28,28,0.22,10,188,184,182],[-396,2209,28,28,1.58,6,129,119,111],[-1160,2637,29,27,0.06,7,102,104,98],[-632,1163,46,17,1.53,10,162,159,157],[-1233,2762,39,20,0.06,7,190,186,185],[-859,-1545,15,51,0.22,6,102,100,94],[59,1601,19,40,0.9,7,182,176,169],[-242,1916,38,20,1.58,7,101,106,107],[-1365,304,27,28,0.8,8,195,191,190],[-2349,-1785,27,28,1.58,7,176,170,157],[-957,2381,27,28,1.58,6,172,169,165],[-358,-409,42,18,0.59,8,158,152,143],[-1751,-1626,42,18,0.9,6,135,132,125],[-1671,2458,54,14,1.58,7,107,104,96],[-114,1421,58,13,0.8,11,133,127,115],[-6,1573,25,30,1.58,12,193,188,187],[-2497,237,24,31,1.58,7,151,146,137],[2230,-1728,14,53,0.64,8,110,111,100],[-899,1646,19,39,1.58,7,131,126,116],[-2472,2634,41,18,1.58,7,155,150,139],[-2337,-1024,16,46,0.12,8,112,107,97],[-1213,364,27,27,0.8,7,189,183,180],[-339,255,27,27,1.32,6,184,178,172],[23,754,56,13,0.64,13,113,110,101],[-509,2018,38,19,1.58,12,176,171,165],[-2450,1829,36,20,1.53,6,179,175,171],[-2140,423,24,30,1.58,6,179,173,166],[-2132,-74,40,18,1.58,7,183,179,174],[-1159,1365,30,24,1.53,10,154,148,139],[-687,2089,16,45,1.58,8,152,149,141],[-718,143,45,16,1.32,6,142,136,124],[3065,1900,36,20,1.48,7,109,106,99],[-147,-768,11,65,0.43,10,157,150,136],[-1735,1428,51,14,1.58,6,158,152,146],[-1225,1408,14,51,1.43,6,164,158,148],[-1765,2463,21,34,1.53,8,114,114,104],[-1697,1514,23,31,1.16,7,152,147,138],[1919,987,15,47,0.06,7,118,114,104],[2059,1369,15,47,1.53,8,111,108,100],[-1938,2900,32,22,1.53,7,157,153,145],[-1381,608,44,16,0.06,7,156,148,134],[-564,2567,37,19,0.06,6,160,155,148],[-1009,-1080,19,37,1.48,6,133,128,115],[-1490,28,26,27,1.43,8,180,173,164],[-1748,-2004,39,18,1.58,9,111,106,95],[-1640,2232,28,25,0.12,8,185,182,180],[-1775,1962,25,28,1.58,15,153,148,139],[244,-2911,25,28,1.58,10,113,110,101],[135,-1287,12,58,0.38,8,119,116,105],[-741,-1887,21,33,0.12,8,115,111,101],[2088,2183,63,11,0.17,8,119,115,105],[-1192,2692,14,49,1.58,8,139,134,123],[-2025,1905,19,36,0.06,7,158,153,144],[2695,1240,62,11,1.58,7,178,173,168],[-130,-2524,20,34,0.54,8,134,129,117],[-1569,1027,52,13,0.75,6,187,182,177],[-831,2390,45,15,1.53,6,113,108,99],[554,1364,24,28,0.9,6,172,164,150],[-143,1179,28,24,1.48,10,167,162,148],[-708,2505,35,19,1.53,6,154,150,142],[-207,-2484,30,22,0.8,11,187,183,182],[-2425,-1485,22,30,0.06,8,132,127,115],[-737,-1729,15,44,0.22,7,134,129,116],[-2056,2768,11,60,1.53,8,104,101,95],[-1670,-1713,26,25,1.58,9,183,179,175],[-2317,-83,54,12,1.58,7,181,175,170],[-2496,2357,36,18,1.58,9,157,151,141],[-231,2316,34,19,0.69,7,158,152,138],[2982,1730,34,19,0.17,7,158,152,142],[-1453,-587,38,17,0.8,8,111,111,108],[-1620,2507,46,14,1.53,12,106,105,96],[-1230,2581,16,40,0.06,9,147,142,132],[-2215,-821,12,53,0.06,7,151,143,129],[1190,1398,53,12,1.11,6,160,152,138],[-685,2793,12,53,1.58,9,106,104,97],[-961,1708,45,14,1.58,9,186,180,173],[-1452,2390,45,14,1.58,8,158,155,151],[-1928,1129,17,37,0.59,8,111,104,95],[-1625,181,25,25,0.8,7,177,171,166],[-624,-2421,39,16,0.06,8,168,163,154],[-2371,1506,52,12,0.06,7,136,130,118],[-2200,-2278,12,52,0.12,7,119,116,106],[-1737,2387,13,48,0.06,8,101,102,95],[370,-2396,27,23,0.22,18,152,145,133],[-911,-2359,31,20,0.95,7,186,181,178],[-896,1410,14,44,1.58,7,161,156,149],[199,-1387,15,41,0.64,7,140,135,123],[436,1174,18,34,0.85,11,177,171,165],[-2440,2393,13,47,1.53,9,104,103,96],[-568,2929,21,29,1.58,7,152,147,139],[-1896,2066,29,21,1.53,8,148,141,129],[-971,2449,21,29,1.53,10,136,131,122],[2880,1768,21,29,1.58,7,114,111,103],[-846,2581,43,14,1.53,8,193,189,188],[432,-1329,24,25,0.43,7,180,175,171],[2935,1797,30,20,0.22,7,179,177,176],[-1153,1718,24,25,1.53,7,156,151,142],[-1081,1372,50,12,1.58,8,159,154,147],[-2433,1714,24,25,1.58,8,107,108,100],[-1804,2108,26,23,0.64,11,113,110,102],[-1881,-2168,18,33,1.58,9,111,107,97],[208,1612,37,16,0.48,6,183,178,172],[-1867,2870,10,59,1.53,8,105,103,95],[-1486,2579,42,14,1.58,7,161,157,153],[-1676,625,42,14,0.54,7,139,133,120],[-2525,2146,45,13,1.53,6,156,152,145],[-799,1208,15,39,1.58,8,163,158,152],[-1163,99,15,39,0.43,15,113,110,103],[1487,1847,45,13,1.53,6,103,105,97],[-2210,-879,11,53,0.12,8,151,144,129],[-1739,1959,29,20,1.58,10,141,137,127],[-1099,2913,10,58,1.58,9,105,102,95],[-1067,1808,29,20,0.17,6,111,107,98],[-2460,289,16,36,1.58,8,184,178,175],[-2048,2698,32,18,0.17,7,161,154,143],[-1304,2913,12,48,1.58,7,106,103,95],[-1302,2828,14,41,1.53,7,142,138,131],[-1114,2458,44,13,1.53,9,174,169,163],[-102,-2482,26,22,1.58,8,177,171,163],[-19,1809,26,22,1.01,8,141,137,127],[-1066,2755,38,15,1.53,7,154,148,137],[-1155,1594,21,27,0.06,7,155,149,141],[-298,1582,27,21,1.58,10,144,139,131],[289,2230,11,51,0.12,6,112,109,101],[3119,1680,20,28,0.59,8,183,179,175],[-1467,1197,35,16,1.37,7,156,150,142],[-488,1865,20,28,1.58,8,107,105,97],[-247,249,28,20,1.37,7,102,99,91],[-623,1732,13,43,1.53,7,142,136,125],[-1000,2353,43,13,1.48,9,108,105,95],[2776,1392,31,18,1.58,7,120,116,108],[-2336,1303,46,12,1.58,6,187,181,177],[-503,1191,12,46,0.06,7,107,103,95],[-2226,1648,29,19,1.53,8,165,160,156],[-1420,2155,55,10,1.58,8,186,182,180],[79,-2316,55,10,0.12,10,174,168,159],[1007,-2505,22,25,0.38,7,184,179,174],[118,783,50,11,0.48,14,140,135,122],[-2166,2317,26,21,0.06,6,152,146,136],[-1066,1900,42,13,1.48,14,150,146,138],[-896,2615,14,39,1.58,7,159,155,149],[-1083,-2289,32,17,0.95,11,140,135,124],[-1422,1959,30,18,1.37,13,179,174,170],[-531,2759,45,12,1.58,8,186,181,178],[-1352,2827,45,12,1.58,7,155,149,143],[-1317,1706,45,12,1.58,7,153,149,141],[2839,1752,27,20,0.27,9,158,150,135],[-1570,1075,15,36,0.64,11,135,133,126],[1568,1246,15,36,1.58,10,132,127,118],[-404,-130,11,49,0.17,8,155,148,134],[-1608,60,10,53,0.43,7,115,111,102],[-776,2134,24,22,1.58,10,172,167,162],[-1719,1704,44,12,1.53,6,143,137,124],[-1752,1828,44,12,1.58,7,112,111,104],[-468,2030,48,11,1.53,6,107,105,97],[-973,2617,18,29,1.58,7,180,175,172],[-1595,-1484,40,13,0.06,7,179,173,164],[-898,2510,13,40,1.58,7,157,152,144],[-2507,1906,10,52,0.06,9,106,104,96],[-1436,1501,14,37,1.58,7,183,178,174],[-672,-2426,37,14,0.27,6,169,163,153],[-1437,2424,14,37,1.53,7,105,102,95],[-384,2773,37,14,1.48,9,105,103,94],[-2484,1703,43,12,1.58,8,159,155,148],[-498,2842,12,43,1.43,7,162,157,152],[-2519,1591,19,27,0.12,6,155,150,142],[-752,-505,19,27,0.54,9,131,124,111],[-2456,17,16,32,1.37,7,141,138,129],[-2071,2898,34,15,1.58,6,147,141,128],[-223,1129,13,39,1.16,7,135,130,119],[-2379,1671,13,39,1.53,6,108,107,99],[2965,2134,46,11,1.53,8,112,108,100],[-1956,-1528,24,21,0.48,11,183,178,170],[-1352,2707,42,12,1.58,6,179,173,168],[-579,2759,42,12,1.58,7,187,182,174],[-1805,80,42,12,1.06,6,159,152,137],[-1453,2880,42,12,1.58,7,155,150,143],[-1350,1657,42,12,1.58,7,158,153,146],[-1833,2586,18,28,1.58,10,141,137,127],[-1604,2460,42,12,1.58,10,107,106,98],[-833,2204,28,18,1.58,7,122,116,111],[1809,1561,12,42,1.58,7,117,113,105],[1966,362,21,24,0.95,8,111,112,111],[-1774,-2102,20,25,0.12,6,182,177,173],[-121,-827,10,50,0.43,11,154,147,133],[-1804,1988,25,20,0.75,7,112,110,102],[-1778,2629,31,16,1.58,8,178,173,170],[2347,2077,31,16,0.69,7,132,127,115],[-1900,1260,45,11,1.58,7,153,148,138],[127,-1219,15,33,0.43,7,141,137,124],[-250,1484,45,11,0.12,10,120,116,107],[-1960,-1595,38,13,1.37,10,181,173,161],[-1290,1260,38,13,1.58,6,188,183,180],[-730,1989,26,19,0.85,6,140,135,123],[-1540,-546,17,29,1.37,7,177,173,168],[-1285,95,41,12,0.43,8,187,182,181],[-1066,1706,41,12,1.58,8,185,179,174],[-1096,1655,41,12,1.58,7,161,157,150],[-948,1778,41,12,1.53,7,156,150,142],[1044,1668,49,10,0.85,14,108,107,99],[-1650,2070,44,11,1.58,17,152,147,139],[384,-2513,11,44,0.59,11,130,126,117],[1217,2390,23,21,0.69,7,153,146,133],[-1692,2009,21,23,0.12,7,139,135,125],[2986,2044,23,21,0.22,7,116,112,103],[-2413,2070,37,13,1.53,6,154,149,140],[-1302,1795,12,40,1.58,7,188,183,180],[-1022,2750,16,30,0.12,7,151,147,140],[-799,2582,40,12,1.58,9,154,150,141],[-450,1412,17,28,1.43,8,157,149,135],[-1821,-2630,28,17,0.64,10,93,98,103],[-87,628,43,11,0.22,7,103,102,93],[-2095,2431,36,13,1.53,8,184,178,175],[-778,2639,26,18,1.58,9,152,147,138],[-2220,581,39,12,1.58,7,143,137,124],[-13,-2778,31,15,1.37,7,142,135,122],[-1514,1642,29,16,1.37,9,159,154,146],[-1267,1623,29,16,1.11,7,112,109,102],[-1673,2545,21,22,0.12,9,154,146,133],[-1734,-2835,24,19,1.58,9,182,177,175],[-1645,2593,19,24,1.58,7,185,180,177],[-659,-2023,24,19,1.58,12,134,129,119],[-711,-1903,19,24,0.27,8,118,113,102],[-2491,1950,41,11,1.58,11,177,172,166],[-2097,-1965,11,41,0.12,8,110,106,97],[-1657,-1836,41,11,0.06,8,112,109,100],[-493,-1318,30,15,0.59,7,155,147,130],[-1425,2873,25,18,1.43,7,142,137,126],[-553,892,10,45,1.58,7,133,127,115],[-2093,-1330,9,50,0.06,7,106,103,93],[-1694,1740,15,30,1.58,6,110,106,99],[3130,2198,16,28,1.58,7,129,124,115],[-467,437,12,37,0.17,6,165,159,149],[-846,-1593,12,37,0.27,6,102,99,93],[-509,2922,34,13,1.37,10,155,150,142],[-2341,-1095,17,26,1.11,7,128,124,113],[-2411,1652,34,13,1.58,8,105,105,97],[-1871,-2649,26,17,0.59,10,93,97,102],[-720,189,34,13,1.01,8,106,103,96],[-650,2038,17,26,0.06,17,107,105,96],[-1442,-654,21,21,0.8,8,192,188,187],[-1812,-1905,21,21,0.8,9,188,182,179],[-1217,2510,40,11,1.58,8,193,188,187],[-1169,2879,11,40,1.58,8,179,174,169],[-285,-462,11,40,0.43,8,155,148,135],[2430,2338,20,22,0.22,7,149,148,142],[-375,-265,11,40,0.38,14,142,136,124],[1352,1606,20,22,1.48,8,116,113,104],[-2497,22,19,23,1.58,6,156,152,148],[-895,2647,15,29,1.58,7,153,148,140],[-799,2176,29,15,1.58,6,140,137,134],[-758,-339,31,14,0.43,8,183,179,173],[2571,1646,14,31,0.06,6,106,103,95],[-1943,2132,16,27,1.53,7,187,182,181],[-612,2154,18,24,1.01,7,181,175,165],[-2137,-1776,24,18,0.12,6,167,159,145],[-896,1584,12,36,1.48,7,142,138,131],[-636,-2114,16,27,0.9,6,131,127,116],[-875,-626,27,16,0.33,6,110,104,101],[-503,1423,36,12,1.58,8,108,105,98],[2536,1533,18,24,1.58,8,113,110,102],[-2040,1954,43,10,1.58,7,130,127,117],[-488,2399,33,13,0.33,12,178,172,165],[-507,2710,39,11,1.58,6,164,158,147],[-894,-1985,17,25,0.27,8,178,174,169],[-2170,393,17,25,0.12,7,129,125,114],[-449,1835,25,17,1.37,12,139,135,126],[829,-1896,17,25,0.69,6,128,123,111],[-292,1860,17,25,0.38,8,117,114,104],[-1702,-1370,20,21,1.01,13,183,179,177],[-1609,154,21,20,1.58,8,185,180,176],[-1375,1201,20,21,1.58,6,185,180,177],[-1016,1716,30,14,1.58,8,180,174,169],[-702,2593,15,28,1.58,12,181,176,172],[-59,-2479,30,14,0.33,8,183,178,173],[1121,2301,20,21,0.95,7,175,168,160],[-2429,2430,42,10,1.58,7,154,150,141],[-183,1174,30,14,1.58,10,155,150,141],[-2527,2021,35,12,1.58,9,106,107,101],[-2099,2051,15,28,1.22,7,110,105,97],[-1089,-1122,30,14,1.58,6,106,103,95],[-1705,-1342,22,19,1.16,17,184,180,177],[-458,1508,19,22,1.58,11,181,176,170],[-2379,1705,11,38,1.58,7,152,149,146],[-931,2460,38,11,1.53,10,158,154,148],[1099,2081,22,19,1.11,8,144,154,164],[620,-1405,19,22,0.59,9,141,135,124],[-2076,-1229,11,38,0.12,7,103,102,95],[-1071,-2474,32,13,0.12,9,168,163,154],[-2010,1274,16,26,1.11,6,160,155,147],[-2460,256,26,16,0.9,6,120,115,104],[-1672,2408,13,32,0.12,10,105,102,94],[-1643,2820,26,16,1.58,8,115,114,103],[-880,-1283,23,18,0.33,8,182,179,176],[-1338,-2394,9,46,1.53,6,114,112,103],[-1750,1264,34,12,1.58,7,155,150,141],[1330,2114,24,17,0.8,6,146,140,125],[-213,266,24,17,0.27,7,104,100,91],[-165,1954,24,17,0.22,8,102,106,107],[-799,2517,29,14,1.53,7,178,173,166],[-2186,1818,27,15,1.58,6,146,141,131],[-1815,-1636,31,13,0.9,13,117,117,111],[-755,2568,20,20,1.58,9,173,168,163],[-2398,-1819,25,16,0.17,7,155,152,141],[-478,-448,16,25,1.16,9,161,155,147],[-387,-206,10,40,0.27,7,152,145,132],[-1507,1815,20,20,1.53,7,104,101,95],[623,-966,21,19,0.33,6,160,155,148],[-1115,-2110,18,22,1.58,7,182,178,174],[-2336,1262,36,11,1.58,8,153,147,138],[-2183,2011,22,18,1.58,7,155,151,144],[-500,283,18,22,1.58,7,164,156,144],[-2524,1774,11,36,0.22,6,137,132,120],[1274,2162,36,11,0.85,11,108,106,98],[-1647,2193,28,14,1.58,10,177,172,168],[-365,1963,17,23,0.59,8,179,172,158],[-2361,-2315,26,15,1.22,7,139,134,122],[-1770,-2415,10,39,1.11,9,110,108,97],[-1265,1388,30,13,1.48,11,107,104,96],[-2080,1313,12,32,0.12,6,155,151,145],[-1319,2395,32,12,1.58,7,153,147,138],[-665,2067,32,12,1.48,10,151,148,140],[-1717,-1991,12,32,0.54,10,113,109,98],[-978,1814,24,16,1.43,6,113,110,101],[1918,1040,24,16,1.43,9,122,117,108],[2532,1366,16,24,0.17,9,108,106,97],[-1367,2757,38,10,1.58,7,172,165,154],[234,-1086,19,20,0.8,8,184,179,176],[-2041,-1416,20,19,1.58,6,123,119,108],[-770,-1775,20,19,0.33,9,115,111,100],[-2384,-386,21,18,1.58,6,179,173,168],[-1675,-1367,21,18,1.11,9,185,181,179],[-894,-140,27,14,0.48,7,185,181,175],[-375,2474,21,18,1.58,14,184,176,172],[-935,2641,27,14,1.37,6,157,152,145],[-2179,2034,27,14,0.38,6,108,105,98],[2761,1772,18,21,1.58,13,112,109,100],[-2021,2796,29,13,1.58,7,157,151,139],[904,-2116,13,29,0.43,6,111,108,99],[3035,1903,29,13,1.58,9,109,106,99],[-1891,-2614,25,15,0.48,10,112,108,99],[-1723,2512,34,11,1.48,9,169,165,161],[-1850,-2167,22,17,1.11,8,141,135,121],[-1205,2571,22,17,1.27,8,144,138,129],[1045,1713,34,11,0.9,11,129,123,112],[-2239,2429,12,31,1.58,6,176,170,161],[-2036,1709,31,12,1.58,7,181,175,172],[-815,2758,31,12,1.58,6,175,170,165],[-1338,-1537,31,12,0.12,8,156,152,145],[550,-981,12,31,0.33,6,104,102,95],[2625,1490,31,12,1.43,7,113,108,100],[-634,2794,10,37,1.53,10,106,103,96],[-582,1178,23,16,1.22,10,175,171,168],[-1107,1133,14,26,0.8,11,151,146,137],[-916,2398,26,14,1.48,7,158,153,146],[-639,2066,26,14,1.58,17,151,147,138],[359,-2474,14,26,0.38,10,157,148,135],[-647,2640,26,14,1.32,6,140,135,127],[-1715,-2750,13,28,0.17,7,106,105,95],[-1647,195,33,11,1.01,10,117,117,112],[-1704,-1722,19,19,1.58,8,186,181,177],[2941,1917,19,19,1.58,8,184,181,181],[-1777,2499,18,20,1.58,8,185,180,176],[-1426,2525,15,24,1.53,8,177,172,166],[-1332,324,20,18,0.95,7,185,179,173],[-1231,1642,30,12,1.48,8,177,171,164],[-585,1617,20,18,1.37,10,144,138,126],[-1358,1530,45,8,0.06,6,104,102,95],[1358,1377,24,15,1.53,7,107,103,95],[-2398,483,21,17,1.27,6,154,148,135],[-1290,1844,16,22,1.58,8,180,174,168],[-2181,1965,16,22,1.43,6,155,151,143],[-715,2459,44,8,1.58,8,142,137,128],[-1604,1657,39,9,1.58,10,156,151,143],[-2452,1653,39,9,1.58,8,136,134,125],[-182,2411,39,9,0.43,13,103,106,104],[-2332,-385,25,14,1.58,6,177,172,167],[-728,-586,14,25,0.33,8,187,182,177],[-1571,2699,25,14,1.53,8,161,157,152],[-1294,2374,14,25,1.43,11,145,139,129],[475,-2433,10,35,0.17,6,132,128,115],[-1754,2892,29,12,1.58,7,155,150,143],[-1585,1770,29,12,1.58,7,157,150,141]]},
  xt = matchMedia("(prefers-reduced-motion: reduce)").matches,
  kt = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 820,
  ze = kt || /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1),
  ke = kt
    ? { phone: kt, byhand: ze, shadow: 1536, msaa: 4, post: !0, soft: !1, px: 1150000 }
    : { phone: kt, byhand: ze, shadow: 2560, msaa: 4, post: !0, soft: !0, mirror: !0, px: 2100000 };
// Lo que se ve encima de la animación. Los textos van sin punto final, como en toda la web
var INTERFAZ = `<canvas class="pu-c" aria-hidden="true"></canvas>
<div class="pu-say"><div class="pu-follow"><p class="pu-now"></p><ol class="pu-steps"></ol><button type="button" class="pu-again">Siguiente contenedor</button></div><p class="pu-count"><b class="pu-num">360</b> <span class="pu-box">contenedores</span> por descargar</p><p class="pu-plan">Cada color es una zona del patio</p></div>
<div class="pu-ui"><div class="pu-seg" role="group" aria-label="Vista"><button type="button" data-mode="port" aria-pressed="true">Puerto</button><button type="button" data-mode="one" aria-pressed="false">Un contenedor</button><button type="button" data-mode="ship" aria-pressed="false">Barco completo</button></div><button type="button" class="pu-cam" aria-label="Cámara automática" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg><span>Cámara automática</span></button></div>
<p class="pu-help"><span>Haz clic en un contenedor para seguirlo</span>Arrastra para girar la vista</p>
<div class="pu-tag pu-tag-to"><b></b><i></i></div><div class="pu-tag pu-tag-on"><b></b><i></i></div><div class="pu-tag pu-tag-me"><b></b><i></i></div>
<p class="pu-note" role="status"></p>
<button type="button" class="pu-pausa" aria-label="Pausar animación"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>
<div class="pu-line" aria-hidden="true"><i><b class="pu-bar"></b></i></div>`;

// raiz: el recuadro. Devuelve destruir(). Si el navegador le quita la memoria gráfica avisa con alPerder()
async function montar(raiz, { base = "", version = "", alPerder = () => {} } = {}) {
  if (typeof DecompressionStream > "u") return null;
  let pedir = async (n, tipo) => {
      let q = await fetch(base + n + "?v=" + version);
      if (!q.ok) throw new Error(n + " " + q.status);
      return tipo === "bin" ? new Uint8Array(await q.arrayBuffer()) : eo(await q.blob());
    },
    capa = document.createElement("div");
  capa.className = "pu-capa";
  capa.dataset.view = "port";
  capa.innerHTML = INTERFAZ;
  let at = (n) => capa.querySelector(".pu-" + n),
    L = at("c"),
    t = ye(L);
  if (!t) return null; // sin tarjeta gráfica queda la portada
  let fin = new AbortController(),
    señal = { signal: fin.signal };
  let o = ["mid", "far", "plate", "midm", "farm"],
    archivos = ["muelle", "lejos", "suelo", "muelle-m", "lejos-m"],
    [r, ...n] = await Promise.all([pedir("puerto-datos.bin", "bin").then(Ee), ...archivos.map((q) => pedir("puerto-" + q + ".webp"))]),
    e = {};
  o.forEach((c, p) => (e[c] = n[p]));
  raiz.append(capa); // con todo descargado
  let i = new Zt(r),
    x = new oe(t, i, e, V.tex, ke, V.roofs),
    a = V.start,
    b = 0,
    R = 1,
    m = 0,
    u = !1,
    E = !1,
    y = 1,
    T = 0,
    f = 0,
    s = () => L.clientHeight > L.clientWidth * 1.05,
    h = V.ship,
    F = i.M.ships[h].x + i.M.ships[h].l / 2,
    v = (c) => {
      let p = Math.sin(c / 16 - 0.4);
      return s()
        ? { x: F - 6, y: -8, z: 8, az: (-38 + 13 * p) * K, el: (31 + 3 * Math.sin(c / 23)) * K, d: 300 + 18 * Math.sin(c / 27) }
        : { x: F + 2, y: -6, z: 8, az: (-45 + 17 * p) * K, el: (23.5 + 3.5 * Math.sin(c / 23)) * K, d: 180 + 16 * Math.sin(c / 27) };
    },
    d = (c) => ({ ...c }),
    g = (c, p) => c + Math.atan2(Math.sin(p - c), Math.cos(p - c)),
    U = (c, p, _) => ({
      x: C(c.x, p.x, _),
      y: C(c.y, p.y, _),
      z: C(c.z, p.z, _),
      az: C(c.az, g(c.az, p.az), _),
      el: C(c.el, p.el, _),
      d: Math.exp(C(Math.log(c.d), Math.log(p.d), _)),
    }),
    B = "auto",
    z = 0,
    P = 0,
    l = { ...v(0), el: v(0).el + 1.6 * K, d: v(0).d * 1.16 },
    M = 0,
    w = xt ? 0 : 7,
    A = d(l),
    S = d(l),
    D = null;
  if (xt) ((A = v(0)), (S = d(A)));
  let q = (c) => (
      (c.x = I(c.x, -900, 1700)),
      (c.y = I(c.y, -900, 1100)),
      (c.z = I(c.z, 0, 90)),
      (c.d = I(c.d, 10, 2200)),
      (c.el = I(c.el, Math.max(-75 * K, Math.asin(I((1.6 - c.z) / c.d, -1, 1))), 88 * K)),
      c
    ),
    Z = 33,
    H = () => Z * K,
    Q = () => {
      if (((z = 0), B === "auto")) ((B = "free"), (A = d(S)));
    },
    At = (c) => {
      let p = i;
      if (c.k === "crane") {
        let N = p.Q[c.i];
        return { x: N.x, y: N.y, z: N.z + 3 };
      }
      if (c.k === "yard") {
        let N = p.C[c.i];
        return { x: N.x, y: N.y, z: N.z + 2 };
      }
      if (c.k === "car") {
        let N = p.A[c.i];
        return { x: N.x, y: N.y, z: 2.5, h: N.h };
      }
      let _ = p.S[c.i];
      return _ && { x: _.x + p.M.ships[c.i].l * 0.5, y: _.y, z: _.z + 4 };
    },
    re = {
      crane: { d: 26, el: 57, az: -90, f: 60 },
      yard: { d: 62, el: 36, az: -128 },
      car: { d: 36, el: 19, az: 180 },
      ship: { d: 330, el: 17, az: -132 },
    },
    Le = (c) => {
      let p = re[c.k];
      ((D = { k: c.k, i: c.i, az: c.k === "car" ? p.az * K : g(S.az, p.az * K), el: p.el * K, d: p.d * (s() ? 1.35 : 1), u: 0, from: d(S), h: null }),
        (B = "ride"),
        (z = 0));
    },
    mt = (c = "free") => {
      if (((D = null), (B = c), (A = d(S)), (z = 0), c === "auto")) ((l = d(S)), (M = 0), (w = 5));
    };
  function ne(c) {
    if (B === "auto") {
      ((P += xt ? 0 : c), (M += c));
      let p = mode === "port" ? v(P) : shot();
      ((A = M < w ? U(l, p, Ne(M / w)) : p), (S = d(A)));
      return;
    }
    if (B === "ride") {
      let p = At(D);
      if (!p) return mt("auto");
      if (((D.u = Math.min(1, D.u + c / 2.2)), (z += c), !1)) return mt("auto");
      if (p.h !== void 0)
        ((D.h = D.h === null ? p.h : g(D.h, p.h)), (D.hs = D.hs === void 0 ? p.h : D.hs + (g(D.hs, p.h) - D.hs) * (1 - Math.exp(-c * 3))));
      let _ = { x: p.x, y: p.y, z: p.z, az: D.az + (D.hs ?? 0), el: D.el, d: D.d },
        N = 1 - Math.exp(-c * (D.k === "car" ? 14 : 9));
      ((D.p = D.p ? { x: C(D.p.x, _.x, N), y: C(D.p.y, _.y, N), z: C(D.p.z, _.z, N) } : { x: _.x, y: _.y, z: _.z }),
        Object.assign(_, D.p),
        (S = D.u < 1 ? U(D.from, _, Ne(D.u)) : _));
      return;
    }
    (q(A), (S = U(S, A, 1 - Math.exp(-c * 11))));
  }
  let ie = (c) => {
      let p = (D && re[D.k].f) || (s() ? 46 : 33);
      Z += (p - Z) * (1 - Math.exp(-c * 2.5));
      let _ = Math.cos(S.el),
        N = [S.x, S.y, S.z],
        k = [S.x + S.d * _ * Math.cos(S.az), S.y + S.d * _ * Math.sin(S.az), Math.max(1.5, S.z + S.d * Math.sin(S.el))];
      if (D?.k === "crane" && D.u > 0.6) k[2] = C(k[2], Math.min(k[2], 40.6), I((D.u - 0.6) * 2.5));
      let W = O.mul(O.persp(H(), T / f, Math.max(1, S.d * 0.03), 40000), O.look(k, N));
      return { vp: W, iv: O.inv(W), eye: k, tgt: N, dist: S.d };
    },
    ot = null,
    // ---- views: the whole port, one container, or a whole ship and where it all goes ----
    mode = "port",
    touched = !1,
    story = null,
    tour = [],
    tourI = -1,
    job = null,
    jobT = 0,
    plan = null,
    planCur = -1,
    xm = 0,
    marks = new Map(),
    ui = at("ui"),
    tags = { me: at("tag-me"), to: at("tag-to"), on: at("tag-on") },
    stories = () => (story ??= new Story(i)),
    // lit: full brightness in the x-ray views. The rest is dimmed by the last shader, so nothing is drawn twice.
    mark = (b, rgb) => {
      let o = b * 24 + 16;
      if (!marks.has(b)) marks.set(b, x.bu.slice(o, o + 4));
      (x.bu.set(rgb, o), (x.bu[o + 3] = 255));
    },
    unmark = () => {
      for (let [b, c] of marks) x.bu.set(c, b * 24 + 16);
      (marks.clear(), (x.allDirty = !0));
    },
    fade = (n) => Math.max(0, 1 - n),
    cut = (t) => {
      if (Math.abs(t - a) < 1) return;
      ((a = t), (m = 0.75), (R = 0));
    },
    start = (tr, isTour, keepCam) => {
      unmark();
      let j = (job = stories().job(tr));
      ((job.tour = isTour), (jobT = 0));
      mark(j.b, HOT);
      for (let q of j.on) mark(q.b, ICE);
      ((x.allDirty = !0), x.xr.route(j.lines));
      j.total = j.path.reduce((s, p, k) => (k ? s + Math.hypot(p[0] - j.path[k - 1][0], p[1] - j.path[k - 1][1], p[2] - j.path[k - 1][2]) : 0), 0);
      let xs = j.path.map((p) => p[0]),
        ys = j.path.map((p) => p[1]);
      j.box = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      cut(j.start);
      j.follow = null;
      // a camera the viewer placed stays put when the next container comes up by itself
      if (!(keepCam && B === "free")) ((D = null), (B = "auto"), (l = d(S)), (M = 0), (w = 2.4));
    },
    next = (keepCam) => {
      if (!tour.length) tour = stories().tour(V.lo, V.hi, V.ship);
      let k = tourI + 1;
      if (job && !job.tour) k = tour.findIndex((tr) => tr.t0 > a + 30);
      ((tourI = k < 0 || k >= tour.length ? 0 : k), start(tour[tourI], !0, keepCam));
    },
    pickBox = (px, py) => {
      let iv = ot.iv,
        nx = (px / L.clientWidth) * 2 - 1,
        ny = 1 - (py / L.clientHeight) * 2,
        W = O.unproj(iv, [nx, ny, 0.5]),
        o = ot.eye,
        v = [W[0] - o[0], W[1] - o[1], W[2] - o[2]],
        n = Math.hypot(...v),
        best = 1e9,
        hit = -1;
      v = v.map((q) => q / n);
      for (let b = 0; b < i.nb; b++) {
        let p = story.pos(i.loc[b], a);
        if (!p) continue;
        let rx = o[0] - p.x,
          ry = o[1] - p.y,
          rz = o[2] - p.z,
          along = -(rx * v[0] + ry * v[1] + rz * v[2]);
        if (along < 0 || along > best + 8) continue;
        let off = rx * rx + ry * ry + rz * rz - along * along;
        if (off > 42) continue;
        let c = Math.cos(p.h),
          s = Math.sin(p.h),
          q = [c * rx + s * ry, -s * rx + c * ry, rz],
          e = [c * v[0] + s * v[1], -s * v[0] + c * v[1], v[2]],
          h = [story.len(b) / 2, 1.219, 1.2925],
          t0 = -1e9,
          t1 = 1e9;
        for (let k = 0; k < 3; k++) {
          let u = (-h[k] - q[k]) / e[k],
            z = (h[k] - q[k]) / e[k];
          ((t0 = Math.max(t0, Math.min(u, z))), (t1 = Math.min(t1, Math.max(u, z))));
        }
        if (t0 < t1 && t0 > 0 && t0 < best) ((best = t0), (hit = b));
      }
      return hit;
    },
    noteT = 0,
    note = (s) => {
      ((at("note").textContent = s), at("note").classList.add("on"), (noteT = 4));
    },
    followBox = (b) => {
      let tr = stories()
          .trips(b)
          .filter((q) => q.t0 > V.lo && q.t1 < V.hi + 600),
        n = tr.find((q) => q.t1 > a) ?? tr.at(-1);
      if (!n) return note("Ese contenedor no se mueve en esta simulación, prueba con otro");
      (setMode("one", !0), start(n, !1));
    },
    setPlan = () => {
      unmark();
      plan = stories().plan(wt);
      let xs = [...new Set(plan.map((q) => Math.round(q.p.x / 35.2)))].sort((p, q) => p - q);
      for (let q of plan) {
        q.col = PLAN[Math.round(((Math.round(q.p.x / 35.2) - xs[0]) / Math.max(1, xs.at(-1) - xs[0])) * (PLAN.length - 1))];
        mark(q.b, q.col);
      }
      ((x.allDirty = !0), (planCur = -1), (plan.ship = wt), x.xr.route([]));
      let c = i.M.ships[wt];
      plan.cx = c.x + c.l / 2;
    },
    setMode = (k, quiet) => {
      if (k === mode) return;
      (unmark(), (job = null), (plan = null), (x.xr.n = 0), (mode = k), x.xr.route([]));
      for (let e of ui.querySelectorAll("[data-mode]")) e.setAttribute("aria-pressed", e.dataset.mode === k);
      capa.dataset.view = k;
      ((D = null), (B = "auto"), (l = d(S)), (M = 0), (w = 2.4), (z = 0));
      if (k === "one" && !quiet) next();
      if (k === "ship") setPlan();
    },
    // who is working on this container right now
    lights = () => {
      let h = x.hl;
      for (let s of [h.Q, h.A, h.C, h.T]) s.clear();
      let on = (k) => {
        if (k >= 1000) h.T.add(k - 1000);
        else if (k >= 300) h.C.add(k - 300);
        else if (k >= 200) h.Q.add(k - 200);
        else if (k >= 100) h.A.add(k - 100);
      };
      if (job) {
        let g = job.legs;
        g.forEach((q, n) => {
          let k = story.kind(q.l),
            lead = k >= 1000 ? 60 : k >= 300 ? 110 : k >= 200 ? 1e9 : 70,
            end = n + 1 < g.length ? g[n + 1].t : job.t1;
          if (a > (job.on.length && n === 0 ? job.start - 1 : q.t - lead) && a < end + 14) on(k);
        });
        for (let q of job.on) if (a > q.t0 - 60 && a < (q.legs[1]?.t ?? q.t1) + 4) on(story.kind(q.legs[0].l));
      }
      if (plan) for (let q of plan) on(story.kind(i.loc[q.b]));
    },
    overlay = () => {
      let r = x.xr;
      r.n = 0;
      if (job) {
        let j = job,
          p = story.pos(i.loc[j.b], a);
        for (let q of j.on) {
          let u = story.pos(i.loc[q.b], a),
            k = story.kind(i.loc[q.b]);
          // once it is set down or on another truck it no longer matters
          if (u && (a < q.t0 || (k >= 200 && k < 400))) r.box(u, story.len(q.b), 0, ICE, 0.9);
          else if (marks.has(q.b) && a > q.t0 && x.bu[q.b * 24 + 19]) ((x.bu[q.b * 24 + 19] = 0), (x.allDirty = !0));
        }
        if (a > j.t0 + 3 && j.type !== "in") r.box(j.src, story.len(j.b), 2, HOT, 0.45);
        if (story.kind(j.to) <= 15 && a < j.t1) r.box(story.pos(j.to, a), story.len(j.b), 1, HOT, 1, 0.5);
        if (p) r.box(p, story.len(j.b), 0, HOT, 1, 0.06);
        ((r.now = a), (r.grow = xt ? 1e9 : I((jobT - 0.5) / 1.7) * (j.total + 10)));
      }
      if (plan)
        for (let q of plan) {
          if (i.mt.length && a < q.tr.t1) r.box(q.p, story.len(q.b), 2, q.col, 0.7);
        }
    },
    plural = (n, s) => n + " " + s + (n === 1 ? "" : s.endsWith("r") ? "es" : "s"),
    say = () => {
      let j = job,
        g = j.legs,
        left = j.on.filter((q) => a < (q.legs[1]?.t ?? q.t1)).length,
        k = -1;
      for (let n = 0; n < g.length; n++) if (a >= g[n].t) k = story.kind(g[n].l);
      let fromShip = j.type === "ship",
        steps = fromShip
          ? ["Despejar", "Grúa", "Camión autónomo", "Grúa de patio", "En su lugar"]
          : j.type === "out"
            ? ["Despejar", "Grúa de patio", "Camión", "En ruta"]
            : j.type === "in"
              ? ["Camión", "Grúa de patio", "En su lugar"]
              : ["Despejar", "Grúa de patio", "Nuevo lugar"],
        t = "",
        s = 0;
      if (!j.on.length && steps[0] === "Despejar") steps = steps.slice(1);
      let o = j.on.length && j.type !== "in" ? 1 : 0;
      if (a >= j.t1 - 0.5) {
        s = steps.length - 1;
        t = j.type === "out" ? "En su camión, saliendo del puerto" : "En su lugar" + (fromShip ? " en " + plural(Math.max(1, Math.round((j.t1 - j.t0) / 60)), "minuto") : "");
      } else if (k < 0) {
        s = 0;
        t = left
          ? left === j.on.length
            ? "El naranja está debajo: primero se " + (left === 1 ? "mueve " : "mueven ") + plural(left, "contenedor")
            : "Aún " + (left === 1 ? "queda " : "quedan ") + plural(left, "contenedor") + " encima"
          : fromShip
            ? "La grúa viene por él"
            : j.t0 - a > 60
              ? "Despejado, ahora espera su camión"
              : "La grúa de patio viene por él";
      } else if (k >= 1000) ((s = j.type === "in" ? 0 : o + 1), (t = j.type === "in" ? "Está llegando por carretera" : "En su camión, saliendo del puerto"));
      else if (k >= 300) ((s = fromShip ? o + 2 : j.type === "in" ? 1 : o), (t = j.type === "out" ? "La grúa de patio lo sube a su camión" : "La grúa de patio lo deja en su lugar"));
      else if (k >= 200) ((s = o), (t = "La grúa lo baja del barco"));
      else ((s = o + 1), (t = "Un camión autónomo lo lleva al patio"));
      return { t, s, steps };
    },
    sayKey = "",
    tagAt = (e, p, text, up = 0) => {
      if (!p || !ot || !text) return e.classList.remove("on");
      let q = O.proj(ot.vp, [p.x, p.y, p.z + 3]),
        W = L.clientWidth,
        H2 = L.clientHeight,
        px = (q[0] * 0.5 + 0.5) * W,
        py = Math.min((0.5 - q[1] * 0.5) * H2, 1e6);
      if (q[2] < 0) ((px = W - px), (py = H2));
      let cx = I(px, 70, W - 70),
        low = px < Math.min(W, 700) ? 200 : 70,
        cy = I(py, 110, H2 - low),
        off = Math.abs(cx - px) + Math.abs(cy - py) > 4,
        deg = off ? Math.round((Math.atan2(py - cy, px - cx) * 180) / Math.PI) : 0;
      (e.classList.add("on"), e.classList.toggle("off", off));
      e.style.transform = "translate(" + cx.toFixed(1) + "px," + (cy - up).toFixed(1) + "px)";
      if (off) e.lastElementChild.style.transform = "rotate(" + deg + "deg)";
      if (e.dataset.texto !== text) e.dataset.texto = e.firstElementChild.textContent = text;
    },
    words = () => {
      let c = at("cam");
      c.hidden = B === "auto";
      if (!job) {
        for (let e of Object.values(tags)) e.classList.remove("on");
        return;
      }
      let q = say(),
        key = q.t + q.s + q.steps.length;
      if (key !== sayKey) {
        ((sayKey = key), (at("now").textContent = q.t));
        at("steps").replaceChildren(
          ...q.steps.map((s, n) => {
            let e = document.createElement("li");
            ((e.textContent = s), (e.className = n < q.s ? "past" : n === q.s ? "here" : ""));
            return e;
          }),
        );
      }
      let me = story.pos(i.loc[job.b], a),
        top = job.on.find((q) => a < q.t0 + 25 && a < (q.legs[1]?.t ?? q.t1)),
        there = job.type !== "out" && a < job.t1;
      tagAt(tags.me, a < job.t1 - 1 || !there ? me : null, "Este");
      tagAt(tags.to, there ? story.pos(job.to, a) : null, "Va aquí");
      tagAt(tags.on, top ? story.pos(i.loc[top.b], a) : null, "Va primero", 30);
    },
    // the camera when nobody is steering it in an x-ray view
    shot = () => {
      let tall = s() ? 1.5 : 1;
      if (plan) return { x: plan.cx, y: 118, z: 0, az: (-66 + 9 * Math.sin(b / 19)) * K, el: 43 * K, d: 520 * tall };
      let j = job,
        [x0, x1, y0, y1] = j.box,
        wide = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: 0, az: -62 * K, el: 47 * K, d: I(Math.max((x1 - x0) * 1.35, (y1 - y0) * 1.7) + 80, 170, 900) * tall },
        me = story.pos(i.loc[j.b], a) ?? j.src,
        top = j.on.find((q) => a < (q.legs[1]?.t ?? q.t1)),
        u = top && story.pos(i.loc[top.b], a),
        loaded = a > j.t0,
        yard = story.kind(j.from) === 0 || (loaded && story.kind(i.loc[j.b]) >= 300),
        f = { x: me.x, y: me.y, z: me.z, d: (yard ? 84 : loaded ? 150 : 112) * tall, el: (yard ? 40 : 33) * K, az: (yard ? -58 : -52) * K };
      if (u) ((f.x = C(f.x, u.x, 0.4)), (f.y = C(f.y, u.y, 0.4)), (f.z = C(f.z, u.z, 0.4)));
      f.az += 6 * K * Math.sin(b / 11);
      let k = (j.follow ??= d(f)),
        e = 1 - Math.exp(-dt2 * 2.6);
      ((k.x += (f.x - k.x) * e), (k.y += (f.y - k.y) * e), (k.z += (f.z - k.z) * e), (k.d += (f.d - k.d) * e * 0.45), (k.el += (f.el - k.el) * e * 0.45), (k.az = C(k.az, f.az, e * 0.45)));
      let aim = (c, n) => ({ ...c, x: c.x + Math.cos(c.az) * c.d * n, y: c.y + Math.sin(c.az) * c.d * n });
      return U(aim(wide, 0.13), aim(k, 0.07), Ne((jobT - 2.7) / 1.8));
    },
    dt2 = 0.016,
    // sim seconds per real second: slow at the start, steady while something moves, fast through the waits
    jobPace = () => {
      if (jobT < 2.9) return 0.01;
      for (let [p, q] of job.busy) if (a >= p && a < q) return xt ? 10 : 14;
      return 80;
    },
    tick = (c) => {
      dt2 = c;
      let want = mode === "port" ? 0 : 1;
      ((xm = xt ? want : want > xm ? Math.min(1, xm + c * 1.6) : Math.max(want, xm - c * 1.6)), (x.xm = xm), (x.hl.on = mode !== "port"));
      if (noteT > 0 && (noteT -= c) <= 0) at("note").classList.remove("on");
      if (job) {
        if (!u || jobT < 2.9) jobT += c;
        if (a < job.start - 30 || a > job.t1 + 60) {
          let k = tour.findIndex((tr) => tr.t0 > a + 30);
          (stories(), (tourI = k < 0 ? -1 : k - 1), (job.tour = !0));
          let keep = vt;
          if (!keep) next(!0);
        } else if (a >= job.t1) {
          job.hold = (job.hold ?? 0) + (u ? 0 : c);
          if (job.hold > 3.2) next(!0);
        }
      }
      if (plan && plan.ship !== wt) setPlan();
    },
    Ce = () => (job ? jobPace() : plan ? (xt ? 20 : 90) : xt ? 20 : I(V.pace * Math.pow(S.d / (s() ? 295 : 175), 1.35), D ? { crane: 7, yard: 9, car: 7, ship: 60 }[D.k] : 6, V.pace)),
    Rt = V.pace,
    rt = new Map(),
    nt = null,
    ro = null;
  L.style.touchAction = "pan-y"; // en el celular, arrastrar hacia arriba o abajo mueve la página
  let dt = (c, p) => {
      Q();
      let _ = 3.1 / Math.min(900, Math.max(L.clientHeight, 500));
      if (B === "ride") ((D.az -= c * _), (D.el = I(D.el + p * _, 3 * K, 84 * K)));
      else ((A.az -= c * _), (A.el += p * _), q(A));
    },
    se = (c, p) => {
      if ((Q(), B === "ride")) mt();
      let _ = (2 * S.d * Math.tan(H() / 2)) / L.clientHeight,
        N = Math.cos(S.az),
        k = Math.sin(S.az),
        W = 1 / Math.max(0.35, Math.sin(S.el));
      ((A.x += (k * c - N * p * W) * _), (A.y += (-N * c - k * p * W) * _), q(A));
    },
    Ie = (c, p) => {
      let _ = O.inv(ot.vp),
        N = (c / L.clientWidth) * 2 - 1,
        k = 1 - (p / L.clientHeight) * 2,
        W = O.unproj(_, [N, k, 0.5]),
        G = ot.eye,
        et = [W[0] - G[0], W[1] - G[1], W[2] - G[2]];
      if (et[2] > -0.000001) return null;
      let bt = -G[2] / et[2];
      return [G[0] + et[0] * bt, G[1] + et[1] * bt];
    },
    Mt = (c, p, _) => {
      if ((Q(), B === "ride")) {
        D.d = I(D.d * c, 22, 500);
        return;
      }
      let N = Ie(p, _),
        k = A.d;
      if (((A.d *= c), q(A), N && Math.hypot(N[0] - A.x, N[1] - A.y) < 1500)) {
        let W = 1 - A.d / k;
        ((A.x += (N[0] - A.x) * W), (A.y += (N[1] - A.y) * W), q(A));
      }
    },
    qe = () => {
      let c = [];
      return (
        i.Q.forEach((p, _) => {
          for (let N of [p.z, 44]) c.push({ k: "crane", i: _, p: [p.x, p.y, N], w: 1 });
          for (let N of [3, 33]) c.push({ k: "crane", i: _, p: [p.x, N, 22], w: 1 });
        }),
        i.C.forEach((p, _) => {
          for (let N of [p.z, 20]) c.push({ k: "yard", i: _, p: [p.x, p.y, N], w: 1.1 });
        }),
        i.A.forEach((p, _) => {
          let N = (a + 9) / i.M.dt;
          if (Math.abs(i.at(_ * 3, N) / 10 - p.x) + Math.abs(i.at(_ * 3 + 1, N) / 10 - p.y) > 4)
            c.push({ k: "car", i: _, p: [p.x, p.y, 2], w: 1.15 });
        }),
        i.S.forEach((p, _) => {
          if (p) for (let N of [0.15, 0.5, 0.9]) c.push({ k: "ship", i: _, p: [p.x + i.M.ships[_].l * N, p.y - 8, p.z], w: 1.25 });
        }),
        c
      );
    },
    ae = (c, p, _) => {
      let N = null,
        k = _;
      for (let W of qe()) {
        let G = O.proj(ot.vp, W.p);
        if (G[2] < 0) continue;
        let et = Math.hypot((G[0] * 0.5 + 0.5) * L.clientWidth - c, (0.5 - G[1] * 0.5) * L.clientHeight - p) * W.w;
        if (et < k) ((k = et), (N = W));
      }
      return N;
    };
  (L.addEventListener("pointerdown", (c) => {
    (L.setPointerCapture(c.pointerId),
      rt.set(c.pointerId, { x: c.clientX, y: c.clientY, b: c.button, s: c.shiftKey || c.ctrlKey || c.metaKey }),
      (nt = rt.size === 1 && c.button === 0 ? { x: c.clientX, y: c.clientY, t: performance.now() } : null),
      (L.style.cursor = "grabbing"));
  }),
    L.addEventListener("pointermove", (c) => {
      let p = rt.get(c.pointerId);
      if (!p) {
        if (ot && c.pointerType === "mouse") L.style.cursor = mode !== "port" ? "pointer" : L.style.cursor;
        if (ot && c.pointerType === "mouse" && mode === "port") L.style.cursor = ae(c.offsetX, c.offsetY, 22) ? "pointer" : "grab";
        return;
      }
      let _ = c.clientX - p.x,
        N = c.clientY - p.y;
      if (nt && Math.hypot(c.clientX - nt.x, c.clientY - nt.y) > 7) nt = null;
      if (rt.size === 1) {
        if (nt) return;
        ((p.x = c.clientX), (p.y = c.clientY), p.b === 2 || p.b === 1 || p.s ? se(_, N) : dt(_, N));
        return;
      }
      if (rt.size === 2) {
        let k = [...rt].find(([It]) => It !== c.pointerId)[1],
          W = Math.hypot(p.x - k.x, p.y - k.y),
          G = Math.atan2(p.y - k.y, p.x - k.x);
        ((p.x = c.clientX), (p.y = c.clientY));
        let et = Math.hypot(p.x - k.x, p.y - k.y),
          bt = Math.atan2(p.y - k.y, p.x - k.x);
        if ((se(_ / 2, N / 2), W > 20 && et > 20)) {
          Mt(W / et, (p.x + k.x) / 2, (p.y + k.y) / 2);
          let It = Math.atan2(Math.sin(bt - G), Math.cos(bt - G));
          if (B === "free") A.az += It;
        }
      }
    }));
  let ce = (c) => {
    if (!rt.delete(c.pointerId)) return;
    if (nt && rt.size === 0 && c.type === "pointerup" && performance.now() - nt.t < 450 && ot) {
      let p = ae(c.offsetX, c.offsetY, c.pointerType === "mouse" ? 34 : 48);
      if (mode !== "port") {
        let h = (stories(), pickBox(c.offsetX, c.offsetY));
        if (h >= 0) followBox(h);
      } else if (p && !(D && D.k === p.k && D.i === p.i)) Le(p);
      else if (D) mt("auto");
    }
    if (((nt = null), !rt.size)) L.style.cursor = "grab";
  };
  (L.addEventListener("pointerup", ce),
    L.addEventListener("pointercancel", ce),
    L.addEventListener("contextmenu", (c) => c.preventDefault()),
    L.addEventListener(
      "wheel",
      (c) => {
        if (!c.ctrlKey) return; // la rueda sigue moviendo la página; el gesto de pellizco acerca
        (c.preventDefault(), Mt(Math.exp(I(c.deltaY * (c.deltaMode ? 18 : 1), -160, 160) * (c.ctrlKey ? 0.008 : 0.0016)), c.offsetX, c.offsetY));
      },
      { passive: !1 },
    ),
    L.addEventListener("dblclick", (c) => c.preventDefault()));
  ui.addEventListener("click", (c) => {
    let e = c.target.closest("button");
    if (!e) return;
    if (e.dataset.mode) setMode(e.dataset.mode);
    else if (e.id === "next") next();
    else if (e.id === "cam") mt("auto"), (w = 2);
  });
  at("again").addEventListener("click", () => next());
  let bp = at("pausa"),
    PAUSA = bp.innerHTML;
  bp.addEventListener("click", () => {
    u = !u;
    bp.innerHTML = u ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' : PAUSA;
    bp.setAttribute("aria-label", u ? "Seguir animación" : "Pausar animación");
  });
  let ct = at("line"),
    We = at("bar"),
    vt = !1,
    fe = 0,
    he = () => {
      (ct.classList.add("on"), at("help").classList.add("on"), clearTimeout(fe), (fe = setTimeout(() => (ct.classList.remove("on"), at("help").classList.remove("on")), 5000)));
    };
  (capa.addEventListener("pointermove", he), capa.addEventListener("pointerdown", () => ((touched = !0), he())));
  let ue = (c) => {
    let p = ct.getBoundingClientRect();
    ((a = C(V.lo, V.hi - 1, I((c.clientX - p.left) / p.width))), (R = 1), (m = 0));
  };
  (ct.addEventListener("pointerdown", (c) => {
    ((vt = !0), ct.setPointerCapture(c.pointerId), ue(c));
  }),
    ct.addEventListener("pointermove", (c) => vt && ue(c)));
  for (let c of ["pointerup", "pointercancel"]) ct.addEventListener(c, () => (vt = !1));
  let Tt = () => {
      let c = Math.min(devicePixelRatio || 1, 2),
        p = Math.max(1, L.clientWidth),
        _ = Math.max(1, L.clientHeight),
        N = Math.min(1, Math.sqrt(ke.px / (p * _ * c * c))) * c * y;
      if (((T = Math.round(p * N)), (f = Math.round(_ * N)), L.width !== T || L.height !== f))
        ((L.width = T), (L.height = f), (x.cw = T), (x.ch = f), x.size(T, f));
    },
    pt = 0,
    le = 0,
    xe = 0,
    Bt = 0,
    Ft = 0,
    Lt = 0,
    me = [1, 0.84, 0.7, 0.58, 0.5],
    ht = 0,
    de = !1,
    Ve = (c) => {
      if (de || c > 250 || ++xe < 30) return;
      if (((Bt += c), Ft++, Ft < 45)) return;
      let p = Bt / Ft;
      if (((Bt = Ft = 0), ht && Lt && p > Lt * 0.93 && p < 36)) {
        if (++le > 1) {
          ((de = !0), (ht = 0), (y = 1), (x.plain = !1), Tt());
          return;
        }
      } else le = 0;
      if (p > 20.5 && ht < me.length - 1) ((Lt = p), ht++, (y = me[ht]), (x.plain = ht >= 3), (xe = 0), Tt());
    },
    ve = "",
    wt = h,
    Oe = at("num"),
    He = () => {
      let c = i.M.ships,
        p = (k) => Math.abs(c[k].x + c[k].l / 2 - S.x);
      for (let k = 0; k < c.length; k++) if (p(k) < p(wt) - 40) wt = k;
      let _ = wt + ":" + i.cur;
      if (_ === ve) return;
      ve = _;
      let N = 0;
      for (let k = 0; k < i.nb; k++) if (i.P[0][i.loc[k]] === wt + 1) N++;
      ((Oe.textContent = N), (at("box").textContent = N === 1 ? "contenedor" : "contenedores"));
    },
    pe = (c) => {
      tick(c);
      if (((b += c), ne(c), (Rt += (Ce() - Rt) * (1 - Math.exp(-c * (job ? 5 : 2.2)))), !u && !vt)) {
        if (m)
          if (((m += c), m < 0.7)) R = 1 - m / 0.7;
          else {
            if (a > V.hi - 2) a = V.lo;
            if (((R = Math.min(1, (m - 0.7) / 0.9)), m > 1.6)) ((m = 0), (R = 1));
          }
        if (((a = Math.min(V.hi, a + c * Rt)), a >= V.hi && !m)) m = 0.000001;
      }
      if (job || plan) (i.seek(a), lights(), overlay());
      (x.stand(a, S.d, xt || u || vt || job ? 0 : Rt / 60),
        (ot = ie(c)),
        words(),
        x.draw(ot, b, R, a / i.T),
        (We.style.transform = "scaleX(" + I((a - V.lo) / (V.hi - V.lo)).toFixed(5) + ")"),
        He());
    },
    no = (c) => {
      (ne(0.0001), x.stand(a, S.d, c), (ot = ie(9)), x.draw(ot, b, 1, a / i.T));
    },
    Ct = (c) => {
      if (E || document.hidden) {
        pt = 0;
        return;
      }
      let p = pt ? c - pt : 16;
      ((pt = c), Tt(), Ve(p), pe(Math.min(0.05, p / 1000)), requestAnimationFrame(Ct));
    },
    be = () => {
      if (!E && !document.hidden && !pt) requestAnimationFrame(Ct);
    };
  let vigia = null,
    primera = 0,
    destruir = () => {
      if (fin.signal.aborted) return;
      (fin.abort(), (E = !0), vigia?.disconnect(), clearTimeout(primera), clearTimeout(fe), capa.remove());
      t.getExtension("WEBGL_lose_context")?.loseContext(); // suelta la memoria gráfica
    };
  if ((document.addEventListener("visibilitychange", be, señal), "IntersectionObserver" in window))
    (vigia = new IntersectionObserver((c) => {
      if (fin.signal.aborted) return;
      ((E = !c.at(-1).isIntersecting), be());
    })).observe(L);
  (L.addEventListener("webglcontextlost", (c) => {
    if (fin.signal.aborted) return;
    (destruir(), alPerder());
  }),
    Tt(),
    pe(0.001),
    he(),
    (primera = setTimeout(() => mode === "port" && !touched && setMode("one"), 2600)),
    capa.classList.add("on"),
    requestAnimationFrame(Ct));
  return { destruir };
}
window.FypPuerto = { montar };
})();
