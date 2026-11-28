function App() {
  const skipLoader = Boolean(window.location.hash);
  const [ready, setReady] = useState(skipLoader), [gone, setGone] = useState(skipLoader);
  useEffect(() => { const d = () => Snd.play(); document.addEventListener('pointerdown', d); return () => document.removeEventListener('pointerdown', d); }, []);
  return html`<${React.Fragment}><${Stars}/>${ready && html`<${AppOld}/>`}${!gone && html`<${Loader} onDone=${() => { setReady(true); setTimeout(() => setGone(true), 900); }}/>`}<//>`;
}

function AppOld() {
  return html`<${React.Fragment}>
    <${Glow}/><${Navbar}/><main><${Hero}/><${Marquee}/>
      <${Reveal}><${About}/><//><${Reveal}><${Portfolio}/><//><${Reveal}><${Contact}/><//>
    </main><${Footer}/><//>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);
