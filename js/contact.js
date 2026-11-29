const CONTACT_EMAIL = "korawitsutthitham1@gmail.com";
const gmailComposeUrl = (subject = "", body = "") => {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: CONTACT_EMAIL });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
};

function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const [feedback, setFeedback] = useState(null);
  const send = e => {
    e.preventDefault();
    const name = f.name.trim();
    const email = f.email.trim();
    const message = f.msg.trim();
    if (!name || !email || !message) {
      setFeedback({ type: "error", message: "Please complete all fields before sending." });
      return;
    }
    const gmailTab = window.open("about:blank", "_blank");
    if (!gmailTab) {
      setFeedback({ type: "error", message: "Gmail could not open because pop-ups are blocked. Allow pop-ups and try again." });
      return;
    }
    gmailTab.opener = null;
    gmailTab.location.href = gmailComposeUrl(
      "Portfolio message from " + name,
      message + "\n\n---\nName: " + name + "\nEmail: " + email
    );
    setFeedback({ type: "success", message: "Gmail opened with your message ready. Review it and click Send." });
  };
  const GITHUB_USERNAME = "";
  const soc = [["GitHub", "github.com" + GITHUB_USERNAME, "https://github.com/landmark-168" + GITHUB_USERNAME, GH], ["Email", "korawitsutthitham1@gmail.com", "email:korawitsutthitham1@gmail.com", MAIL], ["Phone", "093-386-4486", "tel:0933864486", "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"]];
  return html`<section id="contact" class="max-w-6xl mx-auto px-5 py-24 border-t" style=${{ borderColor: "var(--line)" }}>
    <${Head} tag="GET IN TOUCH" title="Contact"/>
    <p class="mx-auto -mt-5 mb-10 max-w-xl text-center leading-relaxed text-zinc-400">Have a project in mind or just want to say hello? I’d love to hear from you.</p>
    <div class="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
      <${FadeUp} className="h-full min-w-0" delay=${0.1}><div class=${card + " contact-panel h-full"} style=${cs}>
        <h3 class="mb-6 text-xl font-bold">Send me a message</h3>
        <form onSubmit=${send} class="space-y-4">
          <div class="grid gap-4 sm:grid-cols-2">
            <input aria-label="Name" name="name" placeholder="Name" required value=${f.name} onInput=${e => { setF({ ...f, name: e.target.value }); setFeedback(null); }}/>
            <input aria-label="Email" name="email" type="email" placeholder="Email" required value=${f.email} onInput=${e => { setF({ ...f, email: e.target.value }); setFeedback(null); }}/>
          </div>
          <textarea aria-label="Message" name="message" rows="5" placeholder="Tell me a little about what you have in mind…" required value=${f.msg} onInput=${e => { setF({ ...f, msg: e.target.value }); setFeedback(null); }}></textarea>
          <button type="submit" class="glow-btn w-full rounded-full py-3.5 font-semibold text-white">Send Message <span aria-hidden="true">→</span></button>
          ${feedback && html`<p role="status" aria-live="polite" class=${"rounded-xl border px-4 py-3 text-sm " + (feedback.type === "error" ? "text-rose-400" : "text-cyan-300")} style=${{ borderColor: "var(--line)", background: "var(--surface-overlay)" }}>${feedback.message}</p>`}
        </form>
      </div><//>
      <${FadeUp} className="h-full min-w-0" delay=${0.2}><aside class=${card + " contact-panel h-full flex flex-col"} style=${cs}>
        <div>
          <div class="mono text-xs tracking-widest text-violet-300 uppercase">Contact details</div>
          <h3 class="mt-2 text-2xl font-bold">Let’s connect</h3>
          <p class="mt-3 leading-relaxed text-zinc-400">The best way to reach me is by email. You can also find me on GitHub or give me a call.</p>
        </div>
        <div class="mt-7 space-y-3">${soc.map(([n, v, h, d]) => html`<a key=${n} href=${n === "Email" ? gmailComposeUrl() : h} target=${n === "Email" ? "_blank" : undefined} rel=${n === "Email" ? "noopener noreferrer" : undefined} class="ghost-btn flex items-center gap-4 rounded-2xl p-4"><span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-violet-300" style=${{ background: "rgba(139,92,246,.12)" }}><${Icon} d=${d}/></span><span class="min-w-0"><span class="block text-xs text-zinc-500">${n}</span><span class="block truncate text-sm font-medium">${v}</span></span><span class="ml-auto text-zinc-500" aria-hidden="true">↗</span></a>`)}</div>
        <div class="mt-auto pt-7">
          <div class="flex items-center gap-2 text-sm text-zinc-300"><span class="h-2 w-2 rounded-full bg-emerald-400"></span>Open to new opportunities</div>
        </div>
      </aside><//>
    </div>
  </section>`;
}

function Footer() {
  return html`<footer class="border-t" style=${{ borderColor: "var(--line)" }}><div class="max-w-6xl mx-auto px-5 py-12">
    <div class="flex flex-wrap gap-8 justify-between">
      <div class="max-w-xs"><div class="text-xl font-bold">Mark<span style=${{ color: "var(--acc)" }}>.dev</span></div><p class="mt-2 text-sm text-zinc-400">Building modern web experiences with clean code and interactive UI</p></div>
      <ul class="flex gap-6 text-sm text-zinc-400">${["Home", "About", "Portfolio", "Contact"].map(l => html`<li key=${l}><a class="hover:text-white" href=${"#" + l.toLowerCase()}>${l}</a></li>`)}</ul>
    </div>
    <div class="mt-10 pt-6 border-t flex flex-wrap gap-4 justify-between items-center text-xs text-zinc-500" style=${{ borderColor: "var(--line)" }}><span>© 2026 Korawit Sutthitham. All rights reserved.</span>
      <a href="#home" class="ghost-btn rounded-full px-4 py-2 text-zinc-300">Back to Top ↑</a></div></div></footer>`;
}

function Stub({ id, title, text }) {
  return html`<section id=${id} class="max-w-6xl mx-auto px-5 py-24 border-t" style=${{ borderColor: "var(--line)" }}>
    <h2 class="text-3xl font-bold">${title}</h2><p class="mt-3 text-zinc-400 max-w-xl">${text}</p></section>`;
}

