function AboutWord({ children, delay }) {
  return html`<${motion.span}
    className="inline-block mr-[0.25em]"
    variants=${{
      hidden: { opacity: 0, filter: "blur(8px)", y: 6 },
      visible: { opacity: 1, filter: "blur(0px)", y: 0 }
    }}
    transition=${{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
  >${children}<//>`;
}

function AboutBadge() {
  const box = useRef(null), badge = useRef(null), strap = useRef(null), strapDetail = useRef(null), strapText = useRef(null);
  useEffect(() => {
    const segments = 14, badgeWidth = 230, badgeHeight = 225, strapLength = 150;
    const segmentLength = strapLength / (segments - 1);
    let anchorX = box.current.clientWidth / 2, drag = null, pointerX = 0, pointerY = 0, raf;
    const points = Array.from({ length: segments + 1 }, (_, index) => {
      if (index < segments) {
        const y = index * segmentLength;
        return { x: anchorX, y, ox: anchorX, oy: y };
      }
      return { x: anchorX + 60, y: strapLength + badgeHeight, ox: anchorX + 46, oy: strapLength + badgeHeight };
    });
    const attachA = points[segments - 1], attachB = points[segments];
    strapText.current.setAttribute("startOffset", "0");
    const getPosition = event => {
      const rect = box.current.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };
    const down = event => {
      const [x, y] = getPosition(event);
      drag = { dx: (attachA.x + attachB.x) / 2 - x, dy: (attachA.y + attachB.y) / 2 - y };
      pointerX = x;
      pointerY = y;
      event.preventDefault();
    };
    const move = event => {
      const [x, y] = getPosition(event);
      pointerX = x;
      pointerY = y;
    };
    const up = () => { drag = null; };
    const resize = () => { anchorX = box.current.clientWidth / 2; };
    badge.current.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("resize", resize);
    const constrain = (a, b, distance, stiffness, inverseA, inverseB) => {
      const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1;
      const adjustment = (length - distance) / length * stiffness, totalInverse = inverseA + inverseB;
      a.x += dx * adjustment * inverseA / totalInverse;
      a.y += dy * adjustment * inverseA / totalInverse;
      b.x -= dx * adjustment * inverseB / totalInverse;
      b.y -= dy * adjustment * inverseB / totalInverse;
    };
    const tick = () => {
      for (let index = 1; index <= segments; index++) {
        const point = points[index], gravity = index === segments ? 1.1 : index === segments - 1 ? 0.8 : 0.45;
        const velocityX = (point.x - point.ox) * 0.992, velocityY = (point.y - point.oy) * 0.992;
        point.ox = point.x;
        point.oy = point.y;
        point.x += velocityX;
        point.y += velocityY + gravity * 0.9;
      }
      if (drag) {
        const dx = pointerX + drag.dx - (attachA.x + attachB.x) / 2;
        const dy = pointerY + drag.dy - (attachA.y + attachB.y) / 2;
        const distance = Math.hypot(dx, dy) || 1, strength = 0.3 * Math.min(1, 45 / distance);
        attachA.x += dx * strength;
        attachA.y += dy * strength;
        attachB.x += dx * strength;
        attachB.y += dy * strength;
      }
      for (let iteration = 0; iteration < 18; iteration++) {
        points[0].x = anchorX;
        points[0].y = 0;
        for (let index = 0; index < segments - 1; index++) {
          constrain(points[index], points[index + 1], segmentLength, 1, index === 0 ? 0 : 1, 1);
        }
        constrain(attachA, attachB, badgeHeight, 1, 1, 1);
        for (let index = 0; index < segments - 2; index++) {
          const a = points[index], b = points[index + 2];
          if (Math.hypot(b.x - a.x, b.y - a.y) < 1.94 * segmentLength) {
            constrain(a, b, 2 * segmentLength, 0.12, index === 0 ? 0 : 1, 1);
          }
        }
      }
      let path = `M${points[0].x} ${points[0].y}`;
      for (let index = 1; index < segments - 1; index++) {
        path += ` Q${points[index].x} ${points[index].y} ${(points[index].x + points[index + 1].x) / 2} ${(points[index].y + points[index + 1].y) / 2}`;
      }
      path += ` L${attachA.x} ${attachA.y}`;
      strap.current.setAttribute("d", path);
      strapDetail.current.setAttribute("d", path);
      badge.current.style.transform = `translate(${attachA.x - badgeWidth / 2}px,${attachA.y}px) rotate(${-Math.atan2(attachB.x - attachA.x, attachB.y - attachA.y)}rad)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      badge.current.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return html`<div class="about-badge-stage" ref=${box}>
    <svg class="about-lanyard-svg" aria-hidden="true">
      <defs>
        <linearGradient id="about-lanyard-purple" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#6D28D9"/>
          <stop offset=".5" stop-color="#C4B5FD"/>
          <stop offset="1" stop-color="#7C3AED"/>
        </linearGradient>
      </defs>
      <path id="about-lanyard-strap" ref=${strap} fill="none" stroke="url(#about-lanyard-purple)" stroke-width="19"/>
      <path ref=${strapDetail} fill="none" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-dasharray="5 6"/>
      <text fill="#4C1D95" font-size="8" font-weight="700" letter-spacing="2" dy="3.5" style=${{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
        <textPath href="#about-lanyard-strap" ref=${strapText}>${"MARK.DEV   ·   KORAWIT S.   ·   ".repeat(5)}</textPath>
      </text>
    </svg>
    <div class="about-id-card" ref=${badge}>
      <div class="about-id-clip"></div>
      <div class="about-id-inner">
        <div class="about-id-topline"><span>SUT · DIGITAL TECH · 2026</span></div>
        <div class="about-id-photo"><img src="assets/profile-photo.jpg" alt="Korawit Sutthitham" draggable="false" style=${{ pointerEvents: "none" }}/></div>
        <div class="about-id-name">Korawit Sutthitham</div>
        <div class="about-id-role">Mark · Web Developer</div>
        <div class="about-id-status"><span></span> Available for Co-op</div>
      </div>
    </div>
  </div>`;
}

function About() {
  const bio = "I combine clean code, UI/UX design, and modern web technologies to build intuitive, impactful web applications. My toolkit centers on React, Node.js, Tailwind CSS, and Supabase — and I love shipping things people actually enjoy using.";
  const words = bio.split(" ");

  return html`<section id="about" class="max-w-6xl mx-auto px-5 py-24">
    <div class="about-unified-card rounded-3xl">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="about-left-column lg:col-span-7 lg:border-r lg:border-white/10">
          <h2 class="about-section-heading grad text-3xl md:text-4xl font-bold mb-6">About Me</h2>

          <${motion.p}
            className="about-bio text-zinc-300 leading-relaxed"
            initial="hidden"
            whileInView="visible"
            viewport=${{ once: true, amount: 0.25 }}
            variants=${{ visible: { transition: { staggerChildren: 0.025 } } }}
          >
            ${words.map((word, index) => html`<${AboutWord} key=${index + "-" + word} delay=${0}>${word}<//>`)}
          <//>

          <div class="about-stats-row">
            <div class="about-stat">
              <div><span class="about-stat-number">3</span><span class="about-stat-accent"></span></div>
              <div class="about-stat-label">Projects Built</div>
            </div>
            <div class="about-stat">
              <div><span class="about-stat-number">100</span><span class="about-stat-accent">%</span></div>
              <div class="about-stat-label">Co-op Ready</div>
            </div>
          </div>
          <p class="about-tagline">Building with clean code, designing with purpose.</p>

          <div class="about-footer border-t border-white/10 pt-5 mt-6">
            <h3 class="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-4">Education</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="flex items-start gap-3 min-w-0">
                <img src="assets/sut-logo.png" alt="Suranaree University of Technology logo" class="w-10 h-10 rounded-xl object-contain bg-white/5 p-1 border border-white/10 shrink-0"/>
                <div class="min-w-0">
                  <p class="font-semibold text-white leading-snug">Suranaree University of Technology</p>
                  <span class="mt-1 block text-xs text-zinc-400">2024 – Present</span>
                </div>
              </div>
              <div class="flex items-start gap-3 min-w-0">
                <img src="assets/nongkipittayakom-logo.jpg" alt="Nongkipittayakom School logo" class="w-10 h-10 rounded-xl object-contain bg-white/5 p-1 border border-white/10 shrink-0"/>
                <div class="min-w-0">
                  <p class="font-semibold text-white leading-snug">Nongkipittayakom School</p>
                  <span class="mt-1 block text-xs text-zinc-400">2018 – 2023</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="about-right-column lg:col-span-5" aria-label="Interactive profile badge">
          <${AboutBadge}/>
        </aside>
      </div>
    </div>
  </section>`;
}
