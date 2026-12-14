{
    const TM = window.TM,
        Cases = window.Cases;
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const esc = (s) =>
        String(s).replace(
            /[&<>"']/g,
            (c) =>
                ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;",
                })[c],
        );
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Língua (lembrada entre visitas) ---------- */
    let saved = null;
    try {
        saved = localStorage.getItem("tm-lang");
    } catch {}
    let lang =
        saved === "pt" || saved === "en"
            ? saved
            : (navigator.language || "").toLowerCase().startsWith("pt")
              ? "pt"
              : "en";
    let L = TM[lang];
    const get = (path) =>
        path.split(".").reduce((o, k) => (o ? o[k] : undefined), L);

    /* ---------- Dados fixos dos projetos ---------- */
    const P = {
        alma: {
            hash: "alma",
            name: "ALMA",
            img: "assets/alma.jpg",
            w: "w-alma",
            tags: ["C++", "JUCE", "DSP", "UI/UX (Figma)"],
            macros: ["Clean", "Warm", "Modern", "Radio", "Emotional"],
            video: "nO_8UWvaoDM",
            // Efeitos de cada macro: [nome padrão, nome no modo ALMA]
            fx: [
                [
                    ["Compressor", "Consistency"],
                    ["Body Cut", "Mud Remover"],
                    ["Harmonic Exciter", "Brightness"],
                ],
                [
                    ["Tube Preamp", "Warmth"],
                    ["Tape Saturation", "Vintage Texture"],
                    ["Transformer", "Weight"],
                ],
                [
                    ["Sidechain", "Pumping Effect"],
                    ["Transient Shaper", "Snappy Punch"],
                    ["Stereo Widener", "Width"],
                ],
                [
                    ["Radio Bandpass", "Old Radio"],
                    ["Bit-Reducer", "Digital Lo-Fi"],
                    ["Vinyl Flutter", "Record Wobble"],
                ],
                [
                    ["LPFilter", "Muffle Sound"],
                    ["Reverb", "Large Room"],
                    ["Delay", "Echo"],
                ],
            ],
            // Presets de fábrica: valor de cada knob e efeitos ativos
            presets: [
                {
                    name: "Default",
                    knobs: [0, 0, 0, 0, 0],
                    on: [
                        [1, 0, 0],
                        [1, 0, 0],
                        [1, 0, 0],
                        [1, 0, 0],
                        [1, 0, 0],
                    ],
                },
                {
                    name: "Dreamy",
                    knobs: [0.75, 0, 0, 0, 0.5],
                    on: [
                        [0, 1, 1],
                        [0, 0, 0],
                        [0, 0, 0],
                        [0, 0, 0],
                        [1, 1, 0],
                    ],
                },
                {
                    name: "Aggressive",
                    knobs: [0.8, 1, 0, 0, 0],
                    on: [
                        [1, 0, 1],
                        [1, 1, 1],
                        [0, 0, 0],
                        [0, 0, 0],
                        [0, 0, 0],
                    ],
                },
                {
                    name: "Crunchy Radio",
                    knobs: [0, 0.5, 0, 0.6, 0],
                    on: [
                        [0, 0, 0],
                        [1, 0, 0],
                        [0, 0, 0],
                        [1, 1, 0],
                        [0, 0, 0],
                    ],
                },
            ],
        },
        tmverb: {
            hash: "tmverb",
            name: "TMVerb",
            img: "assets/tmverb.jpg",
            w: "w-verb",
            tags: ["C++", "JUCE", "DSP", "FDN Reverb", "Custom UI"],
        },
        sueca: {
            hash: "sueca",
            name: "Sueca",
            img: "assets/sueca-gameplay.jpg",
            menu: "assets/sueca-menu.jpg",
            icon: "assets/sueca-icon.png",
            w: "w-sueca",
            tags: ["Godot 4", "GDScript", "UI/UX"],
            download: "https://github.com/Jaymsss15/Sueca/releases/latest",
            repo: "https://github.com/Jaymsss15/Sueca",
        },
        fall: {
            hash: "fall-for-you",
            name: "Fall For You",
            cat: "music",
            video: "AyC844FDIXs",
            href: "https://www.youtube.com/@TiagoM_Music",
            tags: ["Ableton Live", "Vital", "Mixing & Mastering"],
        },
        ttt: {
            hash: "tic-tac-toe",
            cat: "software",
            img: "assets/tictactoe.jpg",
            href: "https://github.com/Jaymsss15/Ultimate-Tic-Tac-Toe",
            tags: [],
        },
        re: {
            hash: "real-estate",
            cat: "software",
            img: "assets/realestate.jpg",
            href: "https://github.com/Jaymsss15/Real-Estate-Website",
            tags: [],
        },
        ag: {
            hash: "animals-game",
            cat: "software",
            img: "assets/animals.jpg",
            href: "https://github.com/Jaymsss15/Animals-Game",
            tags: [],
        },
    };
    const order = Object.keys(P);
    const name = (k) => P[k].name || L.projects[k].name;
    const tagList = (a) =>
        a.length
            ? `<ul class="tags">${a.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`
            : "";

    /* ---------- Render da página ---------- */
    function render() {
        L = TM[lang];
        document.documentElement.lang = lang;
        $$("[data-t]").forEach((el) => {
            const v = get(el.dataset.t);
            if (typeof v !== "string") return;
            if (el.hasAttribute("data-html")) el.innerHTML = v;
            else el.textContent = v;
        });
        $("#lang").textContent = lang === "en" ? "PT" : "EN";
        $("#lang").setAttribute(
            "aria-label",
            lang === "en" ? "Mudar para português" : "Switch to English",
        );
        $("#facts").innerHTML = L.facts
            .map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`)
            .join("");

        $("#feature").innerHTML = ["alma", "tmverb", "sueca"]
            .map((k, i) => {
                const p = L.projects[k];
                return `<button class="proj reveal${i === 0 ? " wide" : ""}" style="--d:${i}" data-open="${k}">
      <span class="stage"><span class="shot ${P[k].w}"><img src="${P[k].img}" alt="" loading="lazy"></span></span>
      <span class="info"><span class="kind">${esc(p.kind)}</span><span class="h">${esc(name(k))}</span><span class="line">${esc(p.line)}</span>
      <span class="row"><span class="mstats">${p.stats
          .slice(0, 3)
          .map(
              ([n, l]) => `<span><b>${esc(n)}</b><span>${esc(l)}</span></span>`,
          )
          .join("")}</span>
      </span><span class="go">${esc(L.open)}</span></span></button>`;
            })
            .join("");

        const f = $("#seg").dataset.f || "all";
        $("#seg").innerHTML = ["all", "software", "music"]
            .map(
                (c) =>
                    `<button data-f="${c}" aria-pressed="${c === f}">${esc(L.filters[c])}</button>`,
            )
            .join("");
        $("#more").innerHTML = ["fall", "ttt", "re", "ag"]
            .map((k) => {
                const p = L.projects[k],
                    d = P[k];
                return `<li data-cat="${d.cat}" ${f !== "all" && f !== d.cat ? "hidden" : ""}><button data-open="${k}">
      <span class="th${d.video ? " music" : ""}">${d.img ? `<img src="${d.img}" alt="" loading="lazy">` : d.video ? `<img src="https://i.ytimg.com/vi/${d.video}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><i aria-hidden="true">▶</i>` : ""}</span>
      <span><span class="k">${esc(p.kind)}</span><span class="n">${esc(name(k))}</span></span>
      <span class="d">${esc(p.text)}</span><span class="a" aria-hidden="true">→</span></button></li>`;
            })
            .join("");

        $("#beyond").innerHTML = L.beyond
            .map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`)
            .join("");
        $("#journey").innerHTML = L.journey
            .map(
                (
                    j,
                    i,
                ) => `<li class="reveal${i === 0 ? " now" : ""}" style="--d:${i}"><span class="dotj"></span><div class="card">
    <span class="w">${esc(j.when)}</span><h4>${esc(j.title)}</h4>
    ${j.org ? `<p class="role">${esc(j.sub)} <a href="${esc(j.href)}">${esc(j.org)}</a></p>` : ""}${j.text ? `<p>${esc(j.text)}</p>` : ""}
    ${j.list ? `<ul>${j.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}${tagList(j.tags)}</div></li>`,
            )
            .join("");
        $("#socials").innerHTML = TM.links
            .map(
                (l) =>
                    `<li><a href="${esc(l.href)}"><span><b>${esc(l.k)}</b><span>${esc(l.v)}</span></span>↗</a></li>`,
            )
            .join("");
        kit.labels();
        word.restart();
        watchReveal();
        onScroll();
        if (cur) openSheet(cur, true);
    }

    /* ---------- Revelar ao aparecer ---------- */
    const revealIO = new IntersectionObserver(
        (es) =>
            es.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    revealIO.unobserve(e.target);
                }
            }),
        { threshold: 0.15 },
    );
    function watchReveal() {
        $$(".reveal:not(.in)").forEach((el) => revealIO.observe(el));
    }

    /* ---------- Palavra rotativa ---------- */
    const word = (() => {
        const el = $("#word");
        let i = 0,
            timer,
            t2;
        const swap = () => {
            el.classList.add("out");
            t2 = setTimeout(() => {
                el.textContent = L.words[i];
                el.classList.remove("out");
                el.classList.add("pre");
                void el.offsetWidth;
                el.classList.remove("pre");
            }, 450);
        };
        return {
            restart() {
                clearInterval(timer);
                clearTimeout(t2);
                i = 0;
                el.className = "rot-word";
                el.textContent = L.words[0];
                if (!reduce)
                    timer = setInterval(() => {
                        i = (i + 1) % L.words.length;
                        swap();
                    }, 2600);
            },
        };
    })();

    /* ---------- Ferramentas: caixa com física ---------- */
    const kit = (() => {
        const pit = $("#pit"),
            btns = $("#kitBtns"),
            list = $("#kitList");
        let balls = [],
            W = 0,
            H = 0,
            run = false,
            started = false,
            grab = null,
            last = 0,
            quiet = 0,
            active = -1;
        const make = () => {
            const tools = TM.en.toolkit;
            pit.innerHTML = "";
            balls = [];
            tools.forEach(([, items], c) =>
                items.forEach((label) => {
                    const d = Math.max(
                            84,
                            Math.min(150, 44 + label.length * 9),
                        ),
                        el = document.createElement("div");
                    el.className = "ball c" + c;
                    el.textContent = label;
                    el.style.width = el.style.height = d + "px";
                    pit.appendChild(el);
                    balls.push({
                        el,
                        c,
                        base: d,
                        r: d / 2,
                        x: 0,
                        y: 0,
                        vx: 0,
                        vy: 0,
                    });
                }),
            );
        };
        const place = (b) =>
            (b.el.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px)`);
        const spawn = () => {
            W = pit.clientWidth;
            H = pit.clientHeight;
            const k = Math.max(0.6, Math.min(1, W / 1000));
            balls.forEach((b) => {
                const d = Math.round(b.base * k);
                b.r = d / 2;
                b.el.style.width = b.el.style.height = d + "px";
                b.el.style.fontSize =
                    d > 110 ? "16px" : d < 70 ? "13px" : "14px";
            });
            balls.forEach((b, i) => {
                b.x = b.r + Math.random() * (W - 2 * b.r);
                b.y = -60 - i * 55;
                b.vx = (Math.random() - 0.5) * 120;
                b.vy = 0;
                place(b);
            });
        };
        function step(dt) {
            const g = 1500;
            balls.forEach((b) => {
                if (b === grab?.b) return;
                b.vy += g * dt;
                b.x += b.vx * dt;
                b.y += b.vy * dt;
                if (b.x < b.r) {
                    b.x = b.r;
                    b.vx *= -0.55;
                }
                if (b.x > W - b.r) {
                    b.x = W - b.r;
                    b.vx *= -0.55;
                }
                if (b.y > H - b.r) {
                    b.y = H - b.r;
                    b.vy *= -0.45;
                    b.vx *= 0.96;
                    if (Math.abs(b.vy) < 30) b.vy = 0;
                }
            });
            for (let it = 0; it < 4; it++)
                for (let i = 0; i < balls.length; i++)
                    for (let j = i + 1; j < balls.length; j++) {
                        const a = balls[i],
                            b = balls[j],
                            dx = b.x - a.x,
                            dy = b.y - a.y,
                            dist = Math.hypot(dx, dy) || 0.01,
                            min = a.r + b.r;
                        if (dist >= min) continue;
                        const nx = dx / dist,
                            ny = dy / dist,
                            push = (min - dist) / 2;
                        const fa = a === grab?.b ? 0 : b === grab?.b ? 2 : 1,
                            fb = 2 - fa;
                        a.x -= nx * push * fa;
                        a.y -= ny * push * fa;
                        b.x += nx * push * fb;
                        b.y += ny * push * fb;
                        const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                        if (rel < 0) {
                            const k = -rel * 0.7;
                            a.vx -= nx * k;
                            a.vy -= ny * k;
                            b.vx += nx * k;
                            b.vy += ny * k;
                        }
                    }
            balls.forEach((b) => {
                b.y = Math.min(b.y, H - b.r);
                b.x = Math.max(b.r, Math.min(W - b.r, b.x));
                place(b);
            });
        }
        function loop(now) {
            if (!run) return;
            const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
            last = now;
            step(dt / 2);
            step(dt / 2);
            const moving =
                grab ||
                balls.some(
                    (b) => Math.abs(b.vx) + Math.abs(b.vy) > 12 || b.y < 0,
                );
            quiet = moving ? 0 : quiet + dt;
            if (quiet > 1.5) {
                run = false;
                return;
            }
            requestAnimationFrame(loop);
        }
        const wake = () => {
            if (!run && !reduce) {
                run = true;
                last = 0;
                quiet = 0;
                requestAnimationFrame(loop);
            }
        };
        const kick = (c) => {
            active = c;
            balls.forEach((b) => {
                const hit = c === -1 || b.c === c;
                b.el.classList.toggle("dim", c !== -1 && !hit);
                b.el.classList.toggle("hi", c !== -1 && hit);
                if (hit) {
                    b.vy = -700 - Math.random() * 400;
                    b.vx = (Math.random() - 0.5) * 700;
                }
            });
            wake();
        };
        // Agarrar e atirar
        pit.addEventListener("pointerdown", (e) => {
            const el = e.target.closest(".ball");
            if (!el) return;
            const b = balls.find((x) => x.el === el),
                r = pit.getBoundingClientRect();
            grab = {
                b,
                ox: e.clientX - r.left - b.x,
                oy: e.clientY - r.top - b.y,
                px: e.clientX,
                py: e.clientY,
                t: performance.now(),
            };
            el.classList.add("grab");
            pit.setPointerCapture(e.pointerId);
            e.preventDefault();
            wake();
        });
        pit.addEventListener("pointermove", (e) => {
            if (!grab) return;
            const r = pit.getBoundingClientRect(),
                now = performance.now(),
                dt = Math.max(0.008, (now - grab.t) / 1000),
                b = grab.b;
            b.vx = (e.clientX - grab.px) / dt;
            b.vy = (e.clientY - grab.py) / dt;
            b.x = Math.max(
                b.r,
                Math.min(W - b.r, e.clientX - r.left - grab.ox),
            );
            b.y = Math.max(b.r, Math.min(H - b.r, e.clientY - r.top - grab.oy));
            grab.px = e.clientX;
            grab.py = e.clientY;
            grab.t = now;
            place(b);
        });
        const drop = () => {
            if (!grab) return;
            grab.b.el.classList.remove("grab");
            const b = grab.b;
            b.vx = Math.max(-2200, Math.min(2200, b.vx));
            b.vy = Math.max(-2200, Math.min(2200, b.vy));
            grab = null;
            wake();
        };
        pit.addEventListener("pointerup", drop);
        pit.addEventListener("pointercancel", drop);
        btns.addEventListener("click", (e) => {
            const b = e.target.closest("button");
            if (!b) return;
            const c = +b.dataset.c;
            kick(c === active ? -1 : c);
        });
        const kitRO = new ResizeObserver(() => {
            W = pit.clientWidth;
            H = pit.clientHeight;
            if (started) wake();
        });
        kitRO.observe(pit);
        const kitIO = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting && !started) {
                    started = true;
                    spawn();
                    if (reduce) {
                        balls.forEach((b, i) => {
                            b.x = 70 + (i % 6) * ((W - 140) / 5);
                            b.y = H - b.r - Math.floor(i / 6) * 120;
                            place(b);
                        });
                    } else wake();
                }
            },
            { threshold: 0.3 },
        );
        kitIO.observe(pit);
        make();
        return {
            labels() {
                btns.innerHTML =
                    L.toolkit
                        .map(
                            ([k], c) =>
                                `<button data-c="${c}"><i class="c${c}"></i>${esc(k)}</button>`,
                        )
                        .join("") +
                    `<button data-c="-1">${esc(L.kitAll)}</button>`;
                list.innerHTML = L.toolkit
                    .map(
                        ([k, v]) =>
                            `<div><dt>${esc(k)}</dt><dd>${v.map(esc).join(", ")}</dd></div>`,
                    )
                    .join("");
            },
        };
    })();

    /* ---------- Folha do projeto ---------- */
    const sheet = $("#sheet"),
        body = $("#sBody");
    let cur = null,
        lastFocus = null;
    function openSheet(k, keep) {
        const top = body.scrollTop;
        cur = k;
        $("#sTitle").textContent = name(k);
        $("#sPrev").setAttribute("aria-label", L.prev);
        $("#sNext").setAttribute("aria-label", L.next);
        $("#sClose").setAttribute("aria-label", L.close);
        const c = Cases[k]
            ? Cases[k](L, P, name(k))
            : Cases.simple(L, P, k, name(k));
        const nx = order[(order.indexOf(k) + 1) % order.length];
        body.innerHTML =
            c.html +
            `<button class="next" data-open="${nx}"><span><small>${esc(L.next)}</small><b>${esc(name(nx))}</b></span><span class="nx" aria-hidden="true">→</span></button></div>`;
        if (sheet.hidden) {
            lastFocus = lastFocus || document.activeElement;
            sheet.hidden = false;
            document.body.classList.add("locked");
        }
        c.bind(body);
        watchReveal();
        body.scrollTop = keep ? top : 0;
        if (!keep) body.focus({ preventScroll: true });
    }
    function closeSheet() {
        if (sheet.hidden) return;
        sheet.hidden = true;
        cur = null;
        body.innerHTML = "";
        document.body.classList.remove("locked");
        if (lastFocus && document.contains(lastFocus))
            lastFocus.focus({ preventScroll: true });
        lastFocus = null;
    }
    const fromHash = () => {
        const h = location.hash.slice(1),
            k = order.find((x) => P[x].hash === h);
        if (k) openSheet(k);
        else closeSheet();
    };
    const go = (k) => {
        location.hash = P[k].hash;
    };
    document.addEventListener("click", (e) => {
        const b = e.target.closest("[data-open]");
        if (b) {
            e.preventDefault();
            if (sheet.hidden) lastFocus = b;
            go(b.dataset.open);
        }
    });
    $("#sClose").addEventListener("click", () => {
        location.hash = "work";
    });
    $("#sPrev").addEventListener("click", () =>
        go(order[(order.indexOf(cur) - 1 + order.length) % order.length]),
    );
    $("#sNext").addEventListener("click", () =>
        go(order[(order.indexOf(cur) + 1) % order.length]),
    );
    addEventListener("hashchange", fromHash);
    addEventListener("keydown", (e) => {
        if (sheet.hidden) return;
        if (e.key === "Escape") location.hash = "work";
        const t = e.target;
        if (t.closest && (t.closest(".xy") || t.matches("input"))) return;
        if (e.key === "ArrowRight") $("#sNext").click();
        if (e.key === "ArrowLeft") $("#sPrev").click();
    });

    /* ---------- Filtro ---------- */
    $("#seg").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        $("#seg").dataset.f = b.dataset.f;
        $$("#seg button").forEach((x) =>
            x.setAttribute("aria-pressed", x === b),
        );
        $$("#more li").forEach(
            (li) =>
                (li.hidden = !(
                    b.dataset.f === "all" || li.dataset.cat === b.dataset.f
                )),
        );
    });

    /* ---------- Scroll: navegação, progresso e percurso ---------- */
    const navLinks = $$(".links a"),
        secs = navLinks.map((a) => $(a.getAttribute("href")));
    function onScroll() {
        const max = document.documentElement.scrollHeight - innerHeight;
        $("#prog").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
        let on = -1;
        secs.forEach((s, i) => {
            if (s.getBoundingClientRect().top < innerHeight * 0.45) on = i;
        });
        navLinks.forEach((a, i) => a.classList.toggle("on", i === on));
        // A linha do percurso enche à medida que se lê
        const wrap = $("#journeyWrap"),
            r = wrap.getBoundingClientRect();
        const fill = Math.max(
            0,
            Math.min(r.height, innerHeight * 0.62 - r.top),
        );
        $("#rail").style.height = fill + "px";
        $$("#journey > li").forEach((li) =>
            li.classList.toggle("lit", li.offsetTop + 30 <= fill),
        );
    }
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    /* ---------- Ondas calmas ---------- */
    {
        const cv = $("#waves"),
            cx = cv.getContext("2d");
        let W = 0,
            H = 0,
            dpr = 1,
            run = true,
            px = 0.7,
            tx = 0.7;
        const size = () => {
            dpr = Math.min(2, devicePixelRatio || 1);
            W = cv.clientWidth;
            H = cv.clientHeight;
            cv.width = W * dpr;
            cv.height = H * dpr;
            if (reduce) draw(0);
        };
        const wavesRO = new ResizeObserver(size);
        wavesRO.observe(cv);
        $(".hero").addEventListener("pointermove", (e) => {
            tx = e.clientX / innerWidth;
        });
        const wavesIO = new IntersectionObserver(([e]) => {
            run = e.isIntersecting;
            if (run && !reduce) requestAnimationFrame(draw);
        });
        wavesIO.observe(cv);
        const N = 16;
        // Notas musicais (mínima, semínima, colcheia, semicolcheia e colcheias ligadas) a flutuar devagar
        const head = (h, hollow) => {
            cx.beginPath();
            cx.ellipse(0, 0, 0.66 * h, 0.46 * h, -0.35, 0, Math.PI * 2);
            if (hollow) {
                cx.lineWidth = 0.2 * h;
                cx.stroke();
            } else cx.fill();
        };
        const stem = (h, x = 0) => {
            cx.fillRect(x + 0.5 * h, -3 * h, 0.13 * h, 2.9 * h);
        };
        const flag = (h, y) => {
            cx.beginPath();
            cx.moveTo(0.6 * h, y);
            cx.bezierCurveTo(
                1.5 * h,
                y + 0.8 * h,
                1.6 * h,
                y + 1.5 * h,
                1.1 * h,
                y + 2.2 * h,
            );
            cx.lineWidth = 0.16 * h;
            cx.stroke();
        };
        const glyph = [
            (h) => {
                head(h, true);
                stem(h);
            },
            (h) => {
                head(h);
                stem(h);
            },
            (h) => {
                head(h);
                stem(h);
                flag(h, -3 * h);
            },
            (h) => {
                head(h);
                stem(h);
                flag(h, -3 * h);
                flag(h, -2.3 * h);
            },
            (h) => {
                head(h);
                stem(h);
                cx.save();
                cx.translate(2 * h, -0.3 * h);
                head(h);
                stem(h);
                cx.restore();
                cx.beginPath();
                cx.moveTo(0.5 * h, -3 * h);
                cx.lineTo(2.63 * h, -3.3 * h);
                cx.lineTo(2.63 * h, -2.85 * h);
                cx.lineTo(0.5 * h, -2.55 * h);
                cx.closePath();
                cx.fill();
            },
        ];
        const rnd = (a, b) => a + Math.random() * (b - a);
        const spawn = (n, fresh) => {
            n.kind = Math.floor(Math.random() * glyph.length);
            n.h = rnd(5.5, 9);
            n.x = rnd(0.35, 1.02) * W;
            n.y = rnd(0.15, 0.92) * H;
            n.vx = rnd(-9, -4);
            n.vy = rnd(-4, 2);
            n.life = rnd(12, 22);
            n.age = fresh ? 0 : rnd(0, n.life);
            n.ph = rnd(0, 6.28);
            n.rot = rnd(-0.25, 0.25);
            return n;
        };
        let notes = [],
            lastT = 0;
        function drawNotes(t) {
            if (!notes.length && W)
                notes = Array.from({ length: W < 700 ? 7 : 14 }, () =>
                    spawn({}, false),
                );
            const dt = Math.min(0.05, lastT ? t - lastT : 0);
            lastT = t;
            cx.strokeStyle = cx.fillStyle = "rgb(244,244,246)";
            notes.forEach((n) => {
                n.age += dt;
                if (n.age > n.life) spawn(n, true);
                n.x += n.vx * dt;
                n.y += n.vy * dt;
                cx.save();
                cx.globalAlpha = 0.2 * Math.sin((Math.PI * n.age) / n.life);
                cx.translate(n.x, n.y + Math.sin(t * 0.6 + n.ph) * 6);
                cx.rotate(n.rot + Math.sin(t * 0.4 + n.ph) * 0.08);
                glyph[n.kind](n.h);
                cx.restore();
            });
        }
        function draw(ts) {
            const t = (ts || 0) / 1000;
            px += (tx - px) * 0.03;
            cx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cx.clearRect(0, 0, W, H);
            for (let l = 0; l < N; l++) {
                const y0 = H * (0.18 + (l / N) * 0.7),
                    k = l / N;
                cx.beginPath();
                for (let x = 0; x <= W; x += 8) {
                    const u = x / W,
                        bump = Math.exp(-((u - px) ** 2) / 0.05);
                    const y =
                        y0 +
                        Math.sin(u * 6 + t * 0.35 + l * 0.45) *
                            (6 + 14 * bump) *
                            Math.sin(u * 2.2 - t * 0.2 + k * 3);
                    x ? cx.lineTo(x, y) : cx.moveTo(x, y);
                }
                cx.strokeStyle =
                    l === 7
                        ? "rgba(255,255,255,.45)"
                        : `rgba(244,244,246,${0.07 + 0.08 * Math.sin(k * Math.PI)})`;
                cx.lineWidth = 1;
                cx.stroke();
            }
            drawNotes(t);
            if (run && !reduce) requestAnimationFrame(draw);
        }
        requestAnimationFrame(draw);
    }

    /* ---------- Copiar email ---------- */
    $("#copy").addEventListener("click", async (e) => {
        const b = e.currentTarget;
        try {
            await navigator.clipboard.writeText(TM.email);
            b.textContent = L.copied;
        } catch {
            b.textContent = L.copyFail;
        }
        setTimeout(() => (b.textContent = L.copy), 2000);
    });

    /* ---------- Mudar de língua ---------- */
    $("#lang").addEventListener("click", () => {
        lang = lang === "en" ? "pt" : "en";
        try {
            localStorage.setItem("tm-lang", lang);
        } catch {}
        render();
    });

    render();
    fromHash();
}
