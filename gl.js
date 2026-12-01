import * as t from "three";

import { EffectComposer as e } from "three/addons/postprocessing/EffectComposer.js";

import { RenderPass as n } from "three/addons/postprocessing/RenderPass.js";

import { UnrealBloomPass as o } from "three/addons/postprocessing/UnrealBloomPass.js";

import { OutputPass as a } from "three/addons/postprocessing/OutputPass.js";

import { RoomEnvironment as r } from "three/addons/environments/RoomEnvironment.js";

import { RoundedBoxGeometry as i } from "three/addons/geometries/RoundedBoxGeometry.js";

const s = window.__demo, l = matchMedia("(prefers-reduced-motion: reduce)").matches, c = (() => {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch (t) {
    return !1;
  }
})();

if (!(s && c)) window.__bootGaveUp = !0, window.__bootDone && window.__bootDone(); else try {
  window.__glStarted = !0;
  await async function() {
    try {
      await Promise.race([ Promise.all([ "700 40px Sora", "600 30px Manrope", "500 30px Manrope" ].map(t => document.fonts.load(t))), new Promise(t => setTimeout(t, 1500)) ]);
    } catch (t) {}
    const c = "Sora, Manrope, 'Segoe UI', sans-serif", p = "Manrope, 'Segoe UI', sans-serif", h = "italic 500 46px 'Brush Script MT','Segoe Script',cursive", m = "#8FCBFF", u = "#93ADD3", f = "#EAF3FF", w = "#62DAFF", g = "#5CF0B5", y = new t.Color(8378623), M = s.inr, v = matchMedia("(pointer:coarse)").matches, glWeak = (() => {
      // Integrated laptop graphics (e.g. Intel UHD) can't keep up with bloom and
      // real glass at full-screen sizes, and stutter or flash black in Chrome.
      // Those get the lighter mode at a lower internal resolution.
      try {
        const g = document.createElement("canvas").getContext("webgl2"), x = g && g.getExtension("WEBGL_debug_renderer_info"), r = x ? String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)) : "", lc = g && g.getExtension("WEBGL_lose_context");
        return lc && lc.loseContext(), /Intel|UHD|Iris|HD Graphics|Mali|Adreno|PowerVR|SwiftShader|llvmpipe|Basic Render/i.test(r);
      } catch (t) {
        return !1;
      }
    })(), b = v || glWeak || innerWidth <= 980 || (navigator.deviceMemory || 8) <= 4;
    let S = Math.min(glWeak ? 1 : b ? 1.25 : 1.5, window.devicePixelRatio || 1);
    const x = () => P.clientWidth || innerWidth, C = () => P.clientHeight || innerHeight, P = document.createElement("canvas");
    P.id = "gl", P.setAttribute("aria-hidden", "true"), document.body.prepend(P), P.addEventListener("webglcontextlost", t => {
      t.preventDefault(), d();
    });
    const B = document.createElement("div");
    B.id = "glveil", B.setAttribute("aria-hidden", "true"), document.body.prepend(B);
    const E = new t.WebGLRenderer({
      canvas: P,
      antialias: !0,
      // alpha keeps Chrome from turning this full-screen canvas into a hardware
      // overlay, which caused black rectangles to flash on some Windows GPUs.
      alpha: !0,
      powerPreference: "high-performance"
    });
    E.setPixelRatio(S), E.setSize(x(), C(), !1), E.setClearColor(198418, 1), E.toneMapping = t.ACESFilmicToneMapping, 
    E.toneMappingExposure = 1.1;
    const T = E.capabilities.getMaxAnisotropy(), A = new t.Scene;
    A.background = new t.Color(198418), A.fog = new t.FogExp2(198418, .03);
    const G = new t.PMREMGenerator(E);
    A.environment = G.fromScene(new r, .04).texture, A.environmentIntensity = .55;
    const R = new t.PerspectiveCamera(34, x() / C(), .8, 200);
    let F = null, D = null;
    b || (F = new e(E), F.setPixelRatio(S), F.setSize(x(), C()), F.addPass(new n(A, R)), 
    D = new o(new t.Vector2(x(), C()), .62, .5, .8), F.addPass(D), F.addPass(new a));
    const k = () => {
      F ? F.render() : E.render(A, R);
    };
    A.add(new t.AmbientLight(3824272, .5));
    const I = new t.DirectionalLight(11065087, 1.1);
    I.position.set(-6, 10, 9), A.add(I);
    const W = new t.DirectionalLight(3902719, 1.4);
    function z(t, e) {
      const n = document.createElement("canvas");
      return n.width = t, n.height = e, n;
    }
    function L(e) {
      const n = new t.CanvasTexture(e);
      return n.colorSpace = t.SRGBColorSpace, n.anisotropy = T, n;
    }
    function _(t, e, n, o, a) {
      t.save(), t.font = a.font || (a.it ? "italic " : "") + (a.w || 500) + " " + a.s + "px " + (a.f || p), 
      t.fillStyle = a.c || f, t.textAlign = a.a || "left", t.textBaseline = "alphabetic", 
      "letterSpacing" in t && (t.letterSpacing = (a.ls || 0) + "px"), a.glow && (t.shadowColor = a.glow, 
      t.shadowBlur = a.gb || 22), t.fillText(e, n, o), t.restore();
    }
    function V(t, e, n, o, a, r) {
      t.save(), t.strokeStyle = "rgba(120,205,255," + a + ")", t.lineWidth = r ? 3 : 2, 
      r && (t.shadowColor = "rgba(120,205,255,.9)", t.shadowBlur = 12), t.beginPath(), 
      t.moveTo(e, o), t.lineTo(n, o), t.stroke(), t.restore();
    }
    function U(t, e, n, o) {
      t.save(), t.fillStyle = "#2BD99A", t.shadowColor = "rgba(43,217,154,.9)", t.shadowBlur = 16, 
      t.beginPath(), t.arc(e, n, o, 0, 7), t.fill(), t.shadowBlur = 0, t.strokeStyle = "#03101F", 
      t.lineWidth = .28 * o, t.lineCap = "round", t.lineJoin = "round", t.beginPath(), 
      t.moveTo(e - .45 * o, n + .02 * o), t.lineTo(e - .1 * o, n + .38 * o), t.lineTo(e + .48 * o, n - .36 * o), 
      t.stroke(), t.restore();
    }
    W.position.set(8, 4, -6), A.add(W);
    const O = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    function j(t, e, n) {
      const o = t.getContext("2d");
      o.clearRect(0, 0, t.width, t.height), o.save(), o.scale(t.width / 1024, t.width / 1024), 
      _(o, "Tax invoice", 64, 132, {
        s: 74,
        w: 700,
        f: c
      }), _(o, e.no + ", 1 Dec 2026", 66, 184, {
        s: 30,
        c: u
      }), _(o, e.seller.name, 960, 120, {
        s: 30,
        w: 700,
        a: "right"
      }), _(o, "GSTIN " + e.seller.gstin, 960, 162, {
        s: 24,
        c: u,
        a: "right"
      }), _(o, "BILLED TO", 64, 276, {
        s: 22,
        w: 700,
        c: m,
        ls: 4
      }), _(o, e.cust.name, 64, 320, {
        s: 32,
        w: 600
      }), _(o, e.cust.city + ", " + e.cust.state, 64, 362, {
        s: 26,
        c: u
      }), _(o, "DUE DATE", 610, 276, {
        s: 22,
        w: 700,
        c: m,
        ls: 4
      }), _(o, "16 Dec 2026", 610, 320, {
        s: 32,
        w: 600
      }), _(o, "UPI or bank transfer", 610, 362, {
        s: 26,
        c: u
      });
      let a = 462;
      _(o, "ITEM", 64, a, {
        s: 22,
        w: 700,
        c: m,
        ls: 3
      }), _(o, "QTY", 700, a, {
        s: 22,
        w: 700,
        c: m,
        ls: 3,
        a: "right"
      }), _(o, "AMOUNT", 960, a, {
        s: 22,
        w: 700,
        c: m,
        ls: 3,
        a: "right"
      }), V(o, 64, 960, a + 22, .55), e.lines.forEach(t => {
        a += 80, _(o, t.d.length > 30 ? t.d.slice(0, 29) + "…" : t.d, 64, a, {
          s: 30
        }), _(o, t.q.toLocaleString("en-IN"), 700, a, {
          s: 30,
          a: "right"
        }), _(o, M(t.q * t.r), 960, a, {
          s: 30,
          a: "right"
        }), V(o, 64, 960, a + 30, .16);
      }), a += 100;
      [ [ "Subtotal", M(e.sub) ] ].concat(e.intra ? [ [ "CGST 9%", M(e.half) ], [ "SGST 9%", M(e.half) ] ] : [ [ "IGST 18%", M(e.gst) ] ]).forEach(t => {
        _(o, t[0], 560, a, {
          s: 28,
          c: u
        }), _(o, t[1], 960, a, {
          s: 28,
          a: "right"
        }), a += 48;
      }), V(o, 560, 960, a - 14, .8, !0), a += 52, _(o, "Total", 560, a, {
        s: 44,
        w: 700,
        f: c
      }), _(o, M(e.total), 960, a, {
        s: 52,
        w: 700,
        f: c,
        c: w,
        a: "right",
        glow: "rgba(92,214,255,.95)",
        gb: 26
      }), _(o, e.seller.name, 64, 1268, {
        font: h,
        c: "#BFE6FF"
      }), n && (o.save(), o.translate(760, 1205), o.rotate(-.16), o.strokeStyle = g, o.lineWidth = 7, 
      o.shadowColor = g, o.shadowBlur = 24, o.beginPath(), o.roundRect(-160, -62, 320, 110, 20), 
      o.stroke(), _(o, "PAID", 0, 22, {
        s: 70,
        w: 800,
        f: c,
        c: g,
        a: "center",
        ls: 10,
        glow: g
      }), o.restore()), o.restore();
    }
    function q(t, e) {
      const n = t.getContext("2d");
      n.clearRect(0, 0, t.width, t.height), _(n, "BANK CREDIT", 54, 92, {
        s: 30,
        w: 700,
        c: m,
        ls: 6
      }), _(n, "+" + M(e.total), 54, 214, {
        s: 92,
        w: 700,
        f: c,
        c: g,
        glow: "rgba(43,217,154,.9)",
        gb: 30
      }), _(n, ("bank" === e.method ? "Bank transfer" : "UPI") + " note contains " + e.no, 54, 282, {
        s: 34,
        c: u
      }), n.save(), n.fillStyle = "rgba(120,205,255,.15)", n.beginPath(), n.roundRect(54, 330, t.width - 108, 16, 8), 
      n.fill();
      const o = n.createLinearGradient(54, 0, t.width - 54, 0);
      o.addColorStop(0, "#2E8CFF"), o.addColorStop(1, "#2BD99A"), n.fillStyle = o, n.shadowColor = "#2BD99A", 
      n.shadowBlur = 18, n.beginPath(), n.roundRect(54, 330, t.width - 108, 16, 8), n.fill(), 
      n.restore();
    }
    function N(t) {
      const e = t.getContext("2d");
      e.clearRect(0, 0, t.width, t.height), _(e, "CHECKS PASSED", 54, 92, {
        s: 30,
        w: 700,
        c: m,
        ls: 6
      }), _(e, "4 of 4", 54, 204, {
        s: 86,
        w: 700,
        f: c,
        glow: "rgba(92,214,255,.7)"
      }), [ "Amount", "Invoice number", "Payer", "Not a duplicate" ].forEach((t, n) => {
        const o = 290 + 74 * n;
        U(e, 78, o - 12, 22), _(e, t, 122, o, {
          s: 36,
          c: "#C9DBF5"
        });
      });
    }
    function H(t, e, n) {
      const o = t.getContext("2d"), a = t.width;
      o.clearRect(0, 0, a, t.height), _(o, "INVOICE SETTLED", 54, 92, {
        s: 30,
        w: 700,
        c: m,
        ls: 6
      });
      const r = a / 2, i = 330, s = 150;
      o.save(), o.lineWidth = 26, o.strokeStyle = "rgba(120,205,255,.15)", o.beginPath(), 
      o.arc(r, i, s, 0, 7), o.stroke(), o.strokeStyle = w, o.lineCap = "round", o.shadowColor = "rgba(92,214,255,1)", 
      o.shadowBlur = 26, o.beginPath(), o.arc(r, i, s, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * Math.max(.001, e)), 
      o.stroke(), o.restore(), _(o, Math.round(100 * e) + "%", r, i + 22, {
        s: 76,
        w: 700,
        f: c,
        a: "center"
      }), _(o, n.no + " paid", r, i + 74, {
        s: 30,
        c: "#A8D2FF",
        a: "center"
      });
    }
    function X(t, e, n, o) {
      t.save(), t.fillStyle = "#fff", t.shadowColor = "rgba(92,214,255,.8)", t.shadowBlur = 24, 
      t.beginPath(), t.roundRect(e - 16, n - 16, o + 32, o + 32, 18), t.fill(), t.shadowBlur = 0;
      const a = 25, r = o / a;
      let i = 1043;
      const s = () => (i = 1664525 * i + 1013904223 >>> 0, i / 4294967296);
      t.fillStyle = "#0A1630";
      for (let o = 0; o < a; o++) for (let i = 0; i < a; i++) {
        !(i < 8 && o < 8 || i > a - 9 && o < 8 || i < 8 && o > a - 9) && s() > .52 && t.fillRect(e + i * r, n + o * r, r + .5, r + .5);
      }
      [ [ 0, 0 ], [ a - 7, 0 ], [ 0, a - 7 ] ].forEach(o => {
        t.fillRect(e + o[0] * r, n + o[1] * r, 7 * r, 7 * r), t.fillStyle = "#fff", t.fillRect(e + (o[0] + 1) * r, n + (o[1] + 1) * r, 5 * r, 5 * r), 
        t.fillStyle = "#0A1630", t.fillRect(e + (o[0] + 2) * r, n + (o[1] + 2) * r, 3 * r, 3 * r);
      }), t.restore();
    }
    function Y(t, e) {
      const n = t.getContext("2d"), o = t.width, a = t.height;
      if (n.clearRect(0, 0, o, a), _(n, "10:42", 60, 80, {
        s: 30,
        w: 600,
        c: "#C9DBF5"
      }), _(n, "5G  88%", o - 60, 80, {
        s: 30,
        w: 600,
        c: "#C9DBF5",
        a: "right"
      }), e.paid) return n.save(), n.translate(o / 2, .42 * a), U(n, 0, 0, 96), n.restore(), 
      _(n, "Payment sent", o / 2, .42 * a + 190, {
        s: 58,
        w: 700,
        f: c,
        a: "center"
      }), _(n, M(e.total) + " to " + e.seller.name, o / 2, .42 * a + 250, {
        s: 30,
        c: u,
        a: "center"
      }), void _(n, "for " + e.no, o / 2, .42 * a + 292, {
        s: 30,
        c: u,
        a: "center"
      });
      _(n, e.seller.name + ", " + e.no, 60, 170, {
        s: 30,
        c: u
      }), _(n, M(e.total), 60, 270, {
        s: 92,
        w: 700,
        f: c,
        glow: "rgba(92,214,255,.6)"
      }), _(n, "Due 16 Dec 2026", 60, 326, {
        s: 30,
        c: "#C9DBF5"
      }), n.save(), n.fillStyle = "rgba(255,255,255,.07)", n.beginPath(), n.roundRect(60, 376, o - 120, 84, 20), 
      n.fill(), n.fillStyle = "rgba(46,140,255,.45)", n.shadowColor = "rgba(92,214,255,.8)", 
      n.shadowBlur = 18, n.beginPath(), n.roundRect(66, 382, (o - 132) / 2, 72, 16), n.fill(), 
      n.restore(), _(n, "UPI", 66 + (o - 132) / 4, 430, {
        s: 32,
        w: 700,
        a: "center"
      }), _(n, "Bank transfer", o - 66 - (o - 132) / 4, 430, {
        s: 32,
        w: 600,
        c: u,
        a: "center"
      }), X(n, o / 2 - 170, 520, 340), _(n, "Pay to", 60, 980, {
        s: 30,
        c: u
      }), _(n, "demopack@sample", o - 60, 980, {
        s: 30,
        w: 700,
        a: "right"
      }), V(n, 60, o - 60, 1006, .18), _(n, "Note", 60, 1052, {
        s: 30,
        c: u
      }), _(n, e.no, o - 60, 1052, {
        s: 30,
        w: 700,
        a: "right"
      }), n.save();
      const r = n.createLinearGradient(0, 1110, 0, 1230);
      r.addColorStop(0, "#43A8FF"), r.addColorStop(1, "#1667E0"), n.fillStyle = r, n.shadowColor = "rgba(92,200,255,.9)", 
      n.shadowBlur = 30, n.beginPath(), n.roundRect(60, 1110, o - 120, 120, 26), n.fill(), 
      n.restore(), _(n, "Pay " + M(e.total), o / 2, 1186, {
        s: 44,
        w: 700,
        a: "center"
      });
    }
    function K(t, e, n) {
      const o = t.getContext("2d"), a = t.width;
      o.clearRect(0, 0, a, t.height), _(o, "OPEN INVOICE", 54, 92, {
        s: 30,
        w: 700,
        c: m,
        ls: 6
      }), _(o, e.no, 54, 196, {
        s: 80,
        w: 700,
        f: c
      }), _(o, e.cust.name, 54, 256, {
        s: 34,
        c: "#C9DBF5"
      }), _(o, "Due 16 Dec 2026", 54, 302, {
        s: 30,
        c: u
      }), _(o, M(e.total), 54, 430, {
        s: 86,
        w: 700,
        f: c,
        c: n ? g : w,
        glow: n ? "rgba(43,217,154,.9)" : "rgba(92,214,255,.9)",
        gb: 28
      }), o.save(), o.fillStyle = n ? "rgba(43,217,154,.2)" : "rgba(108,196,255,.18)", 
      o.shadowColor = n ? g : "#7CCBFF", o.shadowBlur = 18, o.beginPath(), o.roundRect(54, 490, n ? 190 : 170, 64, 32), 
      o.fill(), o.restore(), _(o, n ? "Paid" : "Sent", n ? 149 : 139, 534, {
        s: 34,
        w: 700,
        c: n ? g : "#9CD8FF",
        a: "center"
      }), n && (U(o, a - 120, 160, 56), _(o, "Matched to the bank credit", 54, 630, {
        s: 32,
        c: "#C9F7E4"
      }));
    }
    const Q = [];
    function J(e) {
      const n = new t.MeshPhysicalMaterial({
        color: e || 11787519,
        metalness: 0,
        roughness: .08,
        transmission: b ? 0 : 1,
        transparent: b,
        opacity: b ? .4 : 1,
        thickness: .55,
        ior: 1.46,
        clearcoat: 1,
        clearcoatRoughness: .05,
        attenuationColor: new t.Color(2846678),
        attenuationDistance: 1.4,
        specularIntensity: 1,
        envMapIntensity: 1.4
      });
      return Q.push(n), n;
    }
    const Z = e => new t.MeshBasicMaterial({
      color: y.clone().multiplyScalar(e),
      toneMapped: !1
    }), $ = (e, n, o) => new t.MeshBasicMaterial({
      map: e,
      color: (o || new t.Color(1, 1, 1)).clone().multiplyScalar(n),
      transparent: !0,
      blending: t.AdditiveBlending,
      depthWrite: !1,
      toneMapped: !1,
      side: t.DoubleSide
    });
    function tt(e, n, o) {
      const a = new t.Shape, r = -e / 2, i = -n / 2;
      return a.moveTo(r + o, i), a.lineTo(r + e - o, i), a.quadraticCurveTo(r + e, i, r + e, i + o), 
      a.lineTo(r + e, i + n - o), a.quadraticCurveTo(r + e, i + n, r + e - o, i + n), 
      a.lineTo(r + o, i + n), a.quadraticCurveTo(r, i + n, r, i + n - o), a.lineTo(r, i + o), 
      a.quadraticCurveTo(r, i, r + o, i), a;
    }
    const et = L((() => {
      const t = z(64, 64), e = t.getContext("2d"), n = e.createRadialGradient(32, 32, 0, 32, 32, 32);
      return n.addColorStop(0, "rgba(255,255,255,1)"), n.addColorStop(.25, "rgba(170,225,255,.6)"), 
      n.addColorStop(1, "rgba(120,200,255,0)"), e.fillStyle = n, e.fillRect(0, 0, 64, 64), 
      t;
    })()), nt = [];
    function ot(e, n, o, a) {
      a = a || {};
      const r = new t.Group, i = a.depth || .12, s = Math.min(a.r || .16, .1 * e), l = new t.ExtrudeGeometry(tt(e, n, s), {
        depth: i,
        bevelEnabled: !0,
        bevelThickness: .03,
        bevelSize: .03,
        bevelSegments: 4,
        curveSegments: 12
      });
      l.translate(0, 0, -i / 2), r.add(new t.Mesh(l, J(a.tint)));
      const c = new t.Mesh(new t.ShapeGeometry(tt(e - .02, n - .02, s), 10), new t.MeshBasicMaterial({
        color: 399418,
        transparent: !0,
        opacity: null == a.shade ? .5 : a.shade,
        depthWrite: !1
      }));
      if (c.position.z = i / 2 + .05, c.material.polygonOffset = !0, c.material.polygonOffsetFactor = -2, 
      c.material.polygonOffsetUnits = -2, r.add(c), o) {
        const a = new t.Mesh(new t.PlaneGeometry(e, n), new t.MeshBasicMaterial({
          map: o,
          color: new t.Color(.86, .86, .86),
          transparent: !0,
          depthWrite: !1,
          toneMapped: !1
        }));
        a.position.z = i / 2 + .065, a.material.polygonOffset = !0, a.material.polygonOffsetFactor = -4, 
        a.material.polygonOffsetUnits = -4, a.renderOrder = 2, r.add(a), nt.push({
          m: a.material,
          s: c.material,
          so: c.material.opacity,
          g: r
        });
      }
      const d = tt(e + .02, n + .02, s + .01);
      d.holes.push(tt(e - .03, n - .03, Math.max(.02, s - .015)));
      const p = new t.Mesh(new t.ShapeGeometry(d, 12), new t.MeshBasicMaterial({
        color: y.clone().multiplyScalar(a.glow || 1.9),
        toneMapped: !1,
        transparent: !0,
        depthWrite: !1
      }));
      p.position.z = i / 2 + .075, p.renderOrder = 3, r.add(p);
      const h = p.clone();
      return h.material = p.material.clone(), h.material.color.multiplyScalar(.35), h.position.z = -i / 2 - .06, 
      r.add(h), r.userData.frame = p, r;
    }
    const at = L((() => {
      const t = z(512, 512), e = t.getContext("2d");
      e.translate(256, 256), e.strokeStyle = "rgba(150,220,255,1)", e.shadowColor = "rgba(120,210,255,1)", 
      e.shadowBlur = 20, e.lineWidth = 7, e.beginPath(), e.arc(0, 0, 238, 0, 7), e.stroke(), 
      e.lineWidth = 2, e.beginPath(), e.arc(0, 0, 150, 0, 7), e.stroke();
      const n = e.createRadialGradient(0, 0, 0, 0, 0, 130);
      return n.addColorStop(0, "rgba(200,240,255,1)"), n.addColorStop(.45, "rgba(60,150,255,.5)"), 
      n.addColorStop(1, "rgba(40,120,255,0)"), e.fillStyle = n, e.beginPath(), e.arc(0, 0, 130, 0, 7), 
      e.fill(), t;
    })()), rt = L((() => {
      const t = z(512, 512), e = t.getContext("2d");
      return e.translate(256, 256), e.strokeStyle = "rgba(150,220,255,.95)", e.shadowColor = "rgba(120,210,255,1)", 
      e.shadowBlur = 14, e.lineWidth = 5, e.setLineDash([ 26, 18 ]), e.beginPath(), e.arc(0, 0, 196, 0, 7), 
      e.stroke(), e.lineWidth = 3, e.setLineDash([ 6, 10 ]), e.beginPath(), e.arc(0, 0, 112, 0, 7), 
      e.stroke(), t;
    })()), it = new t.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: t.AdditiveBlending,
      side: t.DoubleSide,
      uniforms: {
        uT: {
          value: 0
        },
        uC: {
          value: new t.Color(6080767)
        }
      },
      vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform float uT;uniform vec3 uC;varying vec2 vUv;void main(){float a=pow(1.-vUv.y,1.7)*.34*(.85+.15*sin(uT*3.+vUv.y*12.));float s=.75+.25*sin(vUv.x*80.+uT*2.);gl_FragColor=vec4(uC*a*s*.85,1.);}"
    }), st = [];
    function lt(e, n, o) {
      const a = new t.Group;
      a.position.set(e, 0, n), a.scale.setScalar(o || 1);
      const r = new t.Mesh(new t.CylinderGeometry(1.55, 1.78, .34, 72), new t.MeshStandardMaterial({
        color: 726832,
        metalness: .9,
        roughness: .26
      }));
      r.position.y = .17, a.add(r);
      const i = new t.Mesh(new t.CylinderGeometry(1.95, 2.05, .08, 72), new t.MeshStandardMaterial({
        color: 462879,
        metalness: .8,
        roughness: .35
      }));
      i.position.y = .04, a.add(i);
      const s = new t.Mesh(new t.TorusGeometry(1.56, .022, 8, 160), Z(2));
      s.rotation.x = Math.PI / 2, s.position.y = .34, a.add(s);
      const l = new t.Mesh(new t.TorusGeometry(2, .012, 8, 160), Z(1.4));
      l.rotation.x = Math.PI / 2, l.position.y = .08, a.add(l);
      const c = new t.Mesh(new t.CircleGeometry(1.5, 72), $(at, .95));
      c.rotation.x = -Math.PI / 2, c.position.y = .345, a.add(c);
      const d = new t.Mesh(new t.CircleGeometry(1.5, 72), $(rt, 1));
      d.rotation.x = -Math.PI / 2, d.position.y = .35, a.add(d);
      const p = new t.Mesh(new t.RingGeometry(.97, 1, 120), $(null, 1.8, y));
      p.rotation.x = -Math.PI / 2, p.position.y = .36, a.add(p);
      const h = new t.Mesh(new t.CylinderGeometry(1.75, .55, 3.8, 72, 1, !0), it);
      h.position.y = 2.25, a.add(h);
      const m = new t.PointLight(5223679, 22, 10, 1.5);
      return m.position.y = 1.2, a.add(m), a.userData = {
        b: d,
        rip: p,
        light: m
      }, st.push(a), A.add(a), a;
    }
    const ct = new t.ShaderMaterial({
      side: t.BackSide,
      depthWrite: !1,
      fog: !1,
      uniforms: {
        uT: {
          value: 0
        }
      },
      vertexShader: "varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: [ "uniform float uT;varying vec3 vP;", "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}", "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}", "float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}", "void main(){vec3 d=normalize(vP);float y=d.y;float ang=atan(d.x,-d.z);", "vec3 c=mix(vec3(.022,.05,.12),vec3(.004,.01,.03),smoothstep(0.,.55,y));", "c+=vec3(.06,.24,.6)*exp(-abs(y-.02)*12.)*.85;", "float a=fbm(vec2(ang*1.8+uT*.025,y*2.6-uT*.04));float a2=fbm(vec2(ang*3.1-uT*.02,y*4.+uT*.03));", "float band=smoothstep(.42,.82,a)*smoothstep(.04,.22,y)*(1.-smoothstep(.32,.68,y));", "vec3 aur=mix(vec3(.08,.38,1.),vec3(.2,.95,.95),a2);c+=aur*band*.5;", "c+=vec3(.25,.12,.6)*smoothstep(.55,.9,fbm(vec2(ang*1.2+5.,y*2.+uT*.015)))*smoothstep(.15,.5,y)*.18;", "vec2 sp=vec2(ang*140.,y*140.);float id=h(floor(sp));float st=step(.9965,id)*smoothstep(.12,.45,y);", "c+=vec3(.75,.88,1.)*st*(.55+.45*sin(uT*1.7+id*60.));", "gl_FragColor=vec4(c,1.);}" ].join("\n")
    }), dt = new t.Mesh(new t.SphereGeometry(150, 48, 24), ct);
    dt.renderOrder = -10, A.add(dt), A.fog.color.set(331818), A.fog.density = .0125;
    const pt = new t.Mesh(new t.PlaneGeometry(500, 500), new t.MeshStandardMaterial({
      color: 198676,
      metalness: .8,
      roughness: .3,
      envMapIntensity: .25
    }));
    pt.rotation.x = -Math.PI / 2, A.add(pt);
    const ht = [ new t.Vector2(0, 0), new t.Vector2(12, 0), new t.Vector2(25.7, 0), new t.Vector2(36, 0) ], mt = new t.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: t.AdditiveBlending,
      uniforms: {
        uC: {
          value: new t.Color(3112928)
        },
        uT: {
          value: 0
        },
        uP: {
          value: ht
        }
      },
      vertexShader: "varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
      fragmentShader: [ "uniform vec3 uC;uniform float uT;uniform vec2 uP[4];varying vec3 vW;", "void main(){vec2 c=vW.xz*.8;vec2 w=fwidth(c);vec2 g=abs(fract(c-.5)-.5)/max(w,vec2(1e-4));", "float l=1.-smoothstep(0.,1.5,min(g.x,g.y));float d=length(vW.xz-cameraPosition.xz);", "float f=exp(-d*.1)*(1.-smoothstep(.25,.6,max(w.x,w.y)));", "float r=0.;for(int i=0;i<4;i++){float q=length(vW.xz-uP[i]);float k=mod(uT*2.4+float(i)*3.7,16.);r+=exp(-pow(q-k,2.)*1.4)*(1.-k/16.)*exp(-q*.06);}", "vec3 col=uC*l*f*1.25+vec3(.35,.85,1.)*r*(l*1.6+.06)*exp(-d*.045);", "gl_FragColor=vec4(col,1.);}" ].join("\n")
    }), ut = new t.Mesh(new t.PlaneGeometry(500, 500), mt);
    ut.rotation.x = -Math.PI / 2, ut.position.y = .02, A.add(ut);
    const ft = L((() => {
      const t = z(256, 256), e = t.getContext("2d"), n = e.createRadialGradient(128, 128, 0, 128, 128, 128);
      return n.addColorStop(0, "rgba(90,170,255,.55)"), n.addColorStop(.35, "rgba(46,120,255,.22)"), 
      n.addColorStop(1, "rgba(20,60,200,0)"), e.fillStyle = n, e.fillRect(0, 0, 256, 256), 
      t;
    })());
    ht.forEach(e => {
      const n = new t.Mesh(new t.PlaneGeometry(11, 11), $(ft, 1));
      n.rotation.x = -Math.PI / 2, n.position.set(e.x, .012, e.y), A.add(n);
    });
    const wt = b ? 380 : 700, gt = new Float32Array(3 * wt), yt = new Float32Array(wt);
    for (let t = 0; t < wt; t++) gt[3 * t] = 76 * Math.random() - 22, gt[3 * t + 1] = 14 * Math.random(), 
    gt[3 * t + 2] = 32 * Math.random() - 24, yt[t] = .002 + .006 * Math.random();
    const Mt = new t.BufferGeometry;
    Mt.setAttribute("position", new t.BufferAttribute(gt, 3)), A.add(new t.Points(Mt, new t.PointsMaterial({
      size: .09,
      map: et,
      transparent: !0,
      depthWrite: !1,
      blending: t.AdditiveBlending,
      color: 10475775
    })));
    const vt = L((() => {
      const t = z(128, 512), e = t.getContext("2d");
      e.fillStyle = "#000", e.fillRect(0, 0, 128, 512);
      for (let t = 6; t < 512; t += 10) for (let n = 6; n < 128; n += 12) {
        const o = Math.random();
        if (o > .58) {
          const a = .35 + .65 * Math.random();
          e.fillStyle = o > .93 ? "rgba(255,214,150," + a + ")" : "rgba(130,195,255," + a + ")", 
          e.fillRect(n, t, 7, 5);
        }
      }
      return t;
    })());
    vt.wrapS = vt.wrapT = t.RepeatWrapping;
    const bt = new t.BoxGeometry(1, 1, 1);
    bt.translate(0, .5, 0);
    const St = new t.MeshStandardMaterial({
      color: 0,
      metalness: 0,
      roughness: 1,
      envMapIntensity: 0,
      emissive: 9225471,
      emissiveMap: vt,
      emissiveIntensity: .85
    }), xt = b ? 110 : 170, Ct = new t.InstancedMesh(bt, St, xt), Pt = [], Bt = new t.Matrix4, Et = new t.Quaternion;
    for (let e = 0; e < xt; e++) {
      const n = e % 3, o = 210 * Math.random() - 90, a = -68 - 18 * n - 12 * Math.random(), r = [ 4, 7, 10 ][n] + Math.pow(Math.random(), 2) * [ 9, 18, 26 ][n], i = 3 + 6 * Math.random(), s = 3 + 6 * Math.random();
      Et.setFromAxisAngle(new t.Vector3(0, 1, 0), .3 * (Math.random() - .5)), Bt.compose(new t.Vector3(o, 0, a), Et, new t.Vector3(i, r, s)), 
      Ct.setMatrixAt(e, Bt), r > 22 && Pt.push(o, r + .6, a);
    }
    A.add(Ct);
    const Tt = new t.BufferGeometry;
    Tt.setAttribute("position", new t.Float32BufferAttribute(Pt, 3));
    const At = new t.PointsMaterial({
      size: .9,
      map: et,
      transparent: !0,
      depthWrite: !1,
      blending: t.AdditiveBlending,
      color: new t.Color(16735354).multiplyScalar(1.6)
    });
    A.add(new t.Points(Tt, At));
    for (let e = 0; e < 40; e++) {
      const e = new t.Sprite(new t.SpriteMaterial({
        map: et,
        color: (new t.Color).setHSL(.57 + .06 * Math.random(), .9, .6),
        transparent: !0,
        opacity: .08 + .16 * Math.random(),
        depthWrite: !1,
        blending: t.AdditiveBlending
      })), n = 3 + 9 * Math.random();
      e.scale.set(n, n, 1), e.position.set(130 * Math.random() - 50, 1 + 18 * Math.random(), -30 - 20 * Math.random()), 
      A.add(e);
    }
    const Gt = new t.MeshBasicMaterial({
      color: y.clone().multiplyScalar(2.6),
      toneMapped: !1
    }), Rt = L((() => {
      const t = z(256, 64), e = t.getContext("2d"), n = e.createLinearGradient(0, 0, 0, 64);
      n.addColorStop(0, "rgba(120,200,255,0)"), n.addColorStop(.5, "rgba(140,210,255,.9)"), 
      n.addColorStop(1, "rgba(120,200,255,0)"), e.fillStyle = n, e.fillRect(0, 0, 256, 64);
      const o = e.getImageData(0, 0, 256, 64);
      for (let t = 0; t < 256; t++) {
        const e = Math.min(1, Math.min(t, 255 - t) / 40);
        for (let n = 0; n < 64; n++) o.data[4 * (256 * n + t) + 3] *= e;
      }
      return e.putImageData(o, 0, 0), t;
    })());
    [ [ -2, 9.2, -16, 15 ], [ 10, 10.2, -20, 18 ], [ 23, 9.4, -16, 14 ], [ 35, 10, -19, 18 ], [ 46, 9.6, -17, 13 ] ].forEach((e, n) => {
      const o = new t.Mesh(new t.BoxGeometry(e[3], .14, .14), Gt);
      o.position.set(e[0], e[1], e[2]), o.rotation.z = n % 2 * .06 - .2, A.add(o);
      const a = new t.Mesh(new t.PlaneGeometry(1.15 * e[3], 1.6), $(Rt, b ? .9 : .55));
      a.position.copy(o.position), a.rotation.z = o.rotation.z, A.add(a);
    });
    const Ft = L((() => {
      const t = z(512, 8), e = t.getContext("2d"), n = e.createLinearGradient(0, 0, 512, 0);
      return n.addColorStop(0, "rgba(150,215,255,0)"), n.addColorStop(.8, "rgba(190,235,255,1)"), 
      n.addColorStop(1, "rgba(150,215,255,0)"), e.fillStyle = n, e.fillRect(0, 0, 512, 8), 
      t;
    })()), Dt = [];
    for (let e = 0; e < 7; e++) {
      const e = new t.Mesh(new t.PlaneGeometry(12 + 14 * Math.random(), .06 + .05 * Math.random()), $(Ft, 3));
      e.position.set(100 * Math.random() - 40, 11 + 8 * Math.random(), -28 - 14 * Math.random()), 
      e.rotation.z = -.22, e.userData.v = 6 + 10 * Math.random(), A.add(e), Dt.push(e);
    }
    const kt = [];
    [ [ 4, 15, -46, 12 ], [ 38, 16, -48, 14 ] ].forEach(e => {
      const n = new t.Group;
      n.position.set(e[0], e[1], e[2]);
      const o = new t.Mesh(new t.TorusGeometry(e[3], .035, 6, 220), new t.MeshBasicMaterial({
        color: y.clone().multiplyScalar(1.4),
        transparent: !0,
        opacity: .55,
        toneMapped: !1
      })), a = new t.Mesh(new t.TorusGeometry(.72 * e[3], .025, 6, 200), new t.MeshBasicMaterial({
        color: new t.Color(6090960).multiplyScalar(1.2),
        transparent: !0,
        opacity: .4,
        toneMapped: !1
      }));
      o.rotation.x = 1.25, a.rotation.x = 1.1, a.rotation.y = .4, n.add(o, a), A.add(n), 
      kt.push(n);
    });
    let It = s.state();
    const Wt = {};
    function zt(t, e, n, o) {
      const a = z(e, n);
      return Wt[t] = {
        c: a,
        t: L(a),
        p: o
      }, Wt[t].t;
    }
    zt("inv", 1024, 1331, t => j(t, It, !1)), zt("credit", 760, 420, t => q(t, It)), 
    zt("checks", 760, 620, t => N(t)), zt("ring", 700, 640, t => H(t, Lt, It)), zt("phone", 720, 1400, t => Y(t, It)), 
    zt("bank", 760, 420, t => q(t, It)), zt("mini", 760, 700, t => K(t, It, _t));
    let Lt = l ? 1 : 0, _t = !1;
    function Vt(t) {
      Wt[t].p(Wt[t].c), Wt[t].t.needsUpdate = !0;
    }
    Object.keys(Wt).forEach(Vt);
    const Ut = new t.Group;
    A.add(Ut);
    const Ot = ot(3, 3.9, Wt.inv.t, {
      depth: .14
    });
    Ot.position.set(0, 2.85, 0), Ot.rotation.y = .14, Ut.add(Ot);
    const jt = [ [ ot(1.95, 1.08, Wt.credit.t, {
      r: .12
    }), 2.75, 4.35, .75, -.2 ], [ ot(1.95, 1.6, Wt.checks.t, {
      r: .12
    }), 2.9, 2.85, 1.05, -.2 ], [ ot(1.8, 1.65, Wt.ring.t, {
      r: .12
    }), 2.72, 1.05, .6, -.2 ] ];
    jt.forEach(t => {
      t[0].position.set(t[1], t[2], t[3]), t[0].rotation.y = t[4], Ut.add(t[0]);
    }), lt(0, 0, 1);
    const qt = new t.Group;
    qt.position.set(12, 2.55, 0), A.add(qt);
    const Nt = ot(1.8, 3.5, Wt.phone.t, {
      depth: .18,
      r: .26,
      shade: .82,
      glow: 1.8,
      tint: 10471679
    });
    qt.add(Nt), qt.rotation.y = -.16, lt(12, 0, .8);
    const Ht = ot(2.5, 1.38, Wt.bank.t, {
      r: .12
    });
    Ht.position.set(22.2, 3, .4), Ht.rotation.y = .24, A.add(Ht);
    const Xt = ot(2.3, 2.12, Wt.mini.t, {
      r: .14
    });
    Xt.position.set(25.7, 2.55, 0), Xt.rotation.y = -.2, A.add(Xt), lt(25.7, 0, .78);
    const Yt = new t.CatmullRomCurve3([ new t.Vector3(23.4, 3, .6), new t.Vector3(24.1, 4.3, 1.4), new t.Vector3(24.6, 3, .5) ]), Kt = 260, Qt = new Float32Array(3 * Kt), Jt = new Float32Array(Kt);
    for (let t = 0; t < Kt; t++) Jt[t] = Math.random();
    const Zt = new t.BufferGeometry;
    Zt.setAttribute("position", new t.BufferAttribute(Qt, 3));
    const $t = new t.PointsMaterial({
      size: .16,
      map: et,
      transparent: !0,
      depthWrite: !1,
      blending: t.AdditiveBlending,
      color: new t.Color(7336144).multiplyScalar(2),
      opacity: 0,
      toneMapped: !1
    }), te = new t.Points(Zt, $t);
    A.add(te);
    let ee = !1;
    function ne(e, n, o, a) {
      o = o || .62, a = a || .34;
      const r = new t.Group, s = new t.Mesh(new i(o, e, o, 3, Math.min(.06, e / 2 - .001)), J(12904191));
      s.position.y = e / 2, r.add(s);
      const l = e * n;
      if (l > .001) {
        const e = new t.Mesh(new t.BoxGeometry(a, l, a), new t.MeshBasicMaterial({
          color: new t.Color(16731501).multiplyScalar(1.7),
          toneMapped: !1
        }));
        e.position.y = l / 2, r.add(e);
      }
      if (e - l > .001) {
        const n = new t.Mesh(new t.BoxGeometry(a, e - l, a), new t.MeshBasicMaterial({
          color: new t.Color(3050751).multiplyScalar(1.6),
          toneMapped: !1
        }));
        n.position.y = l + (e - l) / 2, r.add(n);
      }
      const c = new t.Mesh(new t.PlaneGeometry(.86 * o, .86 * o), new t.MeshBasicMaterial({
        color: y.clone().multiplyScalar(1.3),
        transparent: !0,
        opacity: .45,
        toneMapped: !1,
        depthWrite: !1
      }));
      return c.rotation.x = -Math.PI / 2, c.position.y = e + .02, r.add(c), r.userData = {
        glass: s,
        cap: c
      }, r;
    }
    const oe = [];
    [ [ 153320, 48300 ], [ 412e3, 96500 ], [ 268400, 0 ], [ 77200, 77200 ], [ 155e3, 22e3 ], [ 530750, 131e3 ] ].forEach((t, e) => {
      const n = ne(Math.max(.2, t[0] / 530750 * 3.2), t[1] / t[0]);
      n.position.set(33.6 + .95 * e, .02, 0), A.add(n), oe.push(n);
    }), lt(36, 0, 1.15).userData.light.intensity = 30;
    let ae = 1;
    const re = {
      intro: "hero",
      home: "inv",
      create: "inv",
      sent: "inv",
      pay: "phone",
      match: "match",
      partner: "partner"
    };
    function ie(e) {
      const n = {
        hero: innerWidth > 980 ? [ [ -.9, 3.3, 13.4 ], [ -1.75, 2.55, 0 ] ] : [ [ -11, 2.4, 11 ], [ -11, 3.4, 0 ] ],
        inv: [ [ 2.4, 3.5, 7.6 ], [ .3, 2.7, 0 ] ],
        phone: innerWidth > 980 ? [ [ 11.9, 3, 7.6 ], [ 10.25, 2.45, 0 ] ] : [ [ 13.6, 3.1, 7.4 ], [ 12, 2.5, 0 ] ],
        match: [ [ 24.4, 3.6, 8.6 ], [ 24, 2.8, 0 ] ],
        partner: [ [ 37.6, 6.2, 12 ], [ 36, 1, 0 ] ]
      }[e];
      return {
        p: (new t.Vector3).fromArray(n[0]),
        t: (new t.Vector3).fromArray(n[1])
      };
    }
    const se = new t.Vector3, le = new t.Vector3;
    let ce = null, de = null;
    function pe(t, e) {
      const n = ie(t);
      if (e || l) return se.copy(n.p), le.copy(n.t), void (ce = null);
      ce = {
        fp: se.clone(),
        ft: le.clone(),
        tp: n.p,
        tt: n.t,
        t0: performance.now(),
        dur: 2e3
      };
    }
    const he = document.querySelector("main");
    function me() {
      if (!he.animate) return;
      document.documentElement, he.animate([ {
        opacity: 0,
        transform: "translateY(26px) scale(.965)"
      }, {
        opacity: 0,
        transform: "translateY(26px) scale(.965)",
        offset: .5
      }, {
        opacity: 1,
        transform: "none"
      } ], {
        duration: 2e3,
        easing: "cubic-bezier(.2,.8,.2,1)"
      });
    }
    let ue = 0, fe = 0;
    // Redraw the 3D scene only while something is moving. On settled working
    // screens the canvas holds still, which stops black flashes on some GPUs.
    let glKick = 0;
    const glActive = now => !glRevealed || ce || "hero" === de || ee || ue > 0 || $t.opacity > .01 || now < glKick;
    window.__glHook = function(t, e) {
      glKick = performance.now() + 5e3;
      if (It = s.state(), "screen" === t) {
        "match" !== e && (_t = It.matched), [ "inv", "credit", "ring", "phone", "bank", "mini" ].forEach(Vt);
        const t = re[e] || "inv";
        if (t !== de) {
          const e = null === de;
          de = t, pe(t, e);
          const n = document.documentElement;
          e || l ? n.classList.toggle("calm", "hero" !== t) : (n.classList.remove("calm"), 
          me(), clearTimeout(fe), fe = setTimeout(() => n.classList.toggle("calm", "hero" !== de), 1100));
        }
      }
      "paid" === t && Vt("phone"), "matchStart" === t && (_t = !1, Vt("mini"), ee = !0), 
      "matched" === t && (_t = !0, Vt("mini"), ue = 1, setTimeout(() => {
        ee = !1;
      }, 700));
    };
    let we = null;
    function ge() {
      if (we) return we;
      const e = document.createElement("canvas");
      e.id = "glfx", e.setAttribute("aria-hidden", "true"), document.body.appendChild(e);
      const n = new t.WebGLRenderer({
        canvas: e,
        antialias: !0,
        alpha: !0
      });
      e.addEventListener("webglcontextlost", t => {
        t.preventDefault(), e.remove(), we = null, window.__glCoin = null;
      }), n.setPixelRatio(S), n.setSize(x(), C(), !1), n.toneMapping = t.ACESFilmicToneMapping, 
      n.setClearColor(0, 0);
      const o = new t.Scene;
      o.environment = new t.PMREMGenerator(n).fromScene(new r, .04).texture;
      const a = new t.PerspectiveCamera(30, x() / C(), .1, 100);
      a.position.set(0, 0, 20), o.add(new t.AmbientLight(16777215, .5));
      const i = new t.DirectionalLight(14676735, 3);
      i.position.set(3, 5, 7), o.add(i);
      const s = new t.PointLight(6084351, 60, 30, 1.4);
      s.position.set(-3, 1, 6), o.add(s);
      const l = z(512, 512), d = l.getContext("2d"), p = d.createRadialGradient(200, 170, 20, 256, 256, 256);
      p.addColorStop(0, "#F6FBFF"), p.addColorStop(.55, "#B6CCE4"), p.addColorStop(1, "#6E8BB0"), 
      d.fillStyle = p, d.fillRect(0, 0, 512, 512), d.strokeStyle = "rgba(40,60,90,.55)", 
      d.lineWidth = 10, d.beginPath(), d.arc(256, 256, 226, 0, 7), d.stroke();
      for (let t = 0; t < 60; t++) {
        const e = t / 60 * Math.PI * 2;
        d.fillStyle = "rgba(40,60,90,.45)", d.beginPath(), d.arc(256 + 204 * Math.cos(e), 256 + 204 * Math.sin(e), 4, 0, 7), 
        d.fill();
      }
      d.font = "700 260px " + c, d.textAlign = "center", d.textBaseline = "middle", d.fillStyle = "rgba(30,45,70,.55)", 
      d.fillText("₹", 262, 268), d.fillStyle = "#F2F8FF", d.fillText("₹", 252, 258);
      const h = z(512, 512), m = h.getContext("2d");
      m.fillStyle = "#777", m.fillRect(0, 0, 512, 512), m.strokeStyle = "#fff", m.lineWidth = 14, 
      m.beginPath(), m.arc(256, 256, 226, 0, 7), m.stroke(), m.font = "700 260px " + c, 
      m.textAlign = "center", m.textBaseline = "middle", m.fillStyle = "#fff", m.fillText("₹", 256, 262);
      const u = z(256, 16), f = u.getContext("2d");
      for (let t = 0; t < 256; t += 4) f.fillStyle = t % 8 ? "#9fb6d3" : "#e6f2ff", f.fillRect(t, 0, 4, 16);
      const w = L(l), g = new t.CanvasTexture(h), y = L(u);
      y.wrapS = t.RepeatWrapping, y.repeat.x = 6;
      const M = new t.MeshStandardMaterial({
        map: w,
        bumpMap: g,
        bumpScale: 3,
        metalness: 1,
        roughness: .2
      }), v = new t.MeshStandardMaterial({
        map: y,
        metalness: 1,
        roughness: .28
      }), b = new t.Mesh(new t.CylinderGeometry(.62, .62, .14, 96, 1), [ v, M, M ]);
      b.rotation.x = Math.PI / 2;
      const P = new t.Group;
      P.add(b), o.add(P);
      const B = new t.Sprite(new t.SpriteMaterial({
        map: et,
        color: 8378623,
        transparent: !0,
        opacity: .8,
        depthWrite: !1,
        blending: t.AdditiveBlending
      }));
      B.scale.set(3.2, 3.2, 1), P.add(B);
      const E = 240, T = new Float32Array(3 * E), A = new Float32Array(3 * E), G = new Float32Array(3 * E), R = new Float32Array(E), F = new t.BufferGeometry;
      F.setAttribute("position", new t.BufferAttribute(T, 3)), F.setAttribute("color", new t.BufferAttribute(A, 3));
      const D = new t.Points(F, new t.PointsMaterial({
        size: .32,
        map: et,
        vertexColors: !0,
        transparent: !0,
        depthWrite: !1,
        blending: t.AdditiveBlending
      }));
      o.add(D);
      const k = new t.Mesh(new t.RingGeometry(.55, .62, 96), new t.MeshBasicMaterial({
        color: 8384720,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        blending: t.AdditiveBlending,
        side: t.DoubleSide
      }));
      return o.add(k), we = {
        c: e,
        r: n,
        s: o,
        cm: a,
        pivot: P,
        tp: T,
        tc: A,
        tv: G,
        tl: R,
        NT: E,
        tGeo: F,
        ring: k,
        next: 0
      }, we;
    }
    function ye(e, n) {
      const o = x(), a = C(), r = 40 * Math.tan(t.MathUtils.degToRad(15)), i = r * o / a;
      return new t.Vector3((e / o - .5) * i, -(n / a - .5) * r, 0);
    }
    window.__glCoin = function(e, n, o) {
      let a;
      try {
        a = ge();
      } catch (t) {
        return void o();
      }
      const r = e.getBoundingClientRect(), i = n.getBoundingClientRect(), s = ye(r.left + 70, r.top + r.height / 2), l = ye(i.left + i.width - 120, i.top + i.height / 2), c = s.clone().lerp(l, .5);
      c.y += 2.8, c.z = 3.5;
      const d = performance.now(), p = 1350;
      let h = 0, m = d;
      function u(t, e, n, o, r) {
        for (let i = 0; i < e; i++) {
          const e = a.next = (a.next + 1) % a.NT;
          a.tp[3 * e] = t.x + (Math.random() - .5) * n, a.tp[3 * e + 1] = t.y + (Math.random() - .5) * n, 
          a.tp[3 * e + 2] = t.z + (Math.random() - .5) * n;
          const i = Math.random() * Math.PI * 2, s = o * (.4 + Math.random());
          a.tv[3 * e] = Math.cos(i) * s, a.tv[3 * e + 1] = Math.sin(i) * s, a.tv[3 * e + 2] = (Math.random() - .5) * s, 
          a.tl[e] = 1, a.tc[3 * e] = r[0], a.tc[3 * e + 1] = r[1], a.tc[3 * e + 2] = r[2];
        }
      }
      function f(e) {
        const n = Math.min(.05, (e - m) / 1e3);
        m = e;
        const r = Math.min(1, (e - d) / p), i = O(r), w = 1 - i, g = (new t.Vector3).addScaledVector(s, w * w).addScaledVector(c, 2 * w * i).addScaledVector(l, i * i);
        h || (a.pivot.position.copy(g), a.pivot.scale.setScalar(.55 + .85 * Math.sin(Math.PI * i) + .1 * i), 
        a.pivot.rotation.set(.25 * Math.sin(.003 * e), .013 * e, .3 * Math.sin(.004 * e)), 
        u(g, 4, .25, .25, [ .45, .85, 1 ]), r >= 1 && (h = e, a.pivot.visible = !1, u(l, 70, .1, 3.2, [ .45, 1, .82 ]), 
        o()));
        for (let t = 0; t < a.NT; t++) {
          if (a.tl[t] <= 0) {
            a.tc[3 * t] = a.tc[3 * t + 1] = a.tc[3 * t + 2] = 0;
            continue;
          }
          a.tl[t] -= 1.5 * n;
          const e = Math.max(0, a.tl[t]);
          a.tp[3 * t] += a.tv[3 * t] * n, a.tp[3 * t + 1] += a.tv[3 * t + 1] * n, a.tp[3 * t + 2] += a.tv[3 * t + 2] * n, 
          a.tv[3 * t] *= .96, a.tv[3 * t + 1] *= .96, a.tc[3 * t] *= e / (e + 1.5 * n + 1e-4), 
          a.tc[3 * t + 1] *= e / (e + 1.5 * n + 1e-4), a.tc[3 * t + 2] *= e / (e + 1.5 * n + 1e-4);
        }
        if (a.tGeo.attributes.position.needsUpdate = !0, a.tGeo.attributes.color.needsUpdate = !0, 
        h) {
          const t = (e - h) / 700;
          a.ring.position.copy(l), a.ring.scale.setScalar(1 + 4 * t), a.ring.material.opacity = Math.max(0, 1 - t);
        }
        if (a.r.render(a.s, a.cm), h && e - h > 900) return a.c.style.display = "none", 
        a.ring.material.opacity = 0, void a.tl.fill(0);
        requestAnimationFrame(f);
      }
      a.c.style.display = "block", a.pivot.visible = !0, a.tl.fill(0), requestAnimationFrame(f);
    };
    let Me = null;
    function ve(i) {
      const s = document.createElement("canvas");
      s.id = "c3gl", s.setAttribute("aria-hidden", "true"), i.appendChild(s);
      const c = new t.WebGLRenderer({
        canvas: s,
        antialias: !0,
        alpha: !0
      });
      c.setPixelRatio(S), c.setClearColor(397607, 1), s.addEventListener("webglcontextlost", t => {
        t.preventDefault(), d();
      }), c.toneMapping = t.ACESFilmicToneMapping, c.toneMappingExposure = 1.1;
      const p = new t.Scene;
      p.background = new t.Color(397607), p.fog = new t.FogExp2(397607, .045), p.environment = new t.PMREMGenerator(c).fromScene(new r, .04).texture, 
      p.environmentIntensity = .6;
      const h = new t.PerspectiveCamera(32, 1, .1, 100);
      h.position.set(0, 3.3, 8.6), h.lookAt(0, 1.05, 0), p.add(new t.AmbientLight(4876960, .6));
      const m = new t.PointLight(5223679, 30, 14, 1.4);
      m.position.set(0, 3.6, 2.4), p.add(m);
      const u = new t.PointLight(3050751, 18, 10, 1.4);
      u.position.set(0, -.3, 0), p.add(u);
      const f = new t.Group;
      p.add(f), f.rotation.y = -.42;
      const w = new t.ExtrudeGeometry(tt(6.6, 2, .2), {
        depth: .16,
        bevelEnabled: !0,
        bevelThickness: .03,
        bevelSize: .03,
        bevelSegments: 3
      });
      w.translate(0, 0, -.08);
      const g = new t.Mesh(w, J(10473727));
      g.rotation.x = -Math.PI / 2, g.position.y = -.1, f.add(g);
      const M = tt(6.66, 2.06, .22);
      M.holes.push(tt(6.56, 1.96, .18));
      const v = new t.Mesh(new t.ShapeGeometry(M, 12), Z(2.4));
      v.rotation.x = -Math.PI / 2, v.position.y = 0, f.add(v);
      let x = null;
      b || (x = new e(c), x.setPixelRatio(S), x.addPass(new n(p, h)), x.addPass(new o(new t.Vector2(400, 300), .9, .55, .55)), 
      x.addPass(new a));
      let C = [], P = null, B = null, E = 0, T = 0, A = 0, G = !1, R = 0, F = 0, D = -1;
      const k = new t.Raycaster, I = new t.Vector2;
      let W = 0, z = 0;
      function L() {
        const t = i.clientWidth, e = i.clientHeight;
        if (!t || !e || t === W && e === z) return;
        W = t, z = e, c.setSize(t, e, !1), x && x.setSize(t, e), h.aspect = t / e;
        const n = h.aspect < 1.3 ? 1.6 : 1;
        h.position.set(0, 3.3 * n, 8.6 * n), h.lookAt(0, 1.05, 0), h.updateProjectionMatrix();
      }
      function _(t) {
        const e = s.getBoundingClientRect();
        I.set((t.clientX - e.left) / e.width * 2 - 1, -(t.clientY - e.top) / e.height * 2 + 1), 
        k.setFromCamera(I, h);
        const n = k.intersectObjects(C.map(t => t.userData.glass), !1);
        return n.length ? n[0].object.userData.i : -1;
      }
      new ResizeObserver(L).observe(i), s.addEventListener("pointerdown", t => {
        G = !0, R = t.clientX, F = 0, s.setPointerCapture(t.pointerId), s.style.cursor = "grabbing";
      }), s.addEventListener("pointermove", t => {
        if (G) {
          const e = t.clientX - R;
          return R = t.clientX, F += Math.abs(e), A = .009 * e, void (f.rotation.y += A);
        }
        const e = _(t);
        e !== D && (D = e, s.style.cursor = e > -1 ? "pointer" : "grab", e > -1 && B && B(e));
      });
      const V = t => {
        if (G && (G = !1, s.style.cursor = "grab", F < 5)) {
          const e = _(t);
          e > -1 && B && B(e);
        }
      };
      function U(t, e) {
        P = t, B = e, C.forEach(t => f.remove(t)), C = [];
        let n = 0;
        t.forEach(t => {
          t.o > n && (n = t.o);
        }), t.forEach((e, o) => {
          const a = ne(Math.max(.16, e.o / n * 2.7), e.ov / e.o, .6, .32);
          a.position.set(1.02 * (o - (t.length - 1) / 2), 0, 0), a.userData.glass.userData.i = o, 
          a.scale.y = .001, f.add(a), C.push(a);
        }), T = performance.now(), O(E), L();
      }
      function O(t) {
        E = t, C.forEach((e, n) => {
          const o = n === t;
          e.userData.cap.material.opacity = o ? 1 : .4, e.userData.cap.material.color.copy(y).multiplyScalar(o ? 3 : 1.3);
        });
      }
      function j(t) {
        document.getElementById("partner").hidden || document.hidden || (C.forEach((e, n) => {
          const o = l ? 1 : Math.min(1, Math.max(0, (t - T - 110 * n) / 1100));
          e.scale.y = Math.max(.001, 1 - Math.pow(1 - o, 3));
        }), G || (f.rotation.y += A, A *= .93, l || (f.rotation.y += 6e-4 * Math.sin(4e-4 * t))), 
        x ? x.render() : c.render(p, h));
      }
      return s.addEventListener("pointerup", V), s.addEventListener("pointercancel", V), 
      {
        set: U,
        sel: O,
        frame: j
      };
    }
    window.__glChart = function(t, e) {
      const n = document.getElementById("c3stage");
      if (n) {
        if (!Me) {
          Me = ve(n);
          const t = document.querySelector(".c3info p.hint");
          t && (t.textContent = "Bar height is each client's outstanding amount, with the overdue part in red. Drag the chart to turn it, or point at a bar or a row to see the details.");
        }
        Me.set(t, e);
      }
    }, window.__glPick = function(t) {
      Me && Me.sel(t);
    };
    const be = {
      x: 0,
      y: 0,
      sx: 0,
      sy: 0
    };
    addEventListener("pointermove", t => {
      be.x = t.clientX / innerWidth - .5, be.y = t.clientY / innerHeight - .5;
    }, {
      passive: !0
    });
    let Se = x(), xe = C(), Ce = 0;
    function Pe() {
      const t = x(), e = C();
      t === Se && (v || Math.abs(e - xe) < 2) || (Se = t, xe = e, glKick = performance.now() + 1e3, E.setSize(t, e, !1), 
      F && F.setSize(t, e), R.aspect = t / e, R.updateProjectionMatrix(), we && (we.r.setSize(t, e, !1), 
      we.cm.aspect = t / e, we.cm.updateProjectionMatrix()), de && pe(de, !0));
    }
    addEventListener("resize", () => {
      clearTimeout(Ce), Ce = setTimeout(Pe, 200);
    });
    let Be = performance.now(), Ee = 0, Te = 0, Ae = 0;
    const Ge = performance.now();
    function Re(e) {
      if (requestAnimationFrame(Re), document.hidden) return void (Be = e);
      const n = Math.max(0, (e - Be) / 1e3), o = Math.min(.05, n);
      Be = e;
      const a = (e - Ge) / 1e3;
      if (ce) {
        const t = Math.min(1, (e - ce.t0) / ce.dur), n = O(t);
        se.lerpVectors(ce.fp, ce.tp, n), se.y += 1.8 * Math.sin(Math.PI * n), se.z += 4 * Math.sin(Math.PI * n), 
        le.lerpVectors(ce.ft, ce.tt, n), t >= 1 && (ce = null);
      }
      be.sx += .05 * (be.x - be.sx), be.sy += .05 * (be.y - be.sy), R.position.set(se.x + be.sx * (l ? 0 : .9), se.y - be.sy * (l ? 0 : .5), se.z), 
      R.lookAt(le), dt.position.copy(R.position);
      const r = t => t.g.parent === Ut;
      if (ae += ((ce || "hero" === de ? 1 : 0) - ae) * (1 - Math.exp(-n * (ce ? 6 : 2.5))), 
      nt.forEach(t => {
        const e = r(t) ? 1 : .1 + .9 * ae;
        t.m.opacity = e, t.s.opacity = t.so * (.35 + .65 * e);
      }), !l) {
        Ut.position.y = .08 * Math.sin(.8 * a), Ut.rotation.y += .04 * (("hero" === de ? .35 * be.sx : 0) - Ut.rotation.y), 
        jt.forEach((t, e) => {
          t[0].position.y = t[2] + .07 * Math.sin(1.1 * a + 1.7 * e);
        }), qt.position.y = 2.55 + .07 * Math.sin(.9 * a), qt.rotation.y = .05 * Math.sin(.5 * a) - .16, 
        Ht.position.y = 3 + .06 * Math.sin(1.2 * a), Xt.position.y = 2.55 + .06 * Math.sin(.9 * a + 1), 
        st.forEach((t, e) => {
          t.userData.b.rotation.z += o * (.35 + .05 * e);
          const n = (.45 * a + .3 * e) % 1;
          t.userData.rip.scale.setScalar(.3 + 1.3 * n), t.userData.rip.material.opacity = 1 - n;
        }), it.uniforms.uT.value = a;
        for (let t = 0; t < wt; t++) gt[3 * t + 1] += 60 * yt[t] * o, gt[3 * t] += .002 * Math.sin(a + t), 
        gt[3 * t + 1] > 14 && (gt[3 * t + 1] = 0);
        Mt.attributes.position.needsUpdate = !0, Dt.forEach((t, e) => {
          t.position.x += t.userData.v * o, t.position.y -= t.userData.v * o * .22, t.position.x > se.x + 45 && (t.position.x = se.x - 45, 
          t.position.y = 12 + 8 * Math.random()), t.material.opacity = .5 + .5 * Math.sin(.8 * a + 2 * e);
        }), kt.forEach((t, e) => {
          t.rotation.y = a * (.05 + .02 * e), t.rotation.z = .1 * Math.sin(.2 * a + e);
        }), ct.uniforms.uT.value = a, mt.uniforms.uT.value = a, At.opacity = .45 + .55 * Math.max(0, Math.sin(2.2 * a)), 
        oe.forEach((t, e) => {
          t.position.y = .02 + .03 * Math.max(0, Math.sin(.7 * a + e));
        }), Lt < 1 && "hero" === de && a > .6 && (Lt = Math.min(1, Lt + .45 * o), Vt("ring"));
      }
      if ($t.opacity += .08 * ((ee ? 1 : 0) - $t.opacity), $t.opacity > .01) {
        for (let t = 0; t < Kt; t++) {
          Jt[t] = (Jt[t] + o * (.45 + t % 7 * .05)) % 1;
          const e = Yt.getPoint(Jt[t]);
          Qt[3 * t] = e.x + .06 * Math.sin(12.9 * t + 3 * a), Qt[3 * t + 1] = e.y + .06 * Math.cos(7.3 * t + 3 * a), 
          Qt[3 * t + 2] = e.z;
        }
        Zt.attributes.position.needsUpdate = !0;
      }
      if (ue > 0 && (ue = Math.max(0, ue - .8 * o)), st[2].userData.light.color.setRGB(.31 + .1 * ue, .7 + .2 * ue, 1 - .4 * ue), 
      st[2].userData.light.intensity = 22 + 60 * ue, Xt.userData.frame.material.color.copy(_t ? new t.Color(6090933) : y).multiplyScalar(2.4 + 2 * ue), 
      glActive(e) && k(), Me && Me.frame(e), !glRevealed) {
        // Warm-up: measure speed while the loading screen is still up, pick the
        // quality level once, then reveal. Nothing changes after the reveal.
        if (++glWarm > 8) Ee += Math.min(n, .25), Te++;
        if (Te >= 30 || performance.now() - Ge > 3500) {
          Te > 4 && Ee / Te > .045 && Ae < 1 && (Ae++, Q.forEach(t => {
            t.transmission = 0, t.transparent = !0, t.opacity = .35, t.needsUpdate = !0;
          }), D && (D.strength = .7));
          glRevealed = !0;
          requestAnimationFrame(() => requestAnimationFrame(glReveal));
        }
      }
    }
    let glRevealed = !1, glWarm = 0;
    function glReveal() {
      if (window.__bootGaveUp) return void d();
      document.documentElement.classList.add("gl"), window.__bootDone && window.__bootDone();
    }
    setTimeout(() => {
      glRevealed || (glRevealed = !0, glReveal());
    }, 9e3);
    window.__glHook("screen", It.screen), R.position.copy(se), R.lookAt(le), k(), 
    requestAnimationFrame(Re), s.rerender && s.rerender();
  }();
} catch (t) {
  d();
}

function d() {
  window.__glHook = window.__glCoin = window.__glChart = window.__glPick = null;
  document.documentElement.classList.remove("gl", "calm"), [ "gl", "glfx", "c3gl", "glveil" ].forEach(t => {
    const e = document.getElementById(t);
    e && e.remove();
  }), window.__bgRestart && window.__bgRestart(), window.__bootDone && window.__bootDone();
}