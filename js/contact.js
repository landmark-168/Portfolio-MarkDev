const AVATARS = ["🦊", "🐼", "🚀", "🎧", "🌱"];
const ago = d => { const m = Math.max(1, Math.round((Date.now() - d) / 60000)); return m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; };

function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [c, setC] = useState({ name: "", text: "", av: AVATARS[0] });
  const mk = m => Date.now() - m * 60000;
  // Supabase Realtime: replace this state with a `comments` table + channel subscription.
  const [list, setList] = useState([
    { n: "Pim", a: "🦊", t: "Love the 3D hero! Great work, Mark.", d: mk(14) },
    { n: "Arm", a: "🚀", t: "SmartPOS looks super practical. Good luck at the co-op!", d: mk(190) },
    { n: "Fah", a: "🎧", t: "Clean design and the playlist is a nice touch 🎶", d: mk(1500) },
    { n: "Ton", a: "🌱", t: "Congrats on the SEDA selection!", d: mk(4300) },
  ]);
  const send = () => { if (!f.name || !f.msg) return; window.location.href = "mailto:korawitsutthitham1@gmail.com?subject=" + encodeURIComponent("Portfolio message from " + f.name) + "&body=" + encodeURIComponent(f.msg + "\n\n" + f.name + " <" + f.email + ">"); setSent(true); };
  const post = () => { if (!c.name.trim() || !c.text.trim()) return; setList([{ n: c.name.trim(), a: c.av, t: c.text.trim(), d: Date.now() }, ...list]); setC({ ...c, text: "" }); };
  const soc = [["GitHub", "github.com", "https://github.com/landmark-168", GH], ["Email", "korawitsutthitham1@gmail.com", "mailto:korawitsutthitham1@gmail.com", MAIL], ["Phone", "093-386-4486", "tel:0933864486", "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"]];
  return html`<section id="contact" class="max-w-6xl mx-auto px-5 py-24 border-t" style=${{ borderColor: "var(--line)" }}>
    <${Head} tag=" " title="Contact & Community"/>
    <div class="grid md:grid-cols-2 gap-5">
      <div class=${card} style=${cs}>
        <div class="space-y-3">
          <input placeholder="Name" value=${f.name} onInput=${e => setF({ ...f, name: e.target.value })}/>
          <input type="email" placeholder="Email" value=${f.email} onInput=${e => setF({ ...f, email: e.target.value })}/>
          <textarea rows="4" placeholder="Message" value=${f.msg} onInput=${e => setF({ ...f, msg: e.target.value })}></textarea>
          <button onClick=${send} class="glow-btn w-full rounded-full py-3 font-semibold text-white">Send Message</button>
          ${sent && html`<p class="text-sm text-cyan-300">Opening your email app to send this message…</p>`}
        </div>
        <div class="mt-6 space-y-3">${soc.map(([n, v, h, d]) => html`<a key=${n} href=${h} class="ghost-btn flex items-center gap-4 rounded-2xl p-4"><span class="text-violet-300"><${Icon} d=${d}/></span><span class="min-w-0"><span class="block text-xs text-zinc-500">${n}</span><span class="block text-sm truncate">${v}</span></span></a>`)}</div>
      </div>
      <div class=${card + " flex flex-col"} style=${cs}>
        <h3 class="text-xl font-bold mb-4">Comments <span class="mono text-xs text-zinc-500 ml-2">${list.length}</span></h3>
        <div class="space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><input placeholder="Name" value=${c.name} onInput=${e => setC({ ...c, name: e.target.value })}/>
            <div class="flex items-center justify-between rounded-[14px] px-2" style=${{ border: "1px solid var(--line)" }}>${AVATARS.map(a => html`<button key=${a} aria-label=${"Avatar " + a} onClick=${() => setC({ ...c, av: a })} class="w-8 h-8 rounded-full text-lg transition" style=${{ background: c.av === a ? "rgba(139,92,246,.4)" : "transparent" }}>${a}</button>`)}</div></div>
          <textarea rows="2" placeholder="Leave a comment…" value=${c.text} onInput=${e => setC({ ...c, text: e.target.value })}></textarea>
          <button onClick=${post} class="glow-btn rounded-full px-6 py-2.5 text-sm font-semibold text-white">Post Comment</button>
        </div>
        <div class="mt-5 space-y-3 overflow-y-auto pr-1" style=${{ maxHeight: "300px" }}>${list.map((x, i) => html`<div key=${x.d + "-" + i} class="flex gap-3 rounded-2xl p-3" style=${{ background: "rgba(255,255,255,.03)" }}>
          <div class="w-10 h-10 shrink-0 rounded-full grid place-items-center text-lg" style=${{ background: "rgba(139,92,246,.2)" }}>${x.a}</div>
          <div class="min-w-0"><div class="text-sm"><b>${x.n}</b><span class="text-zinc-500 text-xs ml-2">${ago(x.d)}</span></div><p class="text-sm text-zinc-300 break-words">${x.t}</p></div></div>`)}</div>
      </div>
    </div>
  </section>`;
}

function Footer() {
  return html`<footer class="border-t" style=${{ borderColor: "var(--line)" }}><div class="max-w-6xl mx-auto px-5 py-12">
    <div class="flex flex-wrap gap-8 justify-between">
      <div class="max-w-xs"><div class="text-xl font-bold">Mark<span style=${{ color: "var(--acc)" }}>.dev</span></div><p class="mt-2 text-sm text-zinc-400">Building modern web experiences with clean code and interactive UI</p></div>
      <ul class="flex gap-6 text-sm text-zinc-400">${["Home", "About", "Portfolio", "Contact"].map(l => html`<li key=${l}><a class="hover:text-white" href=${"#" + l.toLowerCase()}>${l}</a></li>`)}</ul>
    </div>
    <div class="mt-10 pt-6 border-t flex flex-wrap gap-4 justify-between items-center text-xs text-zinc-500" style=${{ borderColor: "var(--line)" }}><span>© 2026 Korawit Suttihtham. All rights reserved.</span>
      <a href="#home" class="ghost-btn rounded-full px-4 py-2 text-zinc-300">Back to Top ↑</a></div></div></footer>`;
}

function Stub({ id, title, text }) {
  return html`<section id=${id} class="max-w-6xl mx-auto px-5 py-24 border-t" style=${{ borderColor: "var(--line)" }}>
    <h2 class="text-3xl font-bold">${title}</h2><p class="mt-3 text-zinc-400 max-w-xl">${text}</p></section>`;
}

