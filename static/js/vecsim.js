/*
 * vecsim.js — simulatori interattivi su piano cartesiano (vettori, punti e segmenti).
 *
 * Uso (tramite lo shortcode {{< vecsim type="..." >}}):
 *   <div class="vecsim" data-type="sum|sub|scomp|unit|segment" data-solution="show|hide"></div>
 *
 * Convenzioni:
 *  - coordinate matematiche (y verso l'alto), componenti intere;
 *  - il piano va da -RANGE a +RANGE su entrambi gli assi;
 *  - i risultati vengono scritti in LaTeX e resi con KaTeX se disponibile.
 */
(function () {
  "use strict";

  var SIZE = 440;   // lato del canvas in pixel CSS
  var RANGE = 10;   // il piano va da -RANGE a +RANGE
  var UNIT = SIZE / (2 * RANGE);

  var COLORS = {
    red: "#d62728",
    blue: "#1f77b4",
    green: "#2ca02c",
    purple: "#9467bd",
    gray: "#7f7f7f",
    black: "#222"
  };

  // ---------------------------------------------------------------- numeri

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // vettore con componenti intere in [-max, max], mai nullo
  function randVector(max) {
    var v;
    do {
      v = { x: randInt(-max, max), y: randInt(-max, max) };
    } while (v.x === 0 && v.y === 0);
    return v;
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a;
  }

  // numero decimale in formato italiano (virgola)
  function dec(x, digits) {
    var s = (Math.round(x * Math.pow(10, digits)) / Math.pow(10, digits)).toFixed(digits);
    if (s === "-0." + "0".repeat(digits)) s = s.slice(1);
    return s.replace(".", "{,}");
  }

  // sqrt(n) semplificata: restituisce {k, r} con sqrt(n) = k*sqrt(r)
  function simplifySqrt(n) {
    var k = 1, r = n;
    for (var f = 2; f * f <= r; f++) {
      while (r % (f * f) === 0) { r /= f * f; k *= f; }
    }
    return { k: k, r: r };
  }

  function sqrtTex(n) {
    var s = simplifySqrt(n);
    if (s.r === 1) return String(s.k);
    return (s.k === 1 ? "" : s.k) + "\\sqrt{" + s.r + "}";
  }

  // frazione p/q ridotta, in LaTeX
  function fracTex(p, q) {
    var g = gcd(p, q) || 1;
    p /= g; q /= g;
    if (q < 0) { p = -p; q = -q; }
    if (q === 1) return String(p);
    return (p < 0 ? "-" : "") + "\\dfrac{" + Math.abs(p) + "}{" + q + "}";
  }

  // numero tra parentesi se negativo
  function par(n) { return n < 0 ? "(" + n + ")" : String(n); }

  // c / (k*sqrt(r)) semplificata, in LaTeX
  function fracSqrtTex(c, n) {
    var s = simplifySqrt(n), g = gcd(c, s.k) || 1, num = c / g, k = s.k / g;
    if (s.r === 1) return fracTex(num, k);
    var den = (k === 1 ? "" : k) + "\\sqrt{" + s.r + "}";
    return (num < 0 ? "-" : "") + "\\dfrac{" + Math.abs(num) + "}{" + den + "}";
  }

  // a î + b ĵ in LaTeX, con segni corretti e termini nulli omessi
  function compTex(x, y) {
    function term(c, unit, first) {
      if (c === 0) return "";
      var sign = c < 0 ? "-" : (first ? "" : "+");
      var abs = Math.abs(c);
      return sign + (abs === 1 ? "" : abs) + "\\,\\hat " + unit;
    }
    var s = term(x, "\\imath", true) + term(y, "\\jmath", x === 0);
    return s === "" ? "\\vec 0" : s;
  }

  // ---------------------------------------------------------------- disegno

  function Plane(canvas) {
    var dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.labels = [];
  }

  Plane.prototype.px = function (p) {
    return { x: SIZE / 2 + p.x * UNIT, y: SIZE / 2 - p.y * UNIT };
  };

  Plane.prototype.clear = function () {
    var c = this.ctx;
    this.labels = [];
    c.save();
    c.fillStyle = "#fff";
    c.fillRect(0, 0, SIZE, SIZE);

    // griglia
    c.strokeStyle = "#e3e3e3";
    c.lineWidth = 1;
    c.beginPath();
    for (var i = -RANGE; i <= RANGE; i++) {
      var t = SIZE / 2 + i * UNIT + 0.5;
      c.moveTo(t, 0); c.lineTo(t, SIZE);
      c.moveTo(0, t); c.lineTo(SIZE, t);
    }
    c.stroke();

    // assi
    c.strokeStyle = "#555";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(0, SIZE / 2 + 0.5); c.lineTo(SIZE, SIZE / 2 + 0.5);
    c.moveTo(SIZE / 2 + 0.5, 0); c.lineTo(SIZE / 2 + 0.5, SIZE);
    c.stroke();

    // frecce degli assi
    c.fillStyle = "#555";
    c.beginPath();
    c.moveTo(SIZE, SIZE / 2); c.lineTo(SIZE - 9, SIZE / 2 - 4); c.lineTo(SIZE - 9, SIZE / 2 + 4);
    c.moveTo(SIZE / 2, 0); c.lineTo(SIZE / 2 - 4, 9); c.lineTo(SIZE / 2 + 4, 9);
    c.fill();

    // tacche numerate ogni 2 unità
    c.font = "10px sans-serif";
    c.fillStyle = "#777";
    c.textAlign = "center";
    c.textBaseline = "top";
    for (var k = -RANGE + 2; k < RANGE; k += 2) {
      if (k === 0) continue;
      var p = this.px({ x: k, y: 0 });
      c.fillText(String(k), p.x, p.y + 3);
    }
    c.textAlign = "right";
    c.textBaseline = "middle";
    for (k = -RANGE + 2; k < RANGE; k += 2) {
      if (k === 0) continue;
      p = this.px({ x: 0, y: k });
      c.fillText(String(k), p.x - 4, p.y);
    }
    c.font = "italic 13px serif";
    c.fillStyle = "#333";
    c.textAlign = "right";
    c.textBaseline = "bottom";
    c.fillText("x", SIZE - 4, SIZE / 2 - 4);
    c.textAlign = "left";
    c.textBaseline = "top";
    c.fillText("y", SIZE / 2 + 6, 2);
    c.fillText("O", SIZE / 2 + 4, SIZE / 2 + 3);
    c.restore();
  };

  Plane.prototype.line = function (from, to, color, dashed, width) {
    var c = this.ctx, a = this.px(from), b = this.px(to);
    c.save();
    c.strokeStyle = color;
    c.lineWidth = width || 1.2;
    if (dashed) c.setLineDash([5, 4]);
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.stroke();
    c.restore();
  };

  // freccia da "from" a "to" con punta di dimensione fissa
  Plane.prototype.arrow = function (from, to, color, label, opts) {
    opts = opts || {};
    var c = this.ctx, a = this.px(from), b = this.px(to);
    var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    if (len < 1e-9) return;
    var ux = dx / len, uy = dy / len;
    var head = Math.min(opts.head || 12, len * 0.5), wing = head * 0.45;

    c.save();
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineWidth = opts.width || 2.2;
    if (opts.dashed) c.setLineDash([6, 4]);
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x - ux * head * 0.8, b.y - uy * head * 0.8);
    c.stroke();
    c.setLineDash([]);
    c.beginPath();
    c.moveTo(b.x, b.y);
    c.lineTo(b.x - ux * head - uy * wing, b.y - uy * head + ux * wing);
    c.lineTo(b.x - ux * head + uy * wing, b.y - uy * head - ux * wing);
    c.closePath();
    c.fill();
    c.restore();

    if (label) {
      // etichetta a metà freccia, spostata perpendicolarmente
      var side = opts.labelSide || 1;
      this.label(label, {
        x: (a.x + b.x) / 2 - uy * 14 * side,
        y: (a.y + b.y) / 2 + ux * 14 * side
      }, color);
    }
  };

  Plane.prototype.point = function (p, color, label) {
    var c = this.ctx, q = this.px(p);
    c.save();
    c.fillStyle = color;
    c.beginPath();
    c.arc(q.x, q.y, 4.5, 0, 2 * Math.PI);
    c.fill();
    c.restore();
    if (label) this.label(label, { x: q.x + 12, y: q.y - 12 }, color);
  };

  // etichetta in pixel, con sfondo bianco e mantenuta dentro il canvas.
  // Sintassi: "v_1" -> v con pedice 1; "-v_2" -> −v con pedice 2; "^v" -> v con cappuccio.
  Plane.prototype.label = function (text, at, color) {
    var c = this.ctx, hat = false;
    if (text.charAt(0) === "^") { hat = true; text = text.slice(1); }
    var parts = text.split("_"), base = parts[0].replace("-", "\u2212"), sub = parts[1] || "";
    c.save();
    var fBase = "italic bold 15px serif", fSub = "italic 11px serif";
    c.font = fBase;
    var wb = c.measureText(base).width;
    c.font = fSub;
    var ws = sub ? c.measureText(sub).width + 1 : 0;
    var w = wb + ws + 6, h = 19;
    var x = Math.max(w / 2 + 2, Math.min(SIZE - w / 2 - 2, at.x));
    var y = Math.max(h / 2 + 2, Math.min(SIZE - h / 2 - 2, at.y));
    c.fillStyle = "rgba(255,255,255,0.85)";
    c.fillRect(x - w / 2, y - h / 2, w, h);
    c.fillStyle = color;
    c.strokeStyle = color;
    c.textBaseline = "alphabetic";
    c.textAlign = "left";
    var x0 = x - w / 2 + 3, yb = y + 5;
    c.font = fBase;
    c.fillText(base, x0, yb);
    if (hat) {
      var cx = x0 + wb - 3.5;
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(cx - 3, yb - 9); c.lineTo(cx, yb - 12); c.lineTo(cx + 3, yb - 9);
      c.stroke();
    }
    if (sub) {
      c.font = fSub;
      c.fillText(sub, x0 + wb + 1, yb + 3);
    }
    c.restore();
  };

  Plane.prototype.circle = function (center, r, color) {
    var c = this.ctx, q = this.px(center);
    c.save();
    c.strokeStyle = color;
    c.setLineDash([4, 4]);
    c.beginPath();
    c.arc(q.x, q.y, r * UNIT, 0, 2 * Math.PI);
    c.stroke();
    c.restore();
  };

  // ---------------------------------------------------------------- simulatori

  var O = { x: 0, y: 0 };

  var SIMS = {
    // somma: regola del parallelogramma
    sum: {
      button: "Nuovi vettori",
      generate: function () {
        return { v1: randVector(5), v2: randVector(5) };
      },
      draw: function (P, d, solved) {
        var v1 = d.v1, v2 = d.v2, s = { x: v1.x + v2.x, y: v1.y + v2.y };
        P.arrow(O, v1, COLORS.red, "v_1");
        P.arrow(O, v2, COLORS.blue, "v_2");
        if (solved) {
          P.arrow(v1, s, COLORS.blue, null, { dashed: true, width: 1.4 });
          P.arrow(v2, s, COLORS.red, null, { dashed: true, width: 1.4 });
          P.arrow(O, s, COLORS.green, "s");
        }
      },
      data: function (d) {
        return [["\\vec v_1 = " + compTex(d.v1.x, d.v1.y), COLORS.red],
                ["\\vec v_2 = " + compTex(d.v2.x, d.v2.y), COLORS.blue]];
      },
      solution: function (d) {
        var s = { x: d.v1.x + d.v2.x, y: d.v1.y + d.v2.y };
        return [["\\vec s = (" + d.v1.x + (d.v2.x < 0 ? "" : "+") + d.v2.x + ")\\,\\hat\\imath + (" +
                 d.v1.y + (d.v2.y < 0 ? "" : "+") + d.v2.y + ")\\,\\hat\\jmath = " + compTex(s.x, s.y), COLORS.green]];
      }
    },

    // differenza: d = v1 - v2 = v1 + (-v2)
    sub: {
      button: "Nuovi vettori",
      generate: function () {
        return { v1: randVector(5), v2: randVector(5) };
      },
      draw: function (P, d, solved) {
        var v1 = d.v1, v2 = d.v2, m = { x: -v2.x, y: -v2.y }, r = { x: v1.x - v2.x, y: v1.y - v2.y };
        P.arrow(O, v1, COLORS.red, "v_1");
        P.arrow(O, v2, COLORS.blue, "v_2");
        if (solved) {
          P.arrow(O, m, COLORS.blue, "-v_2", { dashed: true, width: 1.4 });
          P.arrow(v1, r, COLORS.blue, null, { dashed: true, width: 1.4 });
          P.arrow(v2, v1, COLORS.purple, null, { dashed: true, width: 1.4 });
          P.arrow(O, r, COLORS.purple, "d");
        }
      },
      data: function (d) {
        return [["\\vec v_1 = " + compTex(d.v1.x, d.v1.y), COLORS.red],
                ["\\vec v_2 = " + compTex(d.v2.x, d.v2.y), COLORS.blue]];
      },
      solution: function (d) {
        var r = { x: d.v1.x - d.v2.x, y: d.v1.y - d.v2.y };
        return [["\\vec d = (" + d.v1.x + "-" + par(d.v2.x) + ")\\,\\hat\\imath + (" +
                 d.v1.y + "-" + par(d.v2.y) + ")\\,\\hat\\jmath = " + compTex(r.x, r.y), COLORS.purple]];
      }
    },

    // scomposizione lungo x e y
    scomp: {
      button: "Nuovo vettore",
      generate: function () {
        var a;
        do { a = randVector(9); } while (Math.abs(a.x) < 2 || Math.abs(a.y) < 2);
        return { a: a };
      },
      draw: function (P, d, solved) {
        var a = d.a, ax = { x: a.x, y: 0 }, ay = { x: 0, y: a.y };
        if (solved) {
          P.line(a, ax, COLORS.gray, true);
          P.line(a, ay, COLORS.gray, true);
          P.arrow(O, ax, COLORS.red, "a_x", { labelSide: a.x * a.y > 0 ? -1 : 1 });
          P.arrow(O, ay, COLORS.blue, "a_y", { labelSide: a.x * a.y > 0 ? 1 : -1 });
        }
        P.arrow(O, a, COLORS.purple, "a");
        P.point(a, COLORS.purple, "A");
      },
      data: function (d) {
        return [["\\vec a = \\overrightarrow{OA},\\quad A(" + d.a.x + ";\\," + d.a.y + ")", COLORS.purple]];
      },
      solution: function (d) {
        var a = d.a, n = a.x * a.x + a.y * a.y, root = sqrtTex(n);
        var mod = "\\|\\vec a\\| = \\sqrt{" + par(a.x) + "^2 + " + par(a.y) + "^2} = \\sqrt{" + n + "}";
        if (root !== "\\sqrt{" + n + "}") mod += " = " + root;
        if (simplifySqrt(n).r !== 1) mod += " \\approx " + dec(Math.sqrt(n), 2);
        return [["\\vec a_x = " + compTex(a.x, 0), COLORS.red],
                ["\\vec a_y = " + compTex(0, a.y), COLORS.blue],
                ["\\vec a = \\vec a_x + \\vec a_y = " + compTex(a.x, a.y), COLORS.purple],
                [mod, COLORS.purple]];
      }
    },

    // versore: v / |v|
    unit: {
      button: "Nuovo vettore",
      generate: function () {
        var v;
        do { v = randVector(9); } while (v.x * v.x + v.y * v.y < 9);
        return { v: v };
      },
      draw: function (P, d, solved) {
        var v = d.v, m = Math.hypot(v.x, v.y), u = { x: v.x / m, y: v.y / m };
        P.arrow(O, v, COLORS.blue, "v");
        if (solved) {
          P.circle(O, 1, COLORS.gray);
          P.arrow(O, u, COLORS.red, null, { head: 9, width: 2.6 });
          P.label("^v", P.px({ x: u.x * 1.9 - u.y * 0.8, y: u.y * 1.9 + u.x * 0.8 }), COLORS.red);
        }
      },
      data: function (d) {
        return [["\\vec v = " + compTex(d.v.x, d.v.y), COLORS.blue]];
      },
      solution: function (d) {
        var v = d.v, n = v.x * v.x + v.y * v.y, m = Math.sqrt(n), root = sqrtTex(n);
        var isInt = simplifySqrt(n).r === 1;
        var mod = "\\|\\vec v\\| = \\sqrt{" + par(v.x) + "^2 + " + par(v.y) + "^2} = " +
                  (isInt ? root : "\\sqrt{" + n + "}" + (root !== "\\sqrt{" + n + "}" ? " = " + root : "") +
                   " \\approx " + dec(m, 2));
        var exact, approx;
        function terms(tx, ty) {
          if (v.x === 0) return ty + "\\,\\hat\\jmath";
          if (v.y === 0) return tx + "\\,\\hat\\imath";
          return tx + "\\,\\hat\\imath " + (v.y < 0 ? "" : "+") + ty + "\\,\\hat\\jmath";
        }
        exact = terms(fracSqrtTex(v.x, n), fracSqrtTex(v.y, n));
        approx = terms(dec(v.x / m, 2), dec(v.y / m, 2));
        return [[mod, COLORS.blue],
                ["\\hat v = \\dfrac{\\vec v}{\\|\\vec v\\|} = " + exact + (isInt && Number.isInteger(v.x / m) && Number.isInteger(v.y / m) ? "" : " \\approx " + approx), COLORS.red],
                ["\\|\\hat v\\| = 1", COLORS.red]];
      }
    },

    // punti, punto medio e distanza
    segment: {
      button: "Nuovi punti",
      generate: function () {
        var A = randVector(9), B;
        do { B = randVector(9); } while (B.x === A.x || B.y === A.y);
        return { A: A, B: B };
      },
      draw: function (P, d, solved) {
        var A = d.A, B = d.B, M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }, C = { x: B.x, y: A.y };
        if (solved) {
          P.line(A, C, COLORS.gray, true);
          P.line(C, B, COLORS.gray, true);
        }
        P.line(A, B, COLORS.black, false, 2);
        P.point(A, COLORS.red, "A");
        P.point(B, COLORS.blue, "B");
        if (solved) P.point(M, COLORS.green, "M");
      },
      data: function (d) {
        return [["A(" + d.A.x + ";\\," + d.A.y + ")", COLORS.red],
                ["B(" + d.B.x + ";\\," + d.B.y + ")", COLORS.blue]];
      },
      solution: function (d) {
        var A = d.A, B = d.B, dx = A.x - B.x, dy = A.y - B.y, n = dx * dx + dy * dy, root = sqrtTex(n);
        var dist = "\\overline{AB} = \\sqrt{(" + A.x + "-" + par(B.x) + ")^2 + (" + A.y + "-" + par(B.y) + ")^2} = \\sqrt{" + n + "}";
        if (root !== "\\sqrt{" + n + "}") dist += " = " + root;
        if (simplifySqrt(n).r !== 1) dist += " \\approx " + dec(Math.sqrt(n), 2);
        return [["M\\left(" + fracTex(A.x + B.x, 2) + ";\\," + fracTex(A.y + B.y, 2) + "\\right)", COLORS.green],
                [dist, COLORS.black]];
      }
    }
  };

  // ---------------------------------------------------------------- UI

  function renderTex(el, tex) {
    if (window.katex) {
      try { window.katex.render(tex, el, { throwOnError: false, displayMode: false }); return; }
      catch (e) { /* fallback sotto */ }
    }
    el.textContent = tex;
  }

  function fillList(list, rows) {
    list.innerHTML = "";
    rows.forEach(function (r) {
      var li = document.createElement("li");
      li.style.color = r[1];
      renderTex(li, r[0]);
      list.appendChild(li);
    });
  }

  function mount(root) {
    var sim = SIMS[root.getAttribute("data-type")];
    if (!sim) {
      root.textContent = "Simulatore sconosciuto: " + root.getAttribute("data-type");
      return;
    }
    var solved = root.getAttribute("data-solution") !== "hide";

    root.innerHTML =
      '<canvas class="vecsim-canvas" role="img"></canvas>' +
      '<div class="vecsim-controls">' +
      '  <button type="button" class="vecsim-new"></button>' +
      '  <button type="button" class="vecsim-toggle"></button>' +
      '</div>' +
      '<ul class="vecsim-data"></ul>' +
      '<ul class="vecsim-solution"></ul>';

    var canvas = root.querySelector("canvas");
    var btnNew = root.querySelector(".vecsim-new");
    var btnToggle = root.querySelector(".vecsim-toggle");
    var dataList = root.querySelector(".vecsim-data");
    var solList = root.querySelector(".vecsim-solution");
    var P = new Plane(canvas);
    var state = sim.generate();

    btnNew.textContent = sim.button;

    function render() {
      P.clear();
      sim.draw(P, state, solved);
      fillList(dataList, sim.data(state));
      fillList(solList, solved ? sim.solution(state) : []);
      solList.style.display = solved ? "" : "none";
      btnToggle.textContent = solved ? "Nascondi soluzione" : "Mostra soluzione";
    }

    btnNew.addEventListener("click", function () { state = sim.generate(); render(); });
    btnToggle.addEventListener("click", function () { solved = !solved; render(); });
    render();
  }

  function init() {
    var nodes = document.querySelectorAll(".vecsim");
    for (var i = 0; i < nodes.length; i++) mount(nodes[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
