document.getElementById("intro").showModal?.();

{
  const URL_DEMO =
    "https://claude.ai/artifact/1tUef5JZYE7DY3jFCqZzhP#demo";
  const $ = (i) => document.getElementById(i),
    esc = (s) =>
      String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"),
    nf = (n) => Math.round(n).toLocaleString("en-IN");
  const qr = (t) => {
    try {
      const q = qrcode(0, "M");
      q.addData(t);
      q.make();
      return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    } catch (e) {
      return '<svg viewBox="0 0 10 10"><path d="M0 0h4v4H0zM6 0h4v4H6zM0 6h4v4H0zM6 6h2v2H6zM8 8h2v2H8z"/></svg>';
    }
  };
  const M = [
    "QR scans",
    "Registrations",
    "Coupons redeemed",
    "People who came",
  ];
  const C = {
    flyer: {
      t: "Newspaper flyer",
      k: "F",
      off: "₹200 off",
      sub: "on a bill of ₹999 or more",
      vendor: "Fashion store",
      src: ["Newspaper A", "Newspaper B"],
      min: 1,
      steps: ["poster", "form", "coupon"],
    },
    college: {
      t: "College outreach",
      k: "C",
      off: "Couple offer: 2 for 1",
      sub: "both people must be present",
      vendor: "Food court",
      src: ["College A", "College B"],
      min: 2,
      steps: ["poster", "form", "coupon"],
    },
    social: {
      t: "Social check-in",
      k: "S",
      off: "Free cold coffee",
      sub: "on your next visit",
      vendor: "Café",
      src: ["Help desk"],
      min: 1,
      steps: ["post", "poster", "form", "coupon"],
    },
  };
  const VIS = ["Riya Sharma", "Aman Verma", "Sana Ali", "Dev Soni"];
  const guest = (i) => ({
    name: VIS[i % 4],
    mob: "70000 " + String(i + 1).padStart(5, "0"),
  });
  const fresh = () => ({
    v: 2,
    c: "flyer",
    role: "v",
    step: 0,
    vi: 0,
    ...guest(0),
    src: 0,
    party: 2,
    code: "",
    st: "",
    err: "",
    dup: false,
    data: {
      flyer: [
        [260, 150, 48, 108],
        [152, 86, 26, 55],
      ],
      college: [
        [120, 92, 33, 66],
        [68, 50, 18, 36],
      ],
      social: [[70, 61, 22, 49]],
    },
    ppl: [
      ["flyer", 0, "Arjun Meena", "70000 00101", "PW-F-8KQ2M", 3],
      ["flyer", 1, "Neha Jain", "70000 00102", "PW-F-T4XWB", 0],
      ["flyer", 0, "Farhan Qureshi", "70000 00103", "PW-F-J9RCD", 2],
      ["college", 0, "Kabir Khan", "70000 00104", "PW-C-M3HVP", 2],
      ["college", 1, "Pooja Saini", "70000 00105", "PW-C-6ZNEA", 0],
      ["college", 0, "Tanvi Joshi", "70000 00106", "PW-C-R7YGK", 2],
      ["social", 0, "Ishaan Gupta", "70000 00107", "PW-S-X5BDT", 0],
      ["social", 0, "Meera Rathore", "70000 00108", "PW-S-2WFUQ", 2],
    ].map(([c, src, n, m, code, p]) => ({ c, src, n, m, code, p })),
  });
  let S = fresh();
  const cur = () => C[S.c].steps[S.step],
    go = (s) => {
      S.step = C[S.c].steps.indexOf(s);
    },
    rec = () => S.ppl.find((x) => x.code === S.code),
    dig = (s) => s.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  const sum = (c) =>
    S.data[c].reduce((a, r) => a.map((x, i) => x + r[i]), [0, 0, 0, 0]);
  const start = (c) => {
    if (S.code) S.vi++;
    Object.assign(
      S,
      {
        c,
        role: "v",
        step: 0,
        src: 0,
        party: 2,
        code: "",
        st: "",
        err: "",
        dup: false,
      },
      guest(S.vi),
    );
  };
  const why = {
    poster: [
      "Each QR knows where it was placed",
      "Change the source on the phone, then scan. The scan is added to that newspaper, college or desk.",
    ],
    form: [
      "Name and mobile number, nothing else",
      "The scan has already been counted, even if the visitor stops here.",
    ],
    post: [
      "The post comes first",
      "The visitor shows their photo, video or story at the help desk. Staff check it, then let them scan the QR.",
    ],
    coupon: [
      "A coupon that needs a visit",
      "It has its own code, vendor and expiry date. The visitor is now in the list below, by name.",
    ],
    redeem: [
      "A missed call checks the number",
      "The vendor calls the number on the coupon. If the phone in front of them rings, the number is real.",
    ],
    call: [
      "Now count the people",
      "The vendor enters how many came. That number becomes your actual footfall.",
    ],
    ok: [
      "The visit is now counted",
      "Scan, registration, redemption and footfall are linked to one source and one person. Try the same coupon again.",
    ],
    no: [
      "One coupon, one use",
      "Every used code is remembered, so copies and screenshots are refused.",
    ],
    bad: [
      "A wrong number gets nothing",
      "The coupon stays unused and the visit is not counted.",
    ],
    wait: [
      "The vendor side",
      "Vendors see this on their own phone. Claim a coupon on the visitor phone first.",
    ],
  };
  const selfie = `<svg viewBox="0 0 280 150" aria-hidden="true"><path fill="#ff9dbf" d="M0 0h280v150H0z"/><path fill="#c2145a" d="M30 150V52h70V30h80v22h70v98z"/><path fill="#ffc61a" d="M48 74h36v24H48zM196 74h36v24h-36zM112 50h56v16h-56z"/><path fill="#2b0618" d="M112 150V98a28 28 0 0 1 56 0v52z"/><circle cx="124" cy="104" r="15" fill="#e8b08e"/><path fill="#fff" d="M98 150q2-30 26-30t26 30z"/><circle cx="160" cy="108" r="14" fill="#c98a66"/><path fill="#ffe6ef" d="M136 150q2-26 24-26t24 26z"/></svg>`;
  const post = `<div class="post">${selfie}<p>Checked in at <b>PINKWALK, Jagatpura</b></p></div>`;
  const visitor = () => {
    const c = C[S.c],
      s = cur();
    if (s === "post")
      return `<div class="off">Post, then get a coupon</div>${post}<p class="g">Photo, video or story. Show it at the help desk.</p><button data-a="staff">Show the post to staff</button>`;
    if (s === "poster")
      return `<div class="poster"><div class="off">${c.off}</div>${c.sub}<div class="qr">${qr("PINKWALK-DEMO-" + S.c + "-" + S.src)}</div><b>Scan to claim</b></div>${c.src.length > 1 ? `<label>This QR is placed in<select id="src-pick">${c.src.map((o, i) => `<option value="${i}"${i === S.src ? " selected" : ""}>${o}</option>`).join("")}</select></label>` : '<p class="g">This QR stays at the help desk.</p>'}<button data-a="scan">Scan this QR</button>`;
    if (s === "form")
      return `<div class="off">${c.off}</div><p class="g">${c.sub}</p><label>Your name<input id="name" value="${esc(S.name)}" autocomplete="off"></label><label>Mobile number<input id="mob" inputmode="tel" value="${esc(S.mob)}" autocomplete="off"></label>${S.err ? `<p class="err" role="alert">${S.err}</p>` : ""}<label class="ck"><input type="checkbox" id="ck">Also send me future PINKWALK offers</label><button data-a="claim">Get my coupon</button>`;
    const r = rec();
    return `${S.dup ? '<p class="err">This number already has a coupon. Here it is again.</p>' : ""}<div class="cpn"><div><div class="off">${c.off}</div>${c.sub}<br><b>${c.vendor}</b></div><div><div class="qr">${qr(S.code)}</div><strong>${S.code}</strong><br>${r.p ? "Used" : "Valid 7 days, one use"}</div></div><p class="g">${r.p ? "Thank you for visiting." : "Bring this same phone with you."}</p>${r.p ? '<button data-a="again">Next visitor</button>' : `<button data-a="staff">${S.c === "social" ? "Come back and show it" : "Show it at the mall"}</button>`}`;
  };
  const staff = () => {
    const c = C[S.c],
      s = cur();
    if (s === "post")
      return `<div class="off">Check the post</div>${post}<p class="g">Is PINKWALK tagged and the post live?</p><button data-a="approve">Yes, let them scan the QR</button>`;
    if (s !== "coupon")
      return `<div class="off">Enter a coupon code</div><p class="g">No coupon has been shown yet.</p><button data-a="visitor">Go to the visitor phone</button>`;
    const r = rec();
    if (S.st === "no" || (r.p && S.st !== "ok"))
      return `<div class="res no"><div class="off">Already used</div>${S.code} was used earlier. Do not give the offer.</div><button data-a="again">Next visitor</button>`;
    if (S.st === "ok")
      return `<div class="res ok"><div class="off">Coupon used</div>${c.off}<br>${r.p} ${r.p === 1 ? "person" : "people"} counted</div><button data-a="retry">Try the same coupon again</button><button data-a="again">Next visitor</button>`;
    if (S.st === "bad")
      return `<div class="res no"><div class="off">Number not matched</div>Do not give the offer. The coupon is still unused.</div><button data-a="again">Next visitor</button>`;
    const card = `<div class="cpn"><div><strong>${c.off}</strong><br>${c.vendor}</div><div><strong>${esc(r.n)}</strong><br>${esc(r.m)}<br>${S.code}, not used yet</div></div>`;
    if (S.st !== "call")
      return `<div class="off">Valid coupon</div>${card}<p class="g">Check that the number belongs to this visitor.</p><button data-a="call">Call ${esc(r.m)}</button>`;
    return `${card}<div class="call">Calling ${esc(r.m)}. Is the visitor's phone ringing?</div><div class="stp"><span>People who came</span><span><button data-a="less" aria-label="One fewer">−</button><b>${S.party}</b><button data-a="more" aria-label="One more">+</button></span></div><button data-a="redeem">It rang, mark as used</button><button data-a="refuse">It did not ring</button>`;
  };
  const draw = () => {
    const c = C[S.c],
      s = cur(),
      d = sum(S.c);
    $("tabs").innerHTML = Object.entries(C)
      .map(
        ([k, v]) =>
          `<button data-c="${k}" aria-pressed="${k === S.c}">${v.t}</button>`,
      )
      .join("");
    $("roles").innerHTML = [
      ["v", "Visitor phone"],
      ["s", "Vendor phone"],
    ]
      .map(
        ([k, t]) =>
          `<button data-r="${k}" aria-pressed="${k === S.role}">${t}</button>`,
      )
      .join("");
    $("scr").className = "scr" + (S.role === "s" ? " staff" : "");
    $("scr").innerHTML =
      `<div class="top">PINKWALK<small>${S.role === "s" ? "Vendor page" : "Demo"}</small></div><div class="bd">${S.role === "s" ? staff() : visitor()}</div>`;
    $("scr").scrollTop = 0;
    const w =
      why[
        S.role === "s"
          ? s === "post"
            ? "post"
            : s === "coupon"
              ? S.st || (rec().p ? "no" : "redeem")
              : "wait"
          : s
      ];
    $("why").innerHTML = `<h3>${w[0]}</h3><p>${w[1]}</p>`;
    $("fh").textContent = "Live tracking: " + c.t.toLowerCase();
    if (!$("fun").children.length)
      $("fun").innerHTML = M.map(
        (t) =>
          `<div class="row"><span>${t}</span><div><i></i></div><span class="n"></span></div>`,
      ).join("");
    const mx = Math.max(...d);
    [...$("fun").children].forEach((r, i) => {
      r.querySelector("i").style.width = (d[i] / mx) * 100 + "%";
      r.querySelector(".n").textContent = nf(d[i]);
    });
    $("src").innerHTML =
      c.src.length > 1
        ? `<table><thead><tr><th>By source</th><th>Scans</th><th>Registered</th><th>Redeemed</th><th>People</th></tr></thead><tbody>${c.src.map((n, i) => `<tr><td>${n}</td>${S.data[S.c][i].map((x) => `<td>${nf(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
        : "";
    $("tn").textContent = nf(
      S.c === "social" ? d[3] : sum("flyer")[3] + sum("college")[3],
    );
    $("tt").textContent =
      S.c === "social"
        ? "people on return visits with a check-in coupon, kept separate from new footfall"
        : "people brought to the mall by flyers and colleges together";
    $("ppl").innerHTML = S.ppl
      .filter((x) => x.c === S.c)
      .slice(0, 5)
      .map(
        (x) =>
          `<tr><td><b>${esc(x.n)}</b><small>${esc(x.m)}</small></td><td>${c.src[x.src]}<small>${c.vendor}</small></td><td>${x.p ? `<span class="u">Used</span><small>${x.p} ${x.p === 1 ? "person" : "people"}</small>` : `Not used yet<small>${x.code}</small>`}</td></tr>`,
      )
      .join("");
  };
  const act = {
    approve() {
      S.role = "v";
      go("poster");
    },
    scan() {
      S.data[S.c][S.src][0]++;
      go("form");
    },
    claim() {
      const m = dig(S.mob);
      S.err = !S.name.trim()
        ? "Please enter your name."
        : !/^[6-9]\d{9}$/.test(m)
          ? "Enter a 10-digit number that starts with 6, 7, 8 or 9."
          : "";
      if (S.err) return;
      const old = S.ppl.find((x) => x.c === S.c && dig(x.m) === m);
      if (old) {
        S.code = old.code;
        S.dup = true;
      } else {
        const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
        S.code =
          "PW-" +
          C[S.c].k +
          "-" +
          Array.from(
            { length: 5 },
            () => a[(Math.random() * a.length) | 0],
          ).join("");
        S.data[S.c][S.src][1]++;
        S.ppl.unshift({
          c: S.c,
          src: S.src,
          n: S.name.trim(),
          m: m.slice(0, 5) + " " + m.slice(5),
          code: S.code,
          p: 0,
        });
      }
      go("coupon");
    },
    staff() {
      S.role = "s";
    },
    visitor() {
      S.role = "v";
    },
    call() {
      S.st = "call";
    },
    refuse() {
      S.st = "bad";
    },
    less() {
      S.party = Math.max(C[S.c].min, S.party - 1);
    },
    more() {
      S.party = Math.min(20, S.party + 1);
    },
    redeem() {
      const r = rec(),
        d = S.data[S.c][r.src];
      d[2]++;
      d[3] += S.party;
      r.p = S.party;
      S.st = "ok";
    },
    retry() {
      S.st = "no";
    },
    again() {
      start(S.c);
    },
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { a, c, r } = b.dataset;
    if (a) act[a]();
    else if (c) start(c);
    else if (r) S.role = r;
    else if (b.id === "reset") S = fresh();
    else return;
    draw();
    const q = a
      ? `[data-a="${a}"]`
      : c
        ? `[data-c="${c}"]`
        : r
          ? `[data-r="${r}"]`
          : "";
    (
      (q && document.querySelector(q)) ||
      $("scr").querySelector("button")
    )?.focus({ preventScroll: true });
  });
  $("scr").addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "name" || t.id === "mob") S[t.id] = t.value;
  });
  $("scr").addEventListener("change", (e) => {
    if (e.target.id === "src-pick") {
      S.src = +e.target.value;
      draw();
      $("src-pick").focus({ preventScroll: true });
    }
  });
  $("heroqr").innerHTML = qr(URL_DEMO);
  const F = [
    ["fl", "Flyers distributed", 1000, 50000, 1000, 10000, (v) => nf(v)],
    ["sc", "Readers who scan", 0.5, 10, 0.5, 2, (v) => v + "%"],
    ["cl", "Scanners who claim", 10, 90, 5, 50, (v) => v + "%"],
    ["vi", "Claimers who visit", 5, 90, 5, 40, (v) => v + "%"],
    ["pp", "People per visit", 1, 5, 0.5, 2.5, (v) => v],
    [
      "co",
      "Cost per flyer, printed and delivered",
      0.5,
      10,
      0.5,
      2,
      (v) => "₹" + v,
    ],
  ];
  $("sl").innerHTML = F.map(
    ([i, t, a, b, s, v]) =>
      `<label><span>${t}<output id="o${i}"></output></span><input type="range" id="${i}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`,
  ).join("");
  const calc = () => {
    const v = {};
    F.forEach(([i, , , , , , f]) => {
      v[i] = +$(i).value;
      $("o" + i).textContent = f(v[i]);
    });
    const sc = (v.fl * v.sc) / 100,
      cl = (sc * v.cl) / 100,
      vi = (cl * v.vi) / 100,
      p = vi * v.pp,
      co = v.fl * v.co;
    $("ov").textContent = nf(p);
    $("ol").innerHTML = [
      ["QR scans", nf(sc)],
      ["Coupons claimed", nf(cl)],
      ["Coupons redeemed", nf(vi)],
      ["Flyer cost", "₹" + nf(co)],
      ["Flyer cost per visitor", p ? "₹" + nf(co / p) : "–"],
    ]
      .map(([a, b]) => `<li>${a}<b>${b}</b></li>`)
      .join("");
  };
  $("sl").addEventListener("input", calc);
  const boot = (d) => {
    if (d && d.S && d.S.v === 2 && C[d.S.c]) {
      S = d.S;
      for (const i in d.f || {}) if ($(i)) $(i).value = d.f[i];
    }
    draw();
    calc();
  };
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot)
    hot.snapshot(() => ({
      S,
      f: Object.fromEntries(F.map(([i]) => [i, $(i).value])),
    }));
  draw();
  calc();
  if (hot && hot.ready) hot.ready(boot);
  if (location.hash === "#demo") $("demo").scrollIntoView();
}

if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("reveal");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll("section .in").forEach((section) => observer.observe(section));
}
