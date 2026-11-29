function HolographicCard() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 150, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 150, damping: 20 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const foilX = useTransform(springX, [-0.5, 0.5], ["0%", "100%"]);
  const foilY = useTransform(springY, [-0.5, 0.5], ["0%", "100%"]);
  const trackPointer = event => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };
  const scrollToContact = event => {
    event.preventDefault();
    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
  };

  return html`<div class="scene w-full flex items-center justify-center h-[440px] md:h-[520px]">
    <${motion.div}
      className="group relative w-[320px] sm:w-[350px] max-w-full h-[440px]"
      style=${{ rotateX: reduceMotion ? 0 : rotateX, rotateY: reduceMotion ? 0 : rotateY, transformPerspective: 1000, transformStyle: "preserve-3d" }}
      onMouseMove=${trackPointer}
      onMouseLeave=${resetPointer}
    >
      <div class="hero-holographic-glow absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 via-cyan-400/15 to-purple-500/25 blur-2xl opacity-70"></div>
      <div class="hero-holographic-surface absolute inset-0 overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#15192B] via-[#0D101B] to-[#080A11] shadow-[0_0_50px_rgba(99,102,241,0.28)]">
        <img src="assets/profile-photo-transparent.png" alt="Korawit S." draggable="false" class="absolute inset-0 h-full w-full object-cover object-top opacity-80" style=${{ pointerEvents: "none" }}/>
        <div class="hero-holographic-bottom-fade absolute inset-0 bg-gradient-to-t from-[#080A11] via-transparent to-transparent"></div>
        <div class="hero-holographic-top-shade absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#080A11]/90 via-[#080A11]/35 to-transparent"></div>
        <${motion.div} className="absolute inset-0 bg-[linear-gradient(115deg,transparent_12%,rgba(34,211,238,0.28)_32%,rgba(168,85,247,0.38)_48%,rgba(236,72,153,0.24)_62%,rgba(34,211,238,0.28)_76%,transparent_92%)] bg-[length:220%_220%] opacity-0 mix-blend-color-dodge transition-opacity duration-300 group-hover:opacity-75 pointer-events-none" style=${{ backgroundPositionX: foilX, backgroundPositionY: foilY }}><//>
        <div class="absolute inset-x-0 top-6 z-10 text-center">
          <h2 class="text-2xl font-bold tracking-tight text-white">Korawit S.</h2>
          <p class="hero-holographic-role mt-1 font-mono text-xs text-cyan-300/80">Web Developer</p>
        </div>
        <div class="hero-holographic-footer absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">
          <div class="flex min-w-0 items-center gap-2.5">
            <img src="assets/profile-photo-transparent.png" alt="" aria-hidden="true" draggable="false" class="h-10 w-10 shrink-0 rounded-full border border-white/20 object-cover object-top" style=${{ pointerEvents: "none" }}/>
            <div class="min-w-0">
              <div class="truncate text-sm font-semibold text-white">@korawit.dev</div>
              <div class="flex items-center gap-1.5 text-[11px] text-emerald-400">
                <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
                <span>Co-op Ready</span>
              </div>
            </div>
          </div>
          <a href="#contact" onClick=${scrollToContact} class="hero-holographic-contact shrink-0 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/25">Contact Me</a>
        </div>
      </div>
    <//>
  </div>`;
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return html`
    <${motion.section} id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden"
      initial=${reduceMotion ? false : { opacity: 0, y: 32 }}
      animate=${{ opacity: 1, y: 0 }}
      transition=${{ duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}>
      <div class="grid-bg absolute inset-0"></div>
      <div class="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-25" style=${{ background: "var(--acc)" }}></div>
      <div class="relative max-w-6xl mx-auto px-5 w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div class="order-2 md:order-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono inline-flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full text-violet-200" style=${{ border: "1px solid rgba(139,92,246,.45)", background: "rgba(139,92,246,.1)" }}>
              <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>React • Web Developer | Web Application Developer
            </span>
            <span class="font-mono inline-flex items-center gap-2 text-[11px] px-3 py-1.5 rounded-full text-emerald-200" style=${{ border: "1px solid rgba(52,211,153,.35)", background: "rgba(16,185,129,.08)" }}>
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Available for Co-op Internship
            </span>
          </div>
          <h1 class="hero-title grad mt-6 text-5xl sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight">Welcome to My Portfolio</h1>
          <div class="font-mono mt-4 text-lg text-cyan-300">$ <${Typed}/></div>
          <p class="mt-6 max-w-lg text-zinc-400 text-lg leading-relaxed">
            I build interactive web experiences and turn ideas into real-world applications — from pixel-sharp interfaces to scalable back-ends that just work.
          </p>
          <div class="mt-9 flex flex-wrap gap-4">
            <a href="#portfolio" class="glow-btn rounded-full px-7 py-3 font-semibold text-white">View Projects</a>
            <a href="resume.html" class="ghost-btn rounded-full px-7 py-3 font-semibold">View Resume / CV</a>
          </div>
          <div class="mt-10 flex items-center gap-3 text-zinc-400">
            <a href="https://github.com/landmark-168" target="_blank" rel="noopener" aria-label="GitHub" class="ghost-btn w-11 h-11 rounded-full grid place-items-center"><${Icon} d=${GH}/></a>
            <a href="mailto:korawitsutthitham1@gmail.com" aria-label="Email" class="ghost-btn w-11 h-11 rounded-full grid place-items-center"><${Icon} d=${MAIL}/></a>
            <span class="mono text-xs ml-2">korawitsutthitham1@gmail.com</span>
          </div>
        </div>
        <div class="order-1 md:order-2 min-w-0"><${HolographicCard}/></div>
      </div>
    <//>`;
}

const TYPED = ["React apps", "Node.js APIs", "clean UI/UX", "ideas into products"];
function Typed() {
  const [s, setS] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    const full = TYPED[s.i]; let t;
    if (!s.del && s.n < full.length) t = setTimeout(() => setS({ ...s, n: s.n + 1 }), 70);
    else if (!s.del) t = setTimeout(() => setS({ ...s, del: true }), 1400);
    else if (s.n > 0) t = setTimeout(() => setS({ ...s, n: s.n - 1 }), 35);
    else setS({ i: (s.i + 1) % TYPED.length, n: 0, del: false });
    return () => clearTimeout(t);
  }, [s]);
  return html`<span data-typed-copy>I build ${TYPED[s.i].slice(0, s.n)}<span class="animate-pulse">▍</span></span>`;
}

