(() => {
  const D = window.PORTFOLIO;
  const UI = window.UI_TEXT;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------- Idioma ---------- */
  const LANGS = ["es", "en"];
  const store = {
    get: () => { try { return localStorage.getItem("lang"); } catch { return null; } },
    set: (v) => { try { localStorage.setItem("lang", v); } catch {} },
  };
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = [fromUrl, store.get(), (navigator.language || "es").slice(0, 2)].find((l) => LANGS.includes(l)) || "es";

  // t() devuelve el texto en el idioma actual: acepta "texto" o { es, en }
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.es : v);
  const ui = (key) => UI[lang][key] ?? UI.es[key] ?? key;

  /* ---------- Reveal al hacer scroll ---------- */
  const countUp = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix, t0 = performance.now(), dur = 1600;
    if (reduced) return (el.textContent = target + suffix);
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-visible");
      const n = $("[data-count]", e.target);
      if (n) countUp(n);
      io.unobserve(e.target);
    }),
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  const observeReveals = () => $$(".reveal:not(.is-visible)").forEach((el) => io.observe(el));

  /* ---------- Pintar todo el contenido ---------- */
  const chips = (list) => (list.length ? `<div class="chips">${list.map((x) => `<span class="chip">${esc(t(x))}</span>`).join("")}</div>` : "");
  let activeCat = null; // filtro de proyectos activo (se guarda la clave en español)

  const render = (animateName) => {
    document.documentElement.lang = lang;
    document.title = `${D.name} · ${t(D.roles)[0]}`;

    $$("[data-i18n]").forEach((el) => (el.textContent = ui(el.dataset.i18n)));
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = ui(el.dataset.i18nHtml)));
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", ui(el.dataset.i18nAria)));
    // Nombre del menú: usa "navName" de data.js si existe; si no, el primer nombre de "name"
    const navName = $("[data-navname]");
    if (navName) navName.firstChild.textContent = D.navName || D.name.split(" ")[0];
    $$("[data-field]").forEach((el) => { const v = t(D[el.dataset.field]); if (v) el.textContent = v; });
    $("[data-year]").textContent = new Date().getFullYear();
    const status = $("[data-available]");
    if (status && !D.available) status.remove();

    const linkMap = { github: D.links.github, linkedin: D.links.linkedin, cv: t(D.links.cv), email: `mailto:${D.email}` };
    $$("[data-link]").forEach((a) => {
      const href = linkMap[a.dataset.link];
      href ? (a.href = href) : (a.hidden = true);
    });

    // Nombre letra a letra
    const nameEl = $(".hero__name");
    nameEl.setAttribute("aria-label", D.name);
    nameEl.classList.add("is-split");
    nameEl.innerHTML = [...D.name]
      .map((c, i) => (c === " " ? " " : `<span class="char ${animateName ? "" : "no-anim"}" aria-hidden="true" style="animation-delay:${0.3 + i * 0.04}s">${esc(c)}</span>`))
      .join("");

    $("[data-about]").innerHTML = t(D.about).map((p) => `<p>${esc(p)}</p>`).join("");
    $("[data-stats]").innerHTML = D.stats
      .map((s, i) => `<div class="stat reveal" style="--d:${i * 0.1}s"><div class="stat__value" data-count="${s.value}" data-suffix="${esc(s.suffix)}">${s.value}${esc(s.suffix)}</div><div class="stat__label">${esc(t(s.label))}</div></div>`)
      .join("");

    const allTech = D.stack.flatMap((g) => g.items);
    $("[data-marquee]").innerHTML = [...allTech, ...allTech].map((x) => `<span>${esc(x)}</span>`).join("");
    $("[data-stack]").innerHTML = D.stack
      .map((g, i) => `<div class="stack__group reveal" style="--d:${i * 0.08}s"><h3>${esc(t(g.group))}</h3>${chips(g.items)}</div>`)
      .join("");

    $("[data-experience]").innerHTML =
      `<div class="timeline__fill"></div>` +
      D.experience
        .map((e) => `<li class="timeline__item reveal">
          <p class="timeline__period">${esc(t(e.period))}</p>
          <h3 class="timeline__role">${esc(t(e.role))}</h3>
          <p class="timeline__company">${esc(t(e.company))}</p>
          <p class="timeline__desc">${esc(t(e.description))}</p>
          ${chips(e.tech)}
        </li>`)
        .join("");

    const catKey = (p) => (typeof p.category === "object" ? p.category.es : p.category);
    const cats = [...new Map(D.projects.map((p) => [catKey(p), t(p.category)])).entries()];
    if (activeCat && !cats.some(([k]) => k === activeCat)) activeCat = null;
    $("[data-filters]").innerHTML = [["", ui("projects.all")], ...cats]
      .map(([k, label]) => {
        const on = (activeCat || "") === k;
        return `<button class="filter ${on ? "is-active" : ""}" role="tab" aria-selected="${on}" data-cat="${esc(k)}">${esc(label)}</button>`;
      })
      .join("");
    $("[data-filters]").hidden = cats.length < 2; // sin filtros si todos los proyectos son de la misma categoría
    $("[data-projects]").innerHTML = D.projects
      .map((p, i) => `<article class="project reveal ${p.featured ? "project--featured" : ""} ${activeCat && catKey(p) !== activeCat ? "is-hidden" : ""}" data-cat="${esc(catKey(p))}" style="--d:${(i % 2) * 0.1}s">
        <div class="project__top">
          <span class="project__icon" aria-hidden="true">{ }</span>
          <div class="project__links">
            ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${ui("projects.code")} ↗</a>` : ""}
            ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${ui("projects.demo")} ↗</a>` : ""}
          </div>
        </div>
        ${p.featured ? `<p class="project__badge">✦ ${ui("projects.featured")}</p>` : ""}
        <h3 class="project__title">${esc(t(p.title))}</h3>
        <p class="project__desc">${esc(t(p.description))}</p>
        ${chips(p.tags)}
      </article>`)
      .join("");

    // Si un proyecto normal se queda solo en su fila, que ocupe todo el ancho
    const normal = $$(".project:not(.project--featured):not(.is-hidden)");
    $$(".project").forEach((p) => p.classList.remove("project--wide"));
    if (normal.length % 2) normal[normal.length - 1].classList.add("project--wide");

    // Selector de idioma
    $$(".lang__btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $(".lang").dataset.active = lang;

    observeReveals();
    onScroll();
  };

  const setLang = (l) => {
    if (l === lang || !LANGS.includes(l)) return;
    lang = l;
    store.set(l);
    const main = $("main");
    main.classList.add("is-switching");
    setTimeout(() => {
      render(false);
      // Lo que ya estaba visible antes del cambio se muestra directamente, sin volver a animar
      $$(".reveal").forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("is-visible"); });
      typer.restart();
      main.classList.remove("is-switching");
    }, 180);
  };
  $(".lang").addEventListener("click", (e) => {
    const b = e.target.closest(".lang__btn");
    if (b) setLang(b.dataset.lang);
  });

  /* ---------- Efecto máquina de escribir ---------- */
  const typer = (() => {
    const el = $(".typed");
    let r = 0, c = 0, deleting = false, timer;
    const tick = () => {
      const roles = t(D.roles), word = roles[r % roles.length];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);
      let delay = deleting ? 40 : 85;
      if (!deleting && c === word.length) { deleting = true; delay = 1800; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    const restart = (wait = 300) => {
      clearTimeout(timer);
      r = 0; c = 0; deleting = false;
      if (reduced) return (el.textContent = t(D.roles)[0]);
      el.textContent = "";
      timer = setTimeout(tick, wait);
    };
    return { restart };
  })();

  /* ---------- Nav: estado al hacer scroll, sección activa, progreso ---------- */
  const nav = $(".nav"), progress = $(".progress");
  const navLinks = $$(".nav__links a");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("is-scrolled", y > 40);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    const current = sections.filter((s) => s.offsetTop - innerHeight / 3 <= y).pop();
    navLinks.forEach((a) => a.classList.toggle("is-active", !!current && a.getAttribute("href") === "#" + current.id));
    const timeline = $(".timeline"), fill = $(".timeline__fill");
    if (timeline && fill) {
      const r = timeline.getBoundingClientRect();
      const pct = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
      fill.style.height = `${pct * (r.height - 16)}px`;
    }
  }
  addEventListener("scroll", onScroll, { passive: true });

  // Menú móvil
  const toggle = $(".nav__toggle");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  navLinks.forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Filtros de proyectos ---------- */
  $("[data-filters]").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeCat = btn.dataset.cat || null;
    $$(".filter").forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
    $$(".project").forEach((p) => {
      const show = !activeCat || p.dataset.cat === activeCat;
      p.classList.toggle("is-hidden", !show);
      p.classList.remove("is-entering");
      if (show) { p.classList.add("is-visible"); void p.offsetWidth; p.classList.add("is-entering"); }
    });
    const normal = $$(".project:not(.project--featured):not(.is-hidden)");
    $$(".project").forEach((p) => p.classList.remove("project--wide"));
    if (normal.length % 2) normal[normal.length - 1].classList.add("project--wide");
  });

  /* ---------- Micro-interacciones con ratón ---------- */
  if (finePointer && !reduced) {
    // Tarjetas: foco de luz + inclinación 3D (delegado, sobrevive a los cambios de idioma)
    const grid = $("[data-projects]");
    grid.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".project");
      if (!card) return;
      const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const k = card.classList.contains("project--featured") ? 2 : 6;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      card.style.transform = `perspective(900px) rotateX(${((y / r.height) - 0.5) * -k}deg) rotateY(${((x / r.width) - 0.5) * k}deg) translateY(-4px)`;
    });
    grid.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".project");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });

    // Botones magnéticos
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
  }

  /* ---------- Destellos de estrellitas que siguen al cursor ---------- */
  (() => {
    const canvas = $(".sparkles");
    if (!canvas || reduced) return;
    const ctx = canvas.getContext("2d");

    // Ajustes (cámbialos a tu gusto)
    const SIZE = [2.5, 6];      // tamaño mínimo y máximo de cada estrellita (px)
    const SPACING = 16;         // cada cuántos px de movimiento nace una estrella
    const LIFE = [0.012, 0.025];// velocidad a la que se apagan (más bajo = duran más)
    const COLORS = ["#f2a7b8", "#e889a1", "#f7c6d0", "#cdaee0", "#ffd6e0"];
    const MAX = 220;

    let parts = [], last = null, dpr = 1;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    const rand = (a, b) => a + Math.random() * (b - a);
    const spawn = (x, y, o = {}) => {
      if (parts.length > MAX) parts.shift();
      const ang = o.angle ?? rand(0, Math.PI * 2), sp = o.speed ?? rand(0.1, 0.6);
      parts.push({
        x: x + rand(-4, 4), y: y + rand(-4, 4),
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp + (o.speed ? 0 : 0.15),
        size: o.size ?? rand(SIZE[0], SIZE[1]),
        life: 1, decay: rand(LIFE[0], LIFE[1]) * (o.decayMul ?? 1),
        rot: rand(0, Math.PI), spin: rand(-0.06, 0.06),
        color: COLORS[(Math.random() * COLORS.length) | 0],
        alpha: o.alpha ?? 1,
        dot: Math.random() < 0.25, // algunas son puntitos en vez de estrellas
      });
    };

    // Estrella de 4 puntas con lados curvos (tipo destello ✦)
    const star = (r) => {
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.quadraticCurveTo(0, 0, 0, r);
      ctx.quadraticCurveTo(0, 0, -r, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r);
      ctx.fill();
    };

    // El menú superior queda libre de destellos
    const nav = $(".nav");
    const navBottom = () => nav.getBoundingClientRect().bottom;
    const overNav = (y) => y < navBottom() || nav.classList.contains("is-open");

    const move = (x, y) => {
      if (overNav(y)) { last = null; return; }
      if (last) {
        const d = Math.hypot(x - last.x, y - last.y);
        if (d < SPACING) return;
        const n = Math.min(4, Math.floor(d / SPACING));
        for (let i = 1; i <= n; i++) spawn(last.x + ((x - last.x) * i) / n, last.y + ((y - last.y) * i) / n);
      } else spawn(x, y);
      last = { x, y };
    };
    addEventListener("pointermove", (e) => move(e.clientX, e.clientY), { passive: true });
    addEventListener("touchmove", (e) => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    document.addEventListener("pointerleave", () => (last = null));

    // Clic: lluvia de estrellitas
    addEventListener("pointerdown", (e) => {
      if (overNav(e.clientY)) return;
      for (let i = 0; i < 14; i++)
        spawn(e.clientX, e.clientY, { angle: (i / 14) * Math.PI * 2 + rand(-0.2, 0.2), speed: rand(1.2, 2.8), size: rand(3, 7), decayMul: 0.8 });
    });

    const frame = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const top = navBottom();
      ctx.save();
      ctx.beginPath(); ctx.rect(0, top, innerWidth, innerHeight - top); ctx.clip(); // no pintar sobre el menú
      // Algún destello suelto de vez en cuando por la pantalla
      if (Math.random() < 0.03) spawn(rand(0, innerWidth), rand(navBottom() + 10, innerHeight), { speed: 0.05, size: rand(2, 4), alpha: 0.6, decayMul: 0.6 });

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.012; // frena y cae un poquito
        p.rot += p.spin;
        p.life -= p.decay;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        // Parpadeo: crece y luego se encoge, con un pequeño titileo
        const twinkle = Math.sin(p.life * Math.PI) * (0.85 + 0.15 * Math.sin(p.life * 40));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, p.life * 1.6) * p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        if (p.dot) { ctx.beginPath(); ctx.arc(0, 0, p.size * 0.3 * twinkle, 0, Math.PI * 2); ctx.fill(); }
        else star(p.size * twinkle);
        ctx.restore();
      }
      ctx.restore();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  })();

  /* ---------- Arranque ---------- */
  render(true);
  typer.restart(1100);
})();
