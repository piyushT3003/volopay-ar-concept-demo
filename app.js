!function() {
  "use strict";
  var t = function(t) {
    return document.querySelector(t);
  }, e = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var n, a = {
    name: "Demo Packaging Co.",
    gstin: "29AAAAA0000A1Z5",
    state: "Karnataka"
  }, i = {
    kaveri: {
      name: "Demo Textiles Pvt Ltd",
      city: "Mysuru",
      state: "Karnataka",
      gstin: "29BBBBB1111B1Z5",
      mail: "accounts@demotextiles.example",
      bank: "DEMO TEXTILES PVT LTD"
    },
    sharma: {
      name: "Demo Hardware Traders",
      city: "Pune",
      state: "Maharashtra",
      gstin: "27CCCCC2222C1Z5",
      mail: "billing@demohardware.example",
      bank: "DEMO HARDWARE TRADERS"
    },
    lotus: {
      name: "Demo Cold Chain LLP",
      city: "Hyderabad",
      state: "Telangana",
      gstin: "36DDDDD3333D1Z5",
      mail: "finance@democoldchain.example",
      bank: "DEMO COLD CHAIN LLP"
    }
  }, o = [ {
    no: "INV-1042",
    c: "lotus",
    amt: 105020,
    due: "12 Dec 2026",
    st: "sent"
  }, {
    no: "INV-1041",
    c: "sharma",
    amt: 48300,
    due: "18 Nov 2026",
    st: "over"
  }, {
    no: "INV-1040",
    c: "kaveri",
    amt: 26500,
    due: "2 Nov 2026",
    st: "paid"
  }, {
    no: "INV-1039",
    c: "sharma",
    amt: 72e3,
    due: "21 Oct 2026",
    st: "paid"
  } ], r = "INV-1043";
  function s() {
    n = {
      cust: "kaveri",
      lines: [ {
        d: "Corrugated boxes, 5-ply",
        h: "4819",
        q: 2e3,
        r: 38.5
      }, {
        d: "Printing and branding",
        h: "9989",
        q: 1,
        r: 12e3
      } ],
      sent: !1,
      paid: !1,
      method: "upi",
      screen: "home",
      reached: 1,
      matched: !1,
      run: 0,
      payAt: null
    };
  }
  function d(t) {
    var e = t < 0;
    t = Math.abs(t);
    var n = Math.round(100 * t) % 100 == 0;
    return (e ? "-" : "") + "₹" + t.toLocaleString("en-IN", {
      minimumFractionDigits: n ? 0 : 2,
      maximumFractionDigits: 2
    });
  }
  function c(t) {
    return String(t).replace(/[&<>"]/g, function(t) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
      }[t];
    });
  }
  function l() {
    var t = 0;
    n.lines.forEach(function(e) {
      t += Math.round((+e.q || 0) * (+e.r || 0) * 100) / 100;
    });
    var e = i[n.cust], o = e.state === a.state, r = Math.round(.18 * t * 100) / 100;
    return {
      sub: t,
      gst: r,
      intra: o,
      half: Math.round(.09 * t * 100) / 100,
      total: Math.round(100 * (t + r)) / 100,
      c: e
    };
  }
  function p() {
    var t = l(), e = t.c, i = n.lines.map(function(t) {
      return "<tr><td>" + c(t.d) + '<div class="sm">HSN ' + c(t.h) + '</div></td><td class="r">' + (+t.q || 0).toLocaleString("en-IN") + '</td><td class="r">' + d(+t.r || 0) + '</td><td class="r">' + d((+t.q || 0) * (+t.r || 0)) + "</td></tr>";
    }).join(""), o = t.intra ? "<div><span>CGST 9%</span><span>" + d(t.half) + "</span></div><div><span>SGST 9%</span><span>" + d(t.half) + "</span></div>" : "<div><span>IGST 18%</span><span>" + d(t.gst) + "</span></div>";
    return '<div class="top"><div><h3>Tax invoice</h3><div class="sm">' + r + ', 1 Dec 2026</div></div><div style="text-align:right"><div class="seller">' + a.name + '</div><div class="sm">GSTIN ' + a.gstin + '</div></div></div><div class="parties"><div><b>Billed to</b>' + c(e.name) + '<div class="sm">' + c(e.city) + ", " + c(e.state) + "<br>GSTIN " + e.gstin + '</div></div><div><b>Pay by</b>16 Dec 2026<div class="sm">UPI or bank transfer, from the link</div></div></div><table><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead><tbody>' + i + '</tbody></table><div class="tot"><div><span>Subtotal</span><span>' + d(t.sub) + "</span></div>" + o + '<div class="grand"><span>Total</span><span>' + d(t.total) + "</span></div></div>";
  }
  s();
  var m = [ "intro", "home", "create", "sent", "pay", "match", "partner" ], u = {
    intro: 0,
    home: 1,
    create: 1,
    sent: 1,
    pay: 2,
    match: 3,
    partner: 3
  }, v = [ "Invoice sent", "Customer pays", "Payment auto-matched" ], h = [];
  function f(t, n) {
    h.push(setTimeout(t, function(t) {
      return e ? 0 : t;
    }(n)));
  }
  function g(e) {
    h.forEach(clearTimeout), h = [], n.screen = e, m.forEach(function(n) {
      t("#" + n).hidden = n !== e;
    });
    var s = "partner" === e;
    t("#tab-inv").setAttribute("aria-current", s || "intro" === e ? "false" : "page"), 
    t("#tab-partner").setAttribute("aria-current", s ? "page" : "false"), t("#org").innerHTML = s ? "<i>LS</i>Learnall Solutions, preview" : "<i>DP</i>Demo Packaging Co.";
    var v, g, M, P, S, D = u[e];
    n.reached = Math.max(n.reached, D), y(n.sent || "home" !== e && "create" !== e ? D : 0), 
    "home" === e && (v = function() {
      var t = o.map(function(t) {
        return {
          no: t.no,
          c: t.c,
          amt: t.amt,
          due: t.due,
          st: t.st
        };
      });
      if (n.sent) {
        var e = l();
        t.unshift({
          no: r,
          c: n.cust,
          amt: e.total,
          due: "16 Dec 2026",
          st: n.matched ? "paid" : "sent",
          isNew: !0
        });
      }
      return t;
    }(), g = 0, M = 0, P = 0, v.forEach(function(t) {
      "paid" === t.st ? P += t.amt : (g += t.amt, "over" === t.st && (M += t.amt));
    }), t("#sums").innerHTML = "<div><small>Outstanding</small><strong>" + d(g) + '</strong></div><div class="bad"><small>Overdue</small><strong>' + d(M) + '</strong></div><div class="good"><small>Paid</small><strong>' + d(P) + "</strong></div>", 
    t("#list").innerHTML = v.map(function(t) {
      var e = b[t.st];
      return "<tr" + (t.isNew ? ' class="fresh"' : "") + "><td><b>" + t.no + "</b></td><td>" + c(i[t.c].name) + "<small>" + c(i[t.c].city) + "</small></td><td>" + t.due + '</td><td><span class="pill ' + e[0] + '">' + e[1] + '</span></td><td class="r"><b>' + d(t.amt) + "</b></td></tr>";
    }).join(""), t("#to-create").hidden = n.sent), "create" === e && (t("#cust").innerHTML = Object.keys(i).map(function(t) {
      return '<option value="' + t + '"' + (t === n.cust ? " selected" : "") + ">" + c(i[t].name) + ", " + c(i[t].city) + "</option>";
    }).join(""), t("#lines").innerHTML = n.lines.map(function(t, e) {
      return '<tr><td><input value="' + c(t.d) + '" data-i="' + e + '" data-k="d" aria-label="Item ' + (e + 1) + '"></td><td class="q"><input inputmode="decimal" value="' + t.q + '" data-i="' + e + '" data-k="q" aria-label="Quantity ' + (e + 1) + '"></td><td class="rt"><input inputmode="decimal" value="' + t.r + '" data-i="' + e + '" data-k="r" aria-label="Rate ' + (e + 1) + '"></td><td class="amt" data-amt="' + e + '"></td></tr>';
    }).join(""), w()), "sent" === e && function() {
      var e = l();
      t("#sent-p").textContent = r + " for " + d(e.total) + " is on its way to " + e.c.name + ". Volopay now watches for the payment.", 
      t("#preview2").innerHTML = p();
      var n = [ [ "Invoice created", "1 Dec 2026, " + d(e.total) + " including GST", !0 ], [ "Sent to " + e.c.mail, "Contains a link to pay by UPI or bank transfer", !0 ], [ "Opened by the customer", "Waiting", !1 ], [ "Payment received and matched", "Waiting", !1 ] ];
      x("#tl1", n), f(function() {
        n[2] = [ "Opened by the customer", "Just now", !0 ], x("#tl1", n);
      }, 1100);
    }(), "pay" === e && (S = l(), t("#pay-p").textContent = S.c.name + " opens the link from the email and pays " + d(S.total) + ". The phone is the customer's screen, not yours.", 
    t("#mail").innerHTML = '<div class="mh"><div><b>From</b> ' + a.name + "</div><div><b>To</b> " + c(S.c.mail) + "</div><div><b>Subject</b> Invoice " + r + " for " + d(S.total) + ', due 16 Dec 2026</div></div><div class="mb"><p>Hello ' + c(S.c.name) + ",</p><p>Your invoice " + r + " for " + d(S.total) + ' is ready. You can pay it by UPI or bank transfer from the link below.</p><span class="cta">Pay ' + d(S.total) + "</span></div>", 
    k(), T()), "match" === e && C(), "partner" === e && L(), window.scrollTo(0, 0);
    try {
      history.replaceState(null, "", "#" + e);
    } catch (t) {}
    window.__glHook && window.__glHook("screen", e);
  }
  function y(e) {
    t("#guide").innerHTML = v.map(function(t, a) {
      var i = a + 1;
      return '<li class="' + (i === e ? "cur" : i < e ? "done" : "") + '"><button data-step="' + i + '"' + (1 === i || 2 === i && n.sent || 3 === i && n.paid ? "" : " disabled") + (i === e ? ' aria-current="step"' : "") + "><b>" + (i < e ? "✓" : i) + '</b><span class="lbl">' + t + "</span></button></li>";
    }).join("");
  }
  t("#guide").addEventListener("click", function(t) {
    var e = t.target.closest("button");
    if (e && !e.disabled) {
      var a = +e.dataset.step;
      g(1 === a ? n.sent ? "sent" : "home" : 2 === a ? "pay" : "match");
    }
  }), t("#restart").onclick = function() {
    s(), g("intro");
  }, t("#tab-inv").onclick = function() {
    g("home");
  }, t("#tab-partner").onclick = function() {
    g("partner");
  };
  var b = {
    sent: [ "sent", "Sent" ],
    paid: [ "paid", "Paid" ],
    over: [ "over", "Overdue" ],
    draft: [ "draft", "Draft" ]
  };
  function w() {
    var e = l();
    n.lines.forEach(function(t, e) {
      var n = document.querySelector('[data-amt="' + e + '"]');
      n && (n.textContent = d((+t.q || 0) * (+t.r || 0)));
    }), t("#taxhint").textContent = e.intra ? "Both parties are in Karnataka, so GST is split into CGST and SGST." : "The customer is in " + e.c.state + ", so GST is charged as IGST.", 
    t("#preview").innerHTML = p(), t("#send").disabled = !(e.total > 0);
  }
  function x(e, n) {
    var a = n.findIndex(function(t) {
      return !t[2];
    });
    t(e).innerHTML = n.map(function(t, e) {
      return '<li class="' + (t[2] ? "on" : e === a ? "wait" : "") + '"><i></i><b>' + c(t[0]) + "</b><span>" + c(t[1]) + "</span></li>";
    }).join("");
  }
  function k() {
    var e = l(), i = t("#scr"), o = '<div class="bar"><span>10:42</span><span>5G  88%</span></div>';
    if (n.paid) i.innerHTML = o + '<div class="body"><div class="done"><div class="tick"><svg viewBox="0 0 40 40"><path d="M9 21l8 8 14-17"/></svg></div><div style="font-size:22px;font-weight:700">Payment sent</div><p class="hint" style="margin-top:6px">' + d(e.total) + " to " + a.name + "<br>for " + r + "</p></div></div>"; else {
      var s = "upi" === n.method, c = s ? function(t) {
        var e, n, a = 25, i = t, o = '<svg class="qr" viewBox="0 0 150 150" role="img" aria-label="Sample payment code for the demo, not scannable"><rect width="100%" height="100%" fill="#fff"/>';
        function r() {
          return (i = 1664525 * i + 1013904223 >>> 0) / 4294967296;
        }
        function s(t, e) {
          o += '<rect x="' + 6 * t + '" y="' + 6 * e + '" width="42" height="42" fill="#1D2140"/><rect x="' + 6 * (t + 1) + '" y="' + 6 * (e + 1) + '" width="30" height="30" fill="#fff"/><rect x="' + 6 * (t + 2) + '" y="' + 6 * (e + 2) + '" width="18" height="18" fill="#1D2140"/>';
        }
        for (n = 0; n < a; n++) for (e = 0; e < a; e++) e < 8 && n < 8 || e > 16 && n < 8 || e < 8 && n > 16 || r() > .52 && (o += '<rect x="' + 6 * e + '" y="' + 6 * n + '" width="6" height="6" fill="#1D2140"/>');
        return s(0, 0), s(18, 0), s(0, 18), o + "</svg>";
      }(1043) + '<p class="hint" style="text-align:center">Sample code for the demo. Scan it, or pay from your UPI app.</p><div class="kv"><div><span>Pay to</span><b>demopack@sample</b></div><div><span>Note</span><b>' + r + "</b></div></div>" : '<div class="kv" style="margin-top:0"><div><span>Account name</span><b>Demo Packaging Co.</b></div><div><span>Account number</span><b>0000 1234 5678</b></div><div><span>IFSC</span><b>SAMP0000001</b></div><div><span>Reference</span><b>' + r + '</b></div></div><p class="hint" style="margin-top:10px">Add ' + r + " as the transfer reference so the payment can be matched to this invoice.</p>";
      i.innerHTML = o + '<div class="body"><div class="from">' + a.name + ", invoice " + r + '</div><div class="amount">' + d(e.total) + '</div><div class="due">Due 16 Dec 2026</div><div class="seg" role="group" aria-label="Payment method"><button data-m="upi" aria-pressed="' + s + '">UPI</button><button data-m="bank" aria-pressed="' + !s + '">Bank transfer</button></div>' + c + '<button class="btn big pay" id="pay-btn" style="margin-top:18px">Pay ' + d(e.total) + "</button></div>";
    }
  }
  function M() {
    var t = l().c;
    return "upi" === n.method ? "UPI/412398765432/" + r + " " + t.bank : "NEFT-N33612345678-" + t.bank + "-" + r;
  }
  function T() {
    var e = l(), a = n.paid ? '<div class="row in"><span class="coin">₹</span><div><b>Credit received</b><small>' + c(M()) + '</small></div><div class="amt">+' + d(e.total) + "</div></div>" : '<div class="row empty"><span class="coin" style="background:rgba(110,170,255,.1);color:var(--mut)">₹</span><div>No new credits yet<small>Your bank sends them here as they arrive</small></div></div>';
    t("#feed").innerHTML = "<h3>Your bank account feed</h3>" + a, t("#pay-next").hidden = !n.paid, 
    y(2);
  }
  function C() {
    var a = l(), o = ++n.run;
    window.__glHook && window.__glHook("matchStart");
    var s = M(), p = [ {
      no: r,
      c: n.cust,
      amt: a.total,
      due: "16 Dec 2026",
      me: !0
    }, {
      no: "INV-1042",
      c: "lotus",
      amt: 105020,
      due: "12 Dec 2026"
    }, {
      no: "INV-1041",
      c: "sharma",
      amt: 48300,
      due: "18 Nov 2026",
      over: !0
    } ], m = p.filter(function(t) {
      return !t.me && Math.abs(t.amt - a.total) < .005;
    });
    n.matched = !1, t("#match-h").textContent = "Matching the payment", t("#match-p").textContent = "The credit arrived and nobody entered anything. Volopay is working out which invoice it belongs to.", 
    t("#m-amt").textContent = "+" + d(a.total), t("#m-nar").innerHTML = c(s).replace(r, "<mark>" + r + "</mark>"), 
    t("#m-meta").textContent = ("upi" === n.method ? "UPI" : "Bank transfer") + " credit, 1 Dec 2026", 
    t("#posted").hidden = !0, t("#m-next").hidden = !0;
    var u = [ [ "Amount equals " + r, d(a.total) + " credited, " + d(a.total) + " invoiced" ], [ "upi" === n.method ? "Invoice number found in the payment note" : "Invoice number found in the transfer reference", "upi" === n.method ? r + " is in the UPI note" : r + " is in the NEFT reference" ], [ "Payer is the billed customer", a.c.name + " matches the sender name" ], [ m.length ? "Another open invoice has the same amount" : "No other open invoice fits", m.length ? m[0].no + " is also " + d(a.total) + ", so the reference decided it" : "Only " + r + " is a candidate" ] ], v = u.map(function() {
      return "";
    });
    function h() {
      Array.prototype.forEach.call(t("#checks").children, function(t, e) {
        t.className = v[e];
      });
    }
    function g(e) {
      Array.prototype.forEach.call(t("#open").children, function(t, n) {
        var a = p[n];
        t.className = "inv3" + ("hit" === e ? a.me ? " hit" : " dim" : "cand" === e && a.me ? " cand" : "");
        var i = t.querySelector(".front"), o = t.querySelector(".back");
        o && (i.setAttribute("aria-hidden", "hit" === e), o.setAttribute("aria-hidden", "hit" !== e));
      });
    }
    t("#checks").innerHTML = u.map(function(t) {
      return "<li><i></i><div>" + c(t[0]) + "<span>" + c(t[1]) + "</span></div></li>";
    }).join(""), t("#open").innerHTML = p.map(function(t) {
      var e = t.over ? '<span class="pill over">Overdue</span>' : '<span class="pill sent">Sent</span>';
      return '<div class="inv3"><div class="flip">' + ('<div class="face front"><div><div class="no">' + t.no + "</div><small>" + c(i[t.c].name) + ", due " + t.due + '</small></div><div class="a">' + d(t.amt) + "<div>" + e + "</div></div></div>") + (t.me ? '<div class="face back" aria-hidden="true"><span class="okdot"></span><div><div class="no">' + t.no + " paid in full</div><small>Matched to the " + ("upi" === n.method ? "UPI" : "bank transfer") + " credit of " + d(t.amt) + '</small></div><div class="a"><span class="pill paid">Paid</span></div></div>' : "") + "</div></div>";
    }).join(""), h(), g("idle");
    var b = 500;
    u.forEach(function(t, e) {
      f(function() {
        o === n.run && (v[e] = "run", h());
      }, b), f(function() {
        o === n.run && (v[e] = "ok", h(), 1 === e && g("cand"));
      }, b += 750), b += 150;
    }), f(function() {
      o === n.run && function(t, n, a) {
        if (e || !t || !n || !document.body.animate) return void a();
        function i() {
          if (window.__glCoin) window.__glCoin(t, n, a); else {
            var e = t.getBoundingClientRect(), i = n.getBoundingClientRect(), o = document.createElement("div");
            o.className = "coin3", o.innerHTML = '<div class="spin3"><i class="e"></i><i class="f">₹</i><i class="b">₹</i></div>', 
            document.body.appendChild(o);
            var r = e.left + 30, s = e.top + e.height / 2 - 27, d = i.left + i.width - 110, c = i.top + i.height / 2 - 27, l = (r + d) / 2, p = Math.min(s, c) - 120;
            o.animate([ {
              transform: "translate3d(" + r + "px," + s + "px,0) scale(.5)",
              opacity: 0
            }, {
              transform: "translate3d(" + r + "px," + s + "px,0) scale(1)",
              opacity: 1,
              offset: .14
            }, {
              transform: "translate3d(" + l + "px," + p + "px,0) scale(1.4)",
              opacity: 1,
              offset: .6
            }, {
              transform: "translate3d(" + d + "px," + c + "px,0) scale(.6)",
              opacity: .9
            } ], {
              duration: 1150,
              easing: "cubic-bezier(.45,0,.25,1)"
            }).onfinish = function() {
              o.remove(), a();
            };
          }
        }
        var o = n.getBoundingClientRect();
        o.top < 70 || o.bottom > window.innerHeight ? (n.scrollIntoView({
          block: "center",
          behavior: "smooth"
        }), setTimeout(i, 550)) : i();
      }(t("#m-amt"), t("#open").children[0], function() {
        if (o === n.run) {
          n.matched = !0, g("hit"), window.__glHook && window.__glHook("matched"), t("#match-h").textContent = "Payment matched to " + r, 
          t("#match-p").textContent = d(a.total) + " from " + a.c.name + " is applied and the invoice is marked paid. Nobody typed a thing.";
          var e = t("#posted");
          e.innerHTML = '<h3>Recorded in the books <span>Sample entry, as it would reach Zoho Books</span></h3><table><thead><tr><th>Account</th><th class="r">Debit</th><th class="r">Credit</th></tr></thead><tbody><tr><td>Bank account</td><td class="r">' + d(a.total) + '</td><td class="r"></td></tr><tr><td>Accounts receivable, ' + c(a.c.name) + '</td><td class="r"></td><td class="r">' + d(a.total) + "</td></tr></tbody></table>", 
          e.hidden = !1, t("#m-next").hidden = !1, y(3);
        }
      });
    }, b + 200);
  }
  function L() {
    var e = l(), a = [ {
      n: "Demo Packaging Co.",
      b: "Zoho Books",
      o: 153320 + (n.sent && !n.matched ? e.total : 0),
      ov: 48300,
      p: n.matched ? 100 : 0,
      m: n.matched ? "100%" : "",
      you: !0,
      note: n.matched ? r + " matched the moment the payment arrived" : "No payments matched yet"
    }, {
      n: "Client B, trading",
      b: "Zoho Books",
      o: 412e3,
      ov: 96500,
      p: 88,
      m: "88%"
    }, {
      n: "Client C, logistics",
      b: "Tally",
      o: 268400,
      ov: 0,
      p: 94,
      m: "94%"
    }, {
      n: "Client D, retail",
      b: "Zoho Books",
      o: 77200,
      ov: 77200,
      p: 71,
      m: "71%"
    }, {
      n: "Client E, services",
      b: "Xero",
      o: 155e3,
      ov: 22e3,
      p: 90,
      m: "90%"
    }, {
      n: "Client F, manufacturing",
      b: "Zoho Books",
      o: 530750,
      ov: 131e3,
      p: 83,
      m: "83%"
    } ], i = 0, o = 0;
    a.forEach(function(t) {
      i += t.o, o += t.ov;
    }), t("#psums").innerHTML = "<div><small>Outstanding across clients</small><strong>" + d(i) + '</strong></div><div class="bad"><small>Overdue</small><strong>' + d(o) + "</strong></div><div><small>Clients on Volopay</small><strong>6</strong></div>", 
    t("#plist").innerHTML = a.map(function(t, e) {
      return "<tr" + (t.you ? ' class="you"' : "") + "><td><b>" + c(t.n) + "</b>" + (t.note ? "<small>" + c(t.note) + "</small>" : "") + "</td><td>" + t.b + '</td><td class="r"><b>' + d(t.o) + '</b></td><td class="r" style="color:' + (t.ov ? "var(--bad)" : "var(--mut)") + '">' + (t.ov ? d(t.ov) : "None") + '</td><td><div style="display:flex;align-items:center;gap:12px"><div class="meter"><i style="width:' + t.p + '%"></i></div><span style="min-width:40px;font-size:13px;text-align:right">' + t.m + "</span></div></td></tr>";
    }).join("");
    var s = 0;
    a.forEach(function(t) {
      t.o > s && (s = t.o);
    });
    var p = t("#c3plane");
    p.innerHTML = a.map(function(t, e) {
      return '<div class="b3' + (t.you ? " you" : "") + '" role="button" tabindex="0" aria-label="' + c(t.n) + ", " + d(t.o) + ' outstanding" style="left:' + 72 * e + "px;--o:" + Math.round(t.ov / t.o * 100) + '%"><span class="t"></span><span class="s"></span><span class="r"></span></div>';
    }).join("");
    var m = p.children, u = t("#plist").children;
    function v(e) {
      window.__glPick && window.__glPick(e), Array.prototype.forEach.call(m, function(t, n) {
        t.classList.toggle("on", n === e);
      }), Array.prototype.forEach.call(u, function(t, n) {
        t.classList.toggle("on", n === e);
      });
      var n = a[e];
      t("#c3info").innerHTML = '<div class="hint">' + (n.you ? "The client from this demo" : "Sample client") + "</div><h3>" + c(n.n) + "</h3><dl><div><dt>Outstanding</dt><dd>" + d(n.o) + '</dd></div><div><dt>Overdue</dt><dd class="' + (n.ov ? "neg" : "") + '">' + (n.ov ? d(n.ov) : "None") + "</dd></div><div><dt>Matched automatically</dt><dd>" + (n.m || "No payments yet") + "</dd></div><div><dt>Books</dt><dd>" + n.b + "</dd></div></dl>";
    }
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        Array.prototype.forEach.call(m, function(t, e) {
          t.style.setProperty("--h", Math.max(10, Math.round(a[e].o / s * 170)) + "px");
        });
      });
    }), v(0), window.__glChart && window.__glChart(a, v), Array.prototype.forEach.call(m, function(t, e) {
      t.onmouseenter = t.onfocus = t.onclick = function() {
        v(e);
      }, t.onkeydown = function(t) {
        "Enter" !== t.key && " " !== t.key || (t.preventDefault(), v(e));
      };
    }), Array.prototype.forEach.call(u, function(t, e) {
      t.onmouseenter = function() {
        v(e);
      };
    });
  }
  t("#to-create").onclick = function() {
    g("create");
  }, t("#cust").addEventListener("change", function(t) {
    n.cust = t.target.value, w();
  }), t("#lines").addEventListener("input", function(t) {
    var e = t.target.dataset.i, a = t.target.dataset.k;
    null != e && (n.lines[e][a] = "d" === a ? t.target.value : parseFloat(String(t.target.value).replace(/,/g, "")) || 0, 
    w());
  }), t("#cancel-create").onclick = function() {
    g("home");
  }, t("#send").onclick = function() {
    n.sent = !0, n.paid = !1, n.matched = !1;
    var a = t("#preview"), i = a.getBoundingClientRect();
    if (!e && i.width && a.animate) {
      var o = document.createElement("div");
      o.className = "doc flyer", o.innerHTML = p(), o.style.cssText = "position:fixed;left:" + i.left + "px;top:" + i.top + "px;width:" + i.width + "px;margin:0;z-index:60;pointer-events:none;transform-origin:50% 0", 
      document.body.appendChild(o), a.style.visibility = "hidden", t("#send").disabled = !0;
      var r = window.innerWidth - i.left - .6 * i.width, s = -i.top - .35 * i.height;
      o.animate([ {
        transform: "perspective(1400px) rotateX(0deg) translate3d(0,0,0) scale(1)",
        opacity: 1
      }, {
        transform: "perspective(1400px) rotateX(26deg) rotateY(-12deg) translate3d(0,-14px,140px) scale(.93)",
        opacity: 1,
        offset: .32
      }, {
        transform: "perspective(1400px) rotateX(72deg) rotateY(-42deg) translate3d(" + r + "px," + s + "px,0) scale(.1)",
        opacity: 0
      } ], {
        duration: 1e3,
        easing: "cubic-bezier(.5,0,.3,1)"
      }).onfinish = function() {
        o.remove(), a.style.visibility = "", t("#send").disabled = !1, g("sent");
      };
    } else g("sent");
  }, t("#to-pay").onclick = function() {
    g("pay");
  }, t("#scr").addEventListener("click", function(a) {
    var i = a.target.closest("[data-m]");
    if (i) return n.method = i.dataset.m, void k();
    var o = a.target.closest("#pay-btn");
    o && !n.paid && (o.disabled = !0, o.innerHTML = '<span class="spin"></span>Paying', 
    f(function() {
      n.paid = !0, n.payAt = new Date, k(), y(2), T(), window.__glHook && window.__glHook("paid"), 
      window.innerWidth < 980 && f(function() {
        t("#pay-next").scrollIntoView({
          block: "center",
          behavior: e ? "auto" : "smooth"
        });
      }, 900);
    }, 1300));
  }), t("#to-match").onclick = function() {
    g("match");
  }, t("#replay").onclick = function() {
    C();
  }, t("#to-partner").onclick = function() {
    g("partner");
  }, window.__demo = {
    inr: d,
    state: function() {
      var t = l();
      return {
        no: r,
        seller: a,
        cust: t.c,
        lines: n.lines.map(function(t) {
          return {
            d: t.d,
            q: +t.q || 0,
            r: +t.r || 0
          };
        }),
        sub: t.sub,
        intra: t.intra,
        half: t.half,
        gst: t.gst,
        total: t.total,
        method: n.method,
        paid: n.paid,
        matched: n.matched,
        screen: n.screen
      };
    },
    rerender: function() {
      "partner" === n.screen && L();
    }
  }, function() {
    var t = document.getElementById("bg");
    if (t && t.getContext) {
      var n, a, i = t.getContext("2d"), o = Math.min(2, window.devicePixelRatio || 1), r = [];
      c(), addEventListener("resize", c);
      for (var s = Math.min(110, Math.round(innerWidth / 12)), d = 0; d < s; d++) r.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.8 * Math.random() + .4,
        s: 22e-5 * Math.random() + 5e-5,
        a: .55 * Math.random() + .15,
        b: Math.random() < .14,
        t: 6.28 * Math.random()
      });
      window.__bgRestart = function() {
        requestAnimationFrame(l);
      }, l();
    }
    function c() {
      n = t.width = innerWidth * o, a = t.height = innerHeight * o, t.style.width = innerWidth + "px", 
      t.style.height = innerHeight + "px";
    }
    function l() {
      i.clearRect(0, 0, n, a);
      for (var t = 0; t < r.length; t++) {
        var s = r[t];
        s.y -= s.s, s.t += .01, s.y < -.05 && (s.y = 1.05, s.x = Math.random());
        var d = (s.x + .004 * Math.sin(s.t)) * n, c = s.y * a, p = s.r * o * (s.b ? 9 : 2.6), m = i.createRadialGradient(d, c, 0, d, c, p), u = s.b ? .22 * s.a : s.a * (.6 + .4 * Math.sin(2 * s.t));
        m.addColorStop(0, "rgba(130,205,255," + u.toFixed(3) + ")"), m.addColorStop(1, "rgba(130,205,255,0)"), 
        i.fillStyle = m, i.beginPath(), i.arc(d, c, p, 0, 6.2832), i.fill();
      }
      e || document.documentElement.classList.contains("gl") || requestAnimationFrame(l);
    }
  }();
  var P = (location.hash || "").replace("#", ""), S = window.matchMedia && window.matchMedia("(pointer:fine)").matches;
  function D(t, n) {
    if (t && !e && S) {
      t.classList.add("tilt");
      var a = !1;
      t.addEventListener("pointerdown", function() {
        a = !0;
        var e = getComputedStyle(t).transform;
        t.style.transition = "none", e && "none" !== e && (t.style.transform = e);
      }), window.addEventListener("pointerup", function() {
        a && (a = !1, setTimeout(function() {
          t.style.transition = "";
        }, 0));
      }), t.addEventListener("pointermove", function(e) {
        if (!a) {
          var i = t.getBoundingClientRect(), o = (e.clientX - i.left) / i.width, r = (e.clientY - i.top) / i.height;
          t.classList.add("live"), t.style.transform = "perspective(1100px) rotateX(" + ((.5 - r) * n).toFixed(2) + "deg) rotateY(" + ((o - .5) * n).toFixed(2) + "deg)", 
          t.style.setProperty("--gx", (100 * o).toFixed(1) + "%"), t.style.setProperty("--gy", (100 * r).toFixed(1) + "%");
        }
      }), t.addEventListener("pointerleave", function() {
        t.classList.remove("live"), t.style.transform = "";
      });
    }
  }
  D(t("#preview"), 5), D(t("#preview2"), 6), D(t("#phonewrap"), 9), D(t(".credit"), 6), 
  D(t("#mail"), 5), e || (t("#intro").addEventListener("pointermove", function(e) {
    var n = e.clientX / window.innerWidth - .5, a = e.clientY / window.innerHeight - .5, i = t("#stack");
    i.style.setProperty("--rx", (16 * n).toFixed(2) + "deg"), i.style.setProperty("--ry", (12 * -a).toFixed(2) + "deg");
  }), t("#c3stage").addEventListener("pointermove", function(e) {
    var n = this.getBoundingClientRect();
    t("#c3plane").style.setProperty("--rx", (24 * ((e.clientX - n.left) / n.width - .5)).toFixed(2) + "deg");
  }), t("#c3stage").addEventListener("pointerleave", function() {
    t("#c3plane").style.setProperty("--rx", "0deg");
  })), t("#start").onclick = function() {
    g("home");
  }, t("#skip-partner").onclick = function() {
    n.sent = !0, n.paid = !0, n.matched = !0, g("partner");
  }, m.indexOf(P) > -1 && "intro" !== P ? ("create" !== P && "home" !== P && (n.sent = !0), 
  "match" !== P && "partner" !== P || (n.paid = !0, n.payAt = new Date), "partner" === P && (n.matched = !0), 
  g(P)) : g("intro");
}();