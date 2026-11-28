function Marquee() {
  const t = ["React", "Node.js", "Tailwind CSS", "Supabase", "PostgreSQL", "Chart.js", "Figma", "Git", "Jira", "UI/UX"];
  return html`<div class="border-y overflow-hidden py-5" style=${{ borderColor: "var(--line)" }}><div class="mq flex w-max mono text-sm text-zinc-500">${[...t, ...t].map((x, i) => html`<span key=${i} class="flex items-center gap-12 pr-12 whitespace-nowrap">${x}<i class="w-1.5 h-1.5 rounded-full" style=${{ background: "var(--acc)" }}></i></span>`)}</div></div>`;
}

function FadeUp({ children, delay = 0, className }) {
  const reduceMotion = useReducedMotion();
  return html`<${motion.div}
    className=${className}
    initial=${reduceMotion ? false : { opacity: 0, y: 32 }}
    whileInView=${{ opacity: 1, y: 0 }}
    viewport=${{ once: false, amount: 0.15 }}
    transition=${{ duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : delay }}
  >${children}<//>`;
}

function Glow() {
  const g = useRef(null), p = useRef(null);
  useEffect(() => {
    const m = e => { g.current.style.transform = `translate(${e.clientX - 200}px,${e.clientY - 200}px)`; };
    const s = () => { const h = document.documentElement; p.current.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + "%"; };
    window.addEventListener("mousemove", m); window.addEventListener("scroll", s);
    return () => { window.removeEventListener("mousemove", m); window.removeEventListener("scroll", s); };
  }, []);
  return html`<${React.Fragment}>
    <div ref=${g} class="fixed top-0 left-0 rounded-full pointer-events-none" style=${{ width: 400, height: 400, zIndex: 0, background: "radial-gradient(circle,var(--pointer-glow),transparent 65%)" }}></div>
    <div ref=${p} class="fixed top-0 left-0 h-[2px]" style=${{ width: 0, zIndex: 60, background: "linear-gradient(90deg,var(--acc),var(--acc2))" }}></div>
  <//>`;
}

const cs = { borderColor: "var(--line)", background: "var(--surface)" };
const card = "rounded-3xl border p-6 md:p-7";
const Head = ({ tag, title }) => html`<div class="mb-10 text-center"><div class="mono text-xs tracking-widest text-violet-300 uppercase">${tag}</div><h2 class="grad mt-2 text-4xl md:text-5xl font-bold tracking-tight">${title}</h2></div>`;

const LOGOS = { SUT: "assets/sut-logo.png", NKP: "assets/nongkipittayakom-logo.jpg" };
function Logo({ id, name }) {
  const [src, setSrc] = useState(LOGOS[id] || null);
  const pick = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => setSrc(r.result); r.readAsDataURL(f); };
  return html`<label title='Click to change logo' class='shrink-0 w-12 h-12 rounded-xl overflow-hidden grid place-items-center cursor-pointer mono text-xs font-bold' style=${{ background: src ? '#fff' : 'rgba(139,92,246,.18)', border: '1px solid var(--line)' }}>
    ${src ? html`<img src=${src} alt=${name + ' logo'} style=${{ width: '100%', height: '100%', objectFit: 'contain', padding: 4 }}/>` : html`<span class='text-violet-200'>${id}</span>`}
    <input type='file' accept='image/*' class='hidden' onChange=${pick}/></label>`;
}

