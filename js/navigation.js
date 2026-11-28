function Navbar() {
  const links = ['Home', 'About', 'Portfolio', 'Contact'];
  const [act, setAct] = useState('home'), [on, setOn] = useState(true);
  useEffect(() => {
    const f = () => { let c = 'home'; links.forEach(l => { const e = document.getElementById(l.toLowerCase()); if (e && e.getBoundingClientRect().top < window.innerHeight * 0.45) c = l.toLowerCase(); }); setAct(c); };
    window.addEventListener('scroll', f); f(); return () => window.removeEventListener('scroll', f);
  }, []);
  const tog = () => { const n = !on; Snd.on = n; setOn(n); if (n) Snd.play(); };
  return html`<${React.Fragment}>
    <a href='#home' class='fixed hidden md:block z-50 text-xl font-bold tracking-tight' style=${{ top: 'calc(env(safe-area-inset-top,0px) + 28px)', left: 28 }}>Mark<span style=${{ color: 'var(--acc)' }}>Dev</span>.</a>
    <nav class='fixed left-1/2 z-50 flex items-center gap-1 rounded-full p-1.5' style=${{ top: 'calc(env(safe-area-inset-top,0px) + 16px)', transform: 'translateX(-50%)', maxWidth: 'calc(100vw - 12px)', ...liquid }}>
      ${links.map(l => { const id = l.toLowerCase(), a = act === id; return html`<a key=${l} href=${'#' + id} class=${'px-2 min-[400px]:px-3 sm:px-4 py-2 rounded-full text-[12px] min-[400px]:text-[13px] sm:text-sm font-semibold transition ' + (a ? 'text-white' : 'text-zinc-400 hover:text-white')} style=${a ? { background: 'rgba(120,160,255,.16)', boxShadow: 'inset 0 0 0 1px rgba(160,190,255,.35), inset 0 1px 1px rgba(255,255,255,.25)' } : {}}>${l}</a>`; })}
      <i class='w-px h-5 mx-1' style=${{ background: 'rgba(255,255,255,.18)' }}></i>
      <button aria-label=${on ? 'Mute sound' : 'Unmute sound'} onClick=${tog} class='w-9 h-9 rounded-full grid place-items-center text-zinc-300' style=${{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.15)' }}><${Icon} d=${on ? VOL : MUTE} size=${16}/></button>
    </nav><//>`;
}

