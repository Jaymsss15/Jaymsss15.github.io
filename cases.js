/* Páginas dos projetos: ALMA, TMVerb, Sueca e projetos simples.
   Cada função recebe (L = textos da língua, P = dados fixos, h = ajudas)
   e devolve { html, bind(root) }. */
window.Cases = (() => {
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
    const $ = (s, r) => r.querySelector(s);
    const $$ = (s, r) => [...r.querySelectorAll(s)];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tagList = (a) =>
        a && a.length
            ? `<ul class="tags">${a.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`
            : "";
    const pills = (a) =>
        `<div class="pills">${a.map(([n, l]) => `<span class="pill"><b>${esc(n)}</b>${esc(l)}</span>`).join("")}</div>`;
    // Cabeçalho centrado: tipo, título, frase, números, tecnologias e ações, uns por baixo dos outros
    const top = (
        p,
        name,
        tags,
        extra = "",
    ) => `<header class="cs-top"><p class="kind">${esc(p.kind)}</p><h1>${esc(name)}</h1>
    ${p.line ? `<p class="line">${esc(p.line)}</p>` : ""}${p.stats ? pills(p.stats) : ""}${tagList(tags)}${extra}</header>`;
    const lite = (
        L,
        id,
        title,
    ) => `<div class="lite" data-yt="${esc(id)}"><img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" onerror="this.remove()">
    <button class="play" aria-label="${esc(L.play + ": " + title)}"></button><a class="yl" href="https://www.youtube.com/watch?v=${esc(id)}">${esc(L.watch)} ↗</a></div>`;
    const bindLite = (root) =>
        $$(".lite", root).forEach((el) =>
            $(".play", el).addEventListener("click", () =>
                el.insertAdjacentHTML(
                    "beforeend",
                    `<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`,
                ),
            ),
        );

    /* ---------------- ALMA ---------------- */
    function alma(L, P, name) {
        const p = L.projects.alma,
            d = P.alma;
        const kx = [106, 259, 412, 565, 718],
            ky = 211;
        // Cores de cada macro, iguais às do plugin
        const col = ["#01ede3", "#f19902", "#08ef45", "#ee0350", "#9603ee"];
        // Arco de 270° à volta de cada knob (como o valor de um knob real)
        const arc = (x) => {
            const r = 66,
                a0 = (135 * Math.PI) / 180,
                a1 = (405 * Math.PI) / 180;
            return `M${(x + r * Math.cos(a0)).toFixed(1)} ${(ky + r * Math.sin(a0)).toFixed(1)} A ${r} ${r} 0 1 1 ${(x + r * Math.cos(a1)).toFixed(1)} ${(ky + r * Math.sin(a1)).toFixed(1)}`;
        };
        let svg = `<rect class="dimmer" x="0" y="0" width="824" height="416" rx="14"/>
      <rect class="hl" x="328" y="16" width="186" height="36" rx="8"/>
      <g class="pname"><rect x="338" y="22" width="146" height="24" rx="3"/><text x="406" y="38.5" text-anchor="middle"></text></g>`;
        kx.forEach((x, m) => {
            svg += `<circle class="ring" data-m="${m}" style="--i:${m};--c:${col[m]}" cx="${x}" cy="${ky}" r="61"/>
        <path class="ktrack" d="${arc(x)}" pathLength="100"/><path class="kval" data-m="${m}" style="--c:${col[m]}" d="${arc(x)}" pathLength="100"/>`;
            [-46, 0, 46].forEach((dx, e) => {
                const nx = x + dx,
                    i = m * 3 + e;
                svg += `<path class="br" data-m="${m}" data-e="${e}" style="--i:${i};--c:${col[m]}" d="M${x} 312 C ${x} 420, ${nx} 440, ${nx} 548"/>
          <circle class="node on" data-m="${m}" data-e="${e}" style="--i:${i};--c:${col[m]}" cx="${nx}" cy="562" r="13"/>`;
            });
            svg += `<text class="nlabel" data-m="${m}" x="${x}" y="612" text-anchor="middle">${esc(d.macros[m])}</text>`;
        });
        const spots =
            kx
                .map(
                    (x, m) =>
                        `<button class="spot" data-tip="${esc(d.macros[m] + " · " + d.fx[m].map((f) => f[0]).join(" · "))}" style="left:${(x - 64) / 8.24}%;top:${((ky - 64) / 636) * 100}%;width:${128 / 8.24}%;aspect-ratio:1"></button>`,
                )
                .join("") +
            `<button class="spot" data-tip="${esc(p.spots.presets)}" style="border-radius:8px;left:${330 / 8.24}%;top:${(18 / 636) * 100}%;width:${182 / 8.24}%;height:${(32 / 636) * 100}%"></button>` +
            `<button class="spot" data-tip="${esc(p.spots.io)}" style="border-radius:12px;left:${628 / 8.24}%;top:${(6 / 636) * 100}%;width:${120 / 8.24}%;height:${(64 / 636) * 100}%"></button>`;
        const nums = ["5", "15", "", "", ""];
        // Nome com as duas versões empilhadas: a troca entre padrão e modo ALMA anima-se por CSS
        const dual = (m, e) =>
            `<span class="dual"><span class="std">${esc(d.fx[m][e][0])}</span><span class="alm">${esc(d.fx[m][e][1])}</span></span>`;
        const modeSw = `<div class="seg-mode" role="group"><button data-mode="std" aria-pressed="true">${esc(p.modeStd)}</button><button data-mode="alma" aria-pressed="false">${esc(p.modeAlma)}</button></div>`;
        const chain = `<div class="chain"><div class="chain-tabs">${d.macros.map((m, i) => `<button data-mac="${i}" aria-pressed="${i === 0}">${esc(m)}</button>`).join("")}</div>
      ${[0, 1, 2]
          .map(
              (e) => `<div class="fx"><span class="fxn"></span>
        <input type="range" min="0" max="100" value="60" data-e="${e}" aria-label="${esc(p.amount)}">
        <button class="sw" role="switch" aria-checked="true" data-e="${e}" aria-label="${esc(p.on)}"></button></div>`,
          )
          .join("")}</div>`;
        const fmap = `${modeSw}<div class="fmap">${d.macros.map((m, mi) => `<div class="frow"><b>${esc(m)}</b>${[0, 1, 2].map((e) => `<span class="chip" style="--i:${mi * 3 + e}">${dual(mi, e)}</span>`).join("")}</div>`).join("")}</div>`;
        const presets = `<div class="pre"><div class="pre-tabs">${d.presets.map((x, i) => `<button data-p="${i}" aria-pressed="${i === 1}">${esc(x.name)}</button>`).join("")}</div>
      <ul class="meters">${d.macros.map((m, mi) => `<li data-m="${mi}" style="--c:${col[mi]}"><b>${esc(m)}</b><span class="bar"><i></i></span><output>0%</output><span class="act"></span></li>`).join("")}</ul></div>`;
        const extra = { 2: chain, 3: fmap, 4: presets };
        const html = `<div class="cs">${top(p, name, d.tags)}
      <section class="block story">
        <div class="story-fig"><div class="plug" data-ch="0">
          <div class="shot"><img src="${d.img}" alt="ALMA plugin interface"></div><span class="room"></span>
          <svg viewBox="0 0 824 636" aria-hidden="true">${svg}</svg>${spots}
          <span class="tip"></span>
        </div></div>
        <div>${p.chapters.map(([t, x], i) => `<div class="chap${i === 0 ? " on" : ""}" data-i="${i}">${nums[i] ? `<div class="num">${nums[i]}</div>` : ""}<h3>${esc(t)}</h3><p>${esc(x)}</p>${extra[i] || ""}</div>`).join("")}</div>
      </section>
      <section class="block video">${lite(L, d.video, p.videoTitle)}<div><h3 style="font:700 22px var(--disp);margin-bottom:10px">${esc(p.videoTitle)}</h3><p>${esc(p.videoText)}</p></div></section>`;
        function bind(root) {
            const plug = $(".plug", root),
                tip = $(".tip", root);
            bindLite(root);
            // Capítulos controlam a figura
            const chaps = $$(".chap", root);
            const scroller = root.closest(".sheet-in") || null;
            const chapIO = new IntersectionObserver(
                (es) =>
                    es.forEach((e) => {
                        if (!e.isIntersecting) return;
                        chaps.forEach((c) =>
                            c.classList.toggle("on", c === e.target),
                        );
                        plug.dataset.ch = e.target.dataset.i;
                    }),
                { root: scroller, rootMargin: "-40% 0px -45% 0px" },
            );
            chaps.forEach((c) => chapIO.observe(c));
            // Dicas ao passar nos controlos
            $$(".spot", plug).forEach((s) => {
                const show = () => {
                    tip.textContent = s.dataset.tip;
                    tip.style.left = s.offsetLeft + s.offsetWidth / 2 + "px";
                    tip.style.top = s.offsetTop + "px";
                    tip.classList.add("on");
                };
                const hide = () => tip.classList.remove("on");
                s.setAttribute("aria-label", s.dataset.tip);
                s.addEventListener("pointerenter", show);
                s.addEventListener("focus", show);
                s.addEventListener("pointerleave", hide);
                s.addEventListener("blur", hide);
            });
            // Estado: efeitos ligados, quantidade de cada efeito, valor de cada knob, modo de nomes
            const st = d.macros.map(() =>
                [0, 1, 2].map(() => ({ on: true, a: 0.6 })),
            );
            let kv = [0, 0, 0, 0, 0],
                mac = 0,
                alma = false;
            const nm = (m, e) => d.fx[m][e][alma ? 1 : 0];
            const draw = () => {
                $$(".ring,.br,.node,.nlabel", plug).forEach((el) =>
                    el.classList.toggle("sel", +el.dataset.m === mac),
                );
                $$(".node", plug).forEach((n) => {
                    const s = st[n.dataset.m][n.dataset.e];
                    n.classList.toggle("on", s.on);
                    n.setAttribute("r", 7 + 12 * s.a);
                });
                $$(".br", plug).forEach((b) =>
                    b.classList.toggle("act", st[b.dataset.m][b.dataset.e].on),
                );
                $$(".kval", plug).forEach((k) => {
                    k.style.strokeDashoffset = 100 - kv[k.dataset.m] * 100;
                    k.classList.toggle("zero", !kv[k.dataset.m]);
                });
                $$(".fx", root).forEach((row, e) => {
                    const s = st[mac][e];
                    $(".fxn", row).textContent = nm(mac, e);
                    $("input", row).value = Math.round(s.a * 100);
                    $(".sw", row).setAttribute("aria-checked", s.on);
                    $("input", row).disabled = !s.on;
                });
                $$(".meters li", root).forEach((li, m) => {
                    $("i", li).style.width = kv[m] * 100 + "%";
                    $("output", li).textContent = Math.round(kv[m] * 100) + "%";
                    const on = [0, 1, 2]
                        .filter((e) => st[m][e].on)
                        .map((e) => nm(m, e));
                    $(".act", li).textContent = on.length
                        ? on.join(" · ")
                        : "–";
                    li.classList.toggle("off", !on.length && !kv[m]);
                });
                root.classList.toggle("alma-mode", alma);
            };
            $$(".chain-tabs button", root).forEach((b) =>
                b.addEventListener("click", () => {
                    mac = +b.dataset.mac;
                    $$(".chain-tabs button", root).forEach((x) =>
                        x.setAttribute("aria-pressed", x === b),
                    );
                    draw();
                }),
            );
            $$(".fx input", root).forEach((i) =>
                i.addEventListener("input", () => {
                    st[mac][i.dataset.e].a = i.value / 100;
                    draw();
                }),
            );
            $$(".fx .sw", root).forEach((b) =>
                b.addEventListener("click", () => {
                    const s = st[mac][b.dataset.e];
                    s.on = !s.on;
                    draw();
                }),
            );
            $$(".seg-mode button", root).forEach((b) =>
                b.addEventListener("click", () => {
                    alma = b.dataset.mode === "alma";
                    $$(".seg-mode button", root).forEach((x) =>
                        x.setAttribute("aria-pressed", x === b),
                    );
                    draw();
                }),
            );
            const preset = (i) => {
                const x = d.presets[i];
                kv = x.knobs.slice();
                x.on.forEach((row, m) =>
                    row.forEach((v, e) => (st[m][e].on = !!v)),
                );
                $(".pname text", plug).textContent = x.name;
                $$(".pre-tabs button", root).forEach((b) =>
                    b.setAttribute("aria-pressed", +b.dataset.p === i),
                );
                draw();
            };
            $$(".pre-tabs button", root).forEach((b) =>
                b.addEventListener("click", () => preset(+b.dataset.p)),
            );
            draw();
            // Os presets só se aplicam quando se chega ao capítulo, para não mexer na cadeia antes disso
            let applied = false;
            new IntersectionObserver(
                (es) => {
                    if (!applied && es[0].isIntersecting) {
                        applied = true;
                        preset(1);
                    }
                },
                { root: scroller, rootMargin: "-40% 0px -45% 0px" },
            ).observe(chaps[4]);
        }
        return { html, bind };
    }

    /* ---------------- TMVerb ---------------- */
    function tmverb(L, P, name) {
        const p = L.projects.tmverb,
            d = P.tmverb;
        // Posições medidas na imagem (596 × 797), em %
        const spots = {
            presets: [50, 16.3, 41, 4.5, 1],
            predelay: [18.1, 40.2, 19],
            decay: [50, 31.4, 19],
            tone: [81.7, 40.2, 19],
            mix: [50, 54, 31],
            xy: [50, 85.3, 58, 18.5, 1],
        };
        const keys = ["predelay", "decay", "tone", "mix", "presets", "xy"];
        const spotHtml = keys
            .map((k) => {
                const [x, y, w, h, rect] = spots[k];
                return `<button class="spot" data-k="${k}" aria-label="${esc(p.spots[k][0])}" style="left:${x}%;top:${y}%;width:${w}%;${rect ? `height:${h}%;border-radius:12px` : "aspect-ratio:1"}"></button>`;
            })
            .join("");
        const html = `<div class="cs">${top(p, name, d.tags)}
      <section class="block explore">
        <div class="verb"><div class="shot"><img src="${d.img}" alt="TMVerb plugin interface"></div>${spotHtml}</div>
        <div><h2 style="font:700 clamp(24px,2.6vw,34px)/1.1 var(--disp)">${esc(p.spotsHint)}</h2>
          <ul class="ctl-list">${keys.map((k, i) => `<li><button data-k="${k}" aria-pressed="${i === 0}"><b>${esc(p.spots[k][0])}</b><span>${esc(p.spots[k][1])}</span></button></li>`).join("")}</ul></div>
      </section>
      <section class="block"><h2>${esc(p.fdnTitle)}</h2><p>${esc(p.fdnText)}</p>
        <div class="fdn"><canvas id="fdnCv" aria-label="${esc(p.fdnTitle)}" role="img"></canvas>
          <div class="fdn-ctl">
            <button class="btn hot" id="imp">${esc(p.impulse)}</button>
            <div><label for="fdnDecay">${esc(p.decayL)} <output id="oDecay"></output></label><input id="fdnDecay" type="range" min="0" max="100" value="45"></div>
            <div><label for="fdnDamp">${esc(p.dampL)} <output id="oDamp"></output></label><input id="fdnDamp" type="range" min="0" max="100" value="40"></div>
            <p class="note" style="margin:0">${esc(p.density)} · ${esc(p.energy)}</p>
          </div></div></section>
      <section class="block"><h2>${esc(p.flowTitle)}</h2><p>${esc(p.controlled)}…</p>
        <ol class="flow">${p.flow.map((s, i) => `<li class="${s.startsWith("FDN") ? "core" : ""}"><div class="bx">${esc(s)}</div><div class="ctl">${esc(p.flowCtl[i] || "")}</div></li>`).join("")}</ol></section>
      <section class="block"><h2>${esc(p.xyTitle)}</h2>
        <div class="xy-box"><div class="xy-tabs" role="tablist">${p.modes.map(([m], i) => `<button role="tab" data-m="${i}" aria-selected="${i === 0}">${esc(m.toUpperCase())}</button>`).join("")}</div>
        <div class="xy" tabindex="0" role="slider" aria-label="${esc(p.xyTitle)}"><div class="grid"></div><div class="dot"></div><span class="rx"></span><span class="ry"></span></div>
        <ul class="modes">${p.modes.map(([m, t], i) => `<li><button data-m="${i}" aria-pressed="${i === 0}"><b>${esc(m.toUpperCase())}</b><span>${esc(t)}</span></button></li>`).join("")}</ul></div>
        <p class="note">${esc(p.xyHint)}</p></section>
`;

        function bind(root) {
            // Explorador de controlos
            const sel = (k) => {
                $$(".verb .spot", root).forEach((s) =>
                    s.classList.toggle("on", s.dataset.k === k),
                );
                $$(".ctl-list button", root).forEach((b) =>
                    b.setAttribute("aria-pressed", b.dataset.k === k),
                );
            };
            $$("[data-k]", root).forEach((b) =>
                b.addEventListener("click", () => sel(b.dataset.k)),
            );
            $$(".verb .spot", root).forEach((b) =>
                b.addEventListener("pointerenter", () => sel(b.dataset.k)),
            );
            sel("predelay");
            fdn(root);
            xy(root);
        }
        return { html, bind };
    }

    /* Simulação real de uma FDN de 8 linhas a 1 kHz, para desenhar */
    function fdn(root) {
        const cv = $("#fdnCv", root),
            cx = cv.getContext("2d");
        const dl = [29, 37, 41, 43, 53, 59, 67, 73],
            N = 1600,
            PRE = 20;
        const H = (i, j) => {
            let b = i & j,
                c = 0;
            while (b) {
                c += b & 1;
                b >>= 1;
            }
            return c % 2 ? -1 : 1;
        };
        const dIn = $("#fdnDecay", root),
            mIn = $("#fdnDamp", root),
            oD = $("#oDecay", root),
            oM = $("#oDamp", root);
        let out,
            lines,
            play = N,
            t0 = 0,
            W = 0,
            Hh = 0,
            dpr = 1;
        const rt = () => 0.3 * (20 / 0.3) ** (dIn.value / 100);
        function sim() {
            const RT = rt(),
                damp = (mIn.value / 100) * 0.85;
            oD.textContent = RT.toFixed(1) + " s";
            oM.textContent = mIn.value + " %";
            const buf = dl.map((n) => new Float32Array(n)),
                ptr = dl.map(() => 0),
                lp = new Float32Array(8),
                y = new Float32Array(8);
            const g = dl.map((n) => 10 ** ((-3 * n) / (RT * 1000)));
            out = new Float32Array(N);
            lines = new Float32Array(N * 8);
            for (let t = 0; t < N; t++) {
                const x = t === PRE ? 1 : 0;
                for (let i = 0; i < 8; i++) {
                    const v = buf[i][ptr[i]];
                    lp[i] = (1 - damp) * v + damp * lp[i];
                    y[i] = lp[i] * g[i];
                    lines[t * 8 + i] = Math.abs(y[i]);
                }
                let o = 0;
                for (let i = 0; i < 8; i++) {
                    let f = 0;
                    for (let j = 0; j < 8; j++) f += H(i, j) * y[j];
                    buf[i][ptr[i]] = x + f / Math.sqrt(8);
                    ptr[i] = (ptr[i] + 1) % dl[i];
                    o += (i % 2 ? -1 : 1) * y[i];
                }
                out[t] = o / Math.sqrt(8);
            }
        }
        const size = () => {
            dpr = Math.min(2, devicePixelRatio || 1);
            W = cv.clientWidth;
            Hh = cv.clientHeight;
            cv.width = W * dpr;
            cv.height = Hh * dpr;
            draw();
        };
        function draw() {
            if (!out) return;
            cx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cx.clearRect(0, 0, W, Hh);
            const wide = W > 620,
                nw = wide ? W * 0.38 : W,
                nh = wide ? Hh : Hh * 0.5;
            const pcx = nw / 2,
                pcy = nh / 2,
                R = Math.min(nw, nh) * 0.33;
            const at = Math.min(N - 1, Math.floor(play));
            const pts = dl.map((_, i) => [
                pcx + R * Math.cos((i / 8) * Math.PI * 2 - Math.PI / 2),
                pcy + R * Math.sin((i / 8) * Math.PI * 2 - Math.PI / 2),
            ]);
            let glow = 0;
            for (let k = Math.max(0, at - 15); k <= at; k++)
                for (let i = 0; i < 8; i++)
                    glow = Math.max(glow, lines[k * 8 + i]);
            for (let i = 0; i < 8; i++)
                for (let j = i + 1; j < 8; j++) {
                    cx.strokeStyle = `rgba(255,255,255,${0.06 + Math.min(0.5, glow * 1.6)})`;
                    cx.lineWidth = 1;
                    cx.beginPath();
                    cx.moveTo(...pts[i]);
                    cx.lineTo(...pts[j]);
                    cx.stroke();
                }
            pts.forEach(([x, y], i) => {
                let v = 0;
                for (let k = Math.max(0, at - 10); k <= at; k++)
                    v = Math.max(v, lines[k * 8 + i]);
                const a = Math.min(1, v * 3);
                cx.beginPath();
                cx.arc(x, y, 14 + 10 * a, 0, Math.PI * 2);
                cx.fillStyle = `rgba(255,255,255,${0.12 + 0.5 * a})`;
                cx.fill();
                cx.beginPath();
                cx.arc(x, y, 12, 0, Math.PI * 2);
                cx.fillStyle = a > 0.15 ? "#e2e4e9" : "#191c23";
                cx.fill();
                cx.strokeStyle = "#ffffff";
                cx.lineWidth = 2;
                cx.stroke();
                cx.fillStyle = a > 0.15 ? "#111318" : "#9ea4b0";
                cx.font = "500 11px JetBrains Mono, monospace";
                cx.textAlign = "center";
                cx.textBaseline = "middle";
                cx.fillText(dl[i], x, y);
            });
            cx.fillStyle = "#9ea4b0";
            cx.font = "500 12px JetBrains Mono, monospace";
            cx.textAlign = "center";
            cx.textBaseline = "alphabetic";
            cx.fillText("FDN ×8 · Hadamard", pcx, nh - 14);
            // Resposta
            const px = wide ? nw + 10 : 16,
                py = wide ? 30 : nh + 10,
                pw = wide ? W - nw - 30 : W - 32,
                ph = wide ? Hh - 70 : Hh - nh - 50;
            const base = py + ph;
            cx.strokeStyle = "#2d313c";
            cx.beginPath();
            cx.moveTo(px, base);
            cx.lineTo(px + pw, base);
            cx.stroke();
            const shown = Math.floor((at / N) * pw);
            let peak = 0;
            for (let t = 0; t < N; t++) peak = Math.max(peak, Math.abs(out[t]));
            for (let c = 0; c < shown; c++) {
                const a = Math.floor((c / pw) * N),
                    b = Math.floor(((c + 1) / pw) * N);
                let m = 0;
                for (let t = a; t < b; t++) m = Math.max(m, Math.abs(out[t]));
                const hgt = Math.sqrt(m / (peak || 1)) * ph;
                cx.fillStyle = "#ffffff";
                cx.fillRect(px + c, base - hgt, 1, hgt);
            }
            // Envolvente de energia
            cx.strokeStyle = "#f4f4f6";
            cx.lineWidth = 1.5;
            cx.beginPath();
            let e = 0;
            for (let c = 0; c < shown; c++) {
                const a = Math.floor((c / pw) * N),
                    b = Math.max(a + 1, Math.floor(((c + 1) / pw) * N));
                let s = 0;
                for (let t = a; t < b; t++) s += out[t] * out[t];
                e = e * 0.85 + 0.15 * Math.sqrt(s / (b - a));
                const yv = base - Math.sqrt(e / (peak || 1)) * ph * 1.4;
                c
                    ? cx.lineTo(px + c, Math.max(py, yv))
                    : cx.moveTo(px + c, Math.max(py, yv));
            }
            cx.stroke();
            cx.fillStyle = "#9ea4b0";
            cx.textAlign = "left";
            cx.fillText("0 s", px, base + 18);
            cx.textAlign = "right";
            cx.fillText("1.6 s", px + pw, base + 18);
            if (play < N) {
                cx.fillStyle = "#e2e4e9";
                cx.fillRect(px + shown, py, 1.5, ph);
            }
        }
        function run() {
            play = 0;
            t0 = performance.now();
            const step = (now) => {
                play = reduce ? N : ((now - t0) / 3200) * N;
                draw();
                if (play < N) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        }
        sim();
        const fdnRO = new ResizeObserver(size);
        fdnRO.observe(cv);
        $("#imp", root).addEventListener("click", () => {
            sim();
            run();
        });
        [dIn, mIn].forEach((i) =>
            i.addEventListener("input", () => {
                sim();
                play = N;
                draw();
            }),
        );
        let once = false;
        const fdnIO = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting && !once) {
                    once = true;
                    run();
                }
            },
            { root: root.closest(".sheet-in"), threshold: 0.5 },
        );
        fdnIO.observe(cv);
    }

    function xy(root) {
        const pad = $(".xy", root);
        if (!pad) return;
        const fmt = [
            (x, y) => [
                "SIZE " + (0.3 + 1.2 * x).toFixed(2) + "x",
                "WIDTH " + Math.round(200 * y) + " %",
            ],
            (x, y) => [
                "LOW CUT " + Math.round(20 * 40 ** x) + " Hz",
                "DAMPING " + Math.round(100 * y) + " %",
            ],
            (x, y) => [
                "DUCKING " + (-24 * x).toFixed(1) + " dB",
                "GATE " +
                    (y > 0.005 ? Math.round(-80 + 60 * y) + " dB" : "Off"),
            ],
        ];
        const st = [
            [0.5, 0.5],
            [0.2, 0.4],
            [0, 0],
        ];
        let m = 0,
            held = false;
        const dot = $(".dot", pad),
            rx = $(".rx", pad),
            ry = $(".ry", pad);
        const draw = () => {
            const [x, y] = st[m],
                [a, b] = fmt[m](x, y);
            dot.style.left = x * 100 + "%";
            dot.style.top = (1 - y) * 100 + "%";
            rx.textContent = a;
            ry.textContent = b;
            pad.setAttribute("aria-valuetext", a + ", " + b);
        };
        const set = (x, y) => {
            st[m] = [Math.max(0, Math.min(1, x)), Math.max(0, Math.min(1, y))];
            draw();
        };
        const fromE = (e) => {
            const r = pad.getBoundingClientRect();
            set(
                (e.clientX - r.left) / r.width,
                1 - (e.clientY - r.top) / r.height,
            );
        };
        pad.addEventListener("pointerdown", (e) => {
            held = true;
            pad.setPointerCapture(e.pointerId);
            fromE(e);
        });
        pad.addEventListener("pointermove", (e) => held && fromE(e));
        pad.addEventListener("pointerup", () => (held = false));
        pad.addEventListener("keydown", (e) => {
            const d = {
                ArrowLeft: [-0.05, 0],
                ArrowRight: [0.05, 0],
                ArrowUp: [0, 0.05],
                ArrowDown: [0, -0.05],
            }[e.key];
            if (d) {
                e.preventDefault();
                set(st[m][0] + d[0], st[m][1] + d[1]);
            }
        });
        $$(".xy-tabs button, .modes button", root).forEach((b) =>
            b.addEventListener("click", () => {
                m = +b.dataset.m;
                $$(".xy-tabs button", root).forEach((t) =>
                    t.setAttribute("aria-selected", +t.dataset.m === m),
                );
                $$(".modes button", root).forEach((t) =>
                    t.setAttribute("aria-pressed", +t.dataset.m === m),
                );
                draw();
            }),
        );
        draw();
    }

    /* ---------------- Sueca ---------------- */
    function sueca(L, P, name) {
        const p = L.projects.sueca,
            d = P.sueca;
        const acts = `<div class="acts"><a class="btn hot" href="${d.download}">${esc(p.download)}</a><a class="btn" href="${d.repo}">${esc(p.github)} ↗</a></div><p class="note">${esc(p.note)}</p>`;
        const html = `<div class="cs">${top(p, name, d.tags, acts)}
      <figure class="hero-shot reveal"><img src="${d.img}" alt="Sueca gameplay"></figure>
      <section class="block"><h2 class="c">${esc(p.stepsTitle)}</h2>
        <ol class="hand">${p.steps.map((s, i) => `<li class="reveal" style="--d:${i}"><b>${String(i + 1).padStart(2, "0")}</b><h3>${esc(s)}</h3><p>${esc(p.stepText[i])}</p></li>`).join("")}</ol></section>
      <section class="block feat"><figure class="reveal"><img src="${d.menu}" alt="Sueca menu" loading="lazy"></figure>
        <div><h2>${esc(p.featTitle)}</h2><ul class="flist">${p.features.map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join("")}</ul></div></section>
      <section class="block dl"><img src="${d.icon}" alt=""><h3>${esc(name)}</h3>${acts}</section>`;
        return { html, bind() {} };
    }

    /* ---------------- Projetos simples ---------------- */
    function simple(L, P, k, name) {
        const p = L.projects[k],
            d = P[k];
        const media = d.video
            ? lite(L, d.video, name)
            : `<div class="shot"><img src="${d.img}" alt="${esc(name)}"></div>`;
        const html = `<div class="cs">${top({ kind: p.kind, line: p.text }, name, d.tags, `<div class="acts"><a class="btn hot" href="${esc(d.href)}">${esc(p.cta)} ↗</a></div>`)}
      <section class="simple${d.video ? " wide" : ""}">${media}</section>`;
        return { html, bind: bindLite };
    }

    return { alma, tmverb, sueca, simple };
})();
