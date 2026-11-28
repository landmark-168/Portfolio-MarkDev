function Navbar() {
  const links = ['Home', 'About', 'Portfolio', 'Contact'];
  const [act, setAct] = useState('home'), [on, setOn] = useState(true), [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null), menuPanelRef = useRef(null), menuButtonRef = useRef(null), controlsSlotRef = useRef(null);
  useEffect(() => {
    const f = () => { let c = 'home'; links.forEach(l => { const e = document.getElementById(l.toLowerCase()); if (e && e.getBoundingClientRect().top < window.innerHeight * 0.45) c = l.toLowerCase(); }); setAct(c); };
    window.addEventListener('scroll', f); f(); return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    const host = document.getElementById('site-controls-root');
    const slot = controlsSlotRef.current;
    if (!host || !slot) return;
    const originalParent = host.parentElement;
    const placeControls = () => {
      const target = window.matchMedia('(max-width: 760px)').matches ? slot : document.body;
      if (host.parentElement !== target) target.appendChild(host);
    };
    placeControls();
    window.addEventListener('resize', placeControls);
    return () => {
      window.removeEventListener('resize', placeControls);
      if (originalParent) originalParent.appendChild(host);
    };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = event => {
      if (!menuRef.current?.contains(event.target) && !menuPanelRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [menuOpen]);
  useEffect(() => {
    const updateMenuLabel = () => {
      if (menuButtonRef.current) menuButtonRef.current.setAttribute('aria-label', SiteUI.t(menuOpen ? 'Close menu' : 'Open menu'));
    };
    window.addEventListener('sitepreferenceschange', updateMenuLabel);
    return () => window.removeEventListener('sitepreferenceschange', updateMenuLabel);
  }, [menuOpen]);
  const tog = () => { const n = !on; Snd.on = n; setOn(n); if (n) Snd.play(); };
  const menuLabel = SiteUI.t(menuOpen ? 'Close menu' : 'Open menu');
  return html`<${React.Fragment}>
    <a href='#home' class='site-brand fixed z-50 text-xl font-bold tracking-tight'>Mark<span style=${{ color: 'var(--acc)' }}>Dev</span>.</a>
    <nav class='primary-nav fixed left-1/2 z-50 flex items-center gap-1 rounded-full p-1.5' style=${{ top: 'calc(env(safe-area-inset-top,0px) + 16px)', transform: 'translateX(-50%)', maxWidth: 'calc(100vw - 12px)', ...liquid }}>
      ${links.map(l => { const id = l.toLowerCase(), a = act === id; return html`<a key=${l} href=${'#' + id} class=${'px-2 min-[400px]:px-3 sm:px-4 py-2 rounded-full text-[12px] min-[400px]:text-[13px] sm:text-sm font-semibold transition ' + (a ? 'text-white' : 'text-zinc-400 hover:text-white')} style=${a ? { background: 'rgba(120,160,255,.16)', boxShadow: 'inset 0 0 0 1px rgba(160,190,255,.35), inset 0 1px 1px rgba(255,255,255,.25)' } : {}}>${l}</a>`; })}
      <i class='w-px h-5 mx-1' style=${{ background: 'rgba(255,255,255,.18)' }}></i>
      <button aria-label=${on ? 'Mute sound' : 'Unmute sound'} onClick=${tog} class='w-9 h-9 rounded-full grid place-items-center text-zinc-300' style=${{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.15)' }}><${Icon} d=${on ? VOL : MUTE} size=${16}/></button>
    </nav>
    <div ref=${menuRef} class='mobile-nav-shell'>
      <button ref=${menuButtonRef} type='button' class='mobile-menu-toggle' aria-label=${menuLabel} aria-expanded=${menuOpen} aria-controls='mobile-menu-panel' onClick=${() => setMenuOpen(!menuOpen)}>
        <svg class='mobile-menu-icon' viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' aria-hidden='true'>
          <path class='menu-line-top' d='M4 6h16'></path>
          <path class='menu-line-middle' d='M4 12h16'></path>
          <path class='menu-line-bottom' d='M4 18h16'></path>
        </svg>
      </button>
    </div>
    <div ref=${menuPanelRef} id='mobile-menu-panel' class=${'mobile-menu-panel' + (menuOpen ? ' is-open' : '')}>
      <nav class='mobile-menu-links' aria-label=${SiteUI.t('Mobile navigation')}>
        ${links.map(l => { const id = l.toLowerCase(), a = act === id; return html`<a key=${l} href=${'#' + id} class=${'mobile-menu-link' + (a ? ' is-active' : '')} onClick=${() => setMenuOpen(false)}>${l}</a>`; })}
      </nav>
      <div class='mobile-menu-settings'>
        <div ref=${controlsSlotRef} class='mobile-menu-controls-slot'></div>
        <button type='button' aria-label=${on ? 'Mute sound' : 'Unmute sound'} onClick=${tog} class='mobile-menu-sound'><${Icon} d=${on ? VOL : MUTE} size=${16}/></button>
      </div>
    </div><//>`;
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
      const light = document.documentElement.dataset.theme === 'light';
      t++; x.clearRect(0, 0, W, H); x.font = '14px JetBrains Mono, ui-monospace, monospace'; x.textBaseline = 'top';
      for (const q of cols) {
        if (!q.on) continue;
        for (let k = 0; k < 14; k++) {
          const yy = q.y - k * 17; if (yy < -17 || yy > H) continue;
          const ch = CH[(q.i * 7 + Math.floor(yy / 17) * 13 + Math.floor(t / 40)) % CH.length];
          if (k === 0) x.fillStyle = light ? 'rgba(15,96,117,.5)' : 'rgba(125,235,255,.4)';
          else {
            const color = light
              ? (q.i % 3 ? 'rgba(91,33,182,' : 'rgba(15,96,117,')
              : (q.i % 3 ? 'rgba(56,189,248,' : 'rgba(167,139,250,');
            const alpha = light ? 0.38 - 0.24 * (k / 14) : 0.17 * (1 - k / 14);
            x.fillStyle = color + alpha.toFixed(3) + ')';
          }
          x.fillText(ch, q.i * 24, yy);
        }
        if (!rm) { q.y += q.v; if (q.y - 14 * 17 > H) { q.y = -Math.random() * 200; q.v = 0.6 + Math.random() * 1.1; } }
      }
      x.font = '13px JetBrains Mono, ui-monospace, monospace';
      for (const f of fl) {
        x.fillStyle = light
          ? 'rgba(51,65,85,' + Math.min(0.22, f.a * 1.5).toFixed(3) + ')'
          : 'rgba(147,197,253,' + f.a.toFixed(3) + ')';
        x.fillText(f.s, f.x, f.y);
        if (!rm) { f.x += f.v; f.y -= f.v * 0.25; if (f.x > W) { f.x = -260; f.y = Math.random() * H; } if (f.y < -20) f.y = H; }
      }
      if (!rm) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', init); };
  }, []);
  return html`<${React.Fragment}>
    <div class='site-backdrop fixed inset-0 pointer-events-none' style=${{ zIndex: -2 }}></div>
    <canvas ref=${c} class='site-stars fixed inset-0 pointer-events-none' style=${{ zIndex: -1 }}></canvas><//>`;
}

function Loader({ onDone }) {
  const [n, setN] = useState(0), [out, setOut] = useState(false);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const startedAt = performance.now(), duration = 2200;
    let frame, exitTimer;
    const updateProgress = now => {
      const progress = Math.min(1, (now - startedAt) / duration);
      setN(Math.floor(progress * 100));
      if (progress < 1) frame = requestAnimationFrame(updateProgress);
      else {
        setN(100);
        exitTimer = window.setTimeout(() => {
          document.body.style.overflow = previousOverflow;
          setOut(true);
          onDone();
        }, 300);
      }
    };
    frame = requestAnimationFrame(updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  const icons = [
    'M18 16l4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16',
    'M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10'
  ];
  return html`<div class=${'preloader-overlay fixed inset-0 z-[100]' + (out ? ' is-exiting' : '')} aria-label='Loading experience'>
    <div class='preloader-content flex flex-col items-center text-center'>
      <div class='preloader-icons flex items-center justify-center gap-3'>
        ${icons.map((icon, index) => html`<span key=${index} class='preloader-icon grid place-items-center w-11 h-11 rounded-full bg-zinc-900/90 border border-zinc-800 shadow-[0_0_15px_rgba(99,102,241,0.2)] text-white' style=${{ animationDelay: index * 0.08 + 's' }}><${Icon} d=${icon} size=${19}/></span>`)}
      </div>
      <div class='preloader-eyebrow mono text-xs tracking-[0.25em] uppercase'>MARK.DEV</div>
      <h1 class='preloader-title mt-3 text-4xl sm:text-5xl font-bold tracking-tight leading-tight'>
        <span class='preloader-title-line preloader-title-first'>Welcome to My</span>
        <span class='preloader-title-line preloader-title-gradient'>Portfolio</span>
      </h1>
      <div class='preloader-progress mt-8 w-64 sm:w-80'>
        <div class='preloader-percent text-3xl font-bold tabular-nums'>${n}%</div>
        <div class='preloader-track mt-3 h-1.5 w-full rounded-full bg-zinc-800/80 overflow-hidden'>
          <div class='preloader-fill h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400' style=${{ width: n + '%' }}></div>
        </div>
        <div class='preloader-status mono text-xs mt-2'>Loading experience...</div>
      </div>
    </div>
  </div>`;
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