function Stars() {
  const c = useRef(null);
  useEffect(() => {
    const cv = c.current, x = cv.getContext('2d');
    const CH = '01{}<>/;=()[]$#+*&|:?', SN = ['const dev = "Mark";', 'npm run build', 'git commit -m "ship it"', '<App />', 'SELECT * FROM ideas;', 'await deploy();', 'useEffect(() => {})', 'supabase.from("projects")', 'return <Portfolio />;', '$ node server.js'];
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, cols, raf, t = 0, fl;
    const init = () => {
      W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
      const n = Math.ceil(W / 24);
      cols = Array.from({ length: n }, (_, i) => ({ on: (i * 37) % 5 < 2, y: Math.random() * H, v: 0.6 + Math.random() * 1.1, i }));
      fl = SN.map((s, i) => ({ s, x: Math.random() * W, y: Math.random() * H, v: 0.12 + Math.random() * 0.18, a: 0.07 + Math.random() * 0.07 }));
    };
    init(); window.addEventListener('resize', init);
    const draw = () => {
      t++; x.clearRect(0, 0, W, H); x.font = '14px JetBrains Mono, ui-monospace, monospace'; x.textBaseline = 'top';
      for (const q of cols) {
        if (!q.on) continue;
        for (let k = 0; k < 14; k++) {
          const yy = q.y - k * 17; if (yy < -17 || yy > H) continue;
          const ch = CH[(q.i * 7 + Math.floor(yy / 17) * 13 + Math.floor(t / 40)) % CH.length];
          x.fillStyle = k === 0 ? 'rgba(125,235,255,.4)' : (q.i % 3 ? 'rgba(56,189,248,' : 'rgba(167,139,250,') + (0.17 * (1 - k / 14)).toFixed(3) + ')';
          x.fillText(ch, q.i * 24, yy);
        }
        if (!rm) { q.y += q.v; if (q.y - 14 * 17 > H) { q.y = -Math.random() * 200; q.v = 0.6 + Math.random() * 1.1; } }
      }
      x.font = '13px JetBrains Mono, ui-monospace, monospace';
      for (const f of fl) {
        x.fillStyle = 'rgba(147,197,253,' + f.a.toFixed(3) + ')'; x.fillText(f.s, f.x, f.y);
        if (!rm) { f.x += f.v; f.y -= f.v * 0.25; if (f.x > W) { f.x = -260; f.y = Math.random() * H; } if (f.y < -20) f.y = H; }
      }
      if (!rm) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', init); };
  }, []);
  return html`<${React.Fragment}>
    <div class='fixed inset-0 pointer-events-none' style=${{ zIndex: -2, background: 'linear-gradient(rgba(56,189,248,.05) 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,rgba(56,189,248,.05) 1px,transparent 1px) 0 0/48px 48px,radial-gradient(ellipse 60% 50% at 12% 25%,rgba(14,165,233,.16),transparent 70%),radial-gradient(ellipse 55% 45% at 90% 85%,rgba(124,58,237,.18),transparent 70%),radial-gradient(ellipse 40% 30% at 75% 8%,rgba(20,184,166,.10),transparent 70%),#04060f' }}></div>
    <canvas ref=${c} class='fixed inset-0 pointer-events-none' style=${{ zIndex: -1 }}></canvas><//>`;
}

function Loader({ onDone }) {
  const [n, setN] = useState(0), [out, setOut] = useState(false);
  useEffect(() => {
    document.body.style.overflow = 'hidden'; let v = 0;
    const t = setInterval(() => {
      v = Math.min(100, v + Math.random() * 7 + 2); setN(Math.floor(v));
      if (v >= 100) { clearInterval(t); setTimeout(() => { setOut(true); document.body.style.overflow = ''; onDone(); }, 350); }
    }, 90);
    return () => clearInterval(t);
  }, []);
  return html`<div class='fixed inset-0 grid place-items-center' style=${{ zIndex: 100, background: '#050510', opacity: out ? 0 : 1, pointerEvents: out ? 'none' : 'auto', transition: 'opacity .7s ease' }}>
    <div class='text-center w-64'>
      <div class='mono text-xs tracking-[.3em] text-zinc-500'>MARK.DEV</div>
      <div class='grad text-7xl font-bold mt-3 tabular-nums'>${n}%</div>
      <div class='mt-5 h-1 rounded-full overflow-hidden' style=${{ background: 'rgba(255,255,255,.1)' }}><div class='h-full rounded-full' style=${{ width: n + '%', background: 'linear-gradient(90deg,var(--acc),var(--acc2))', transition: 'width .1s linear' }}></div></div>
      <div class='mono text-[11px] text-zinc-500 mt-3'>Loading experience…</div>
    </div></div>`;
}

function NavbarOld() {
  const links = ["Home", "About", "Portfolio", "Contact"];
  return html`
    <header class="glass fixed top-0 inset-x-0 z-50" style=${{ paddingTop: "env(safe-area-inset-top,0px)" }}>
      <nav class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#home" class="text-xl font-bold tracking-tight">Mark<span style=${{ color: "var(--acc)" }}>Dev</span>.</a>
        <ul class="hidden md:flex gap-8 text-sm text-zinc-400">
          ${links.map(l => html`<li key=${l}><a class="hover:text-white transition-colors" href=${"#" + l.toLowerCase()}>${l}</a></li>`)}
        </ul>
        <a href="#contact" class="glow-btn rounded-full px-5 py-2 text-sm font-semibold text-white">Contact Me</a>
      </nav>
    </header>`;
}

