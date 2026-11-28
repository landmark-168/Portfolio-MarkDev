function About() {
  const stats = [["2+", "Projects Built"], ["2+", "Certificates & Achievements"], ["100%", "Co-op Ready"]];
  const activities = [
    ["Digitech Hack the Research", "2026", "Selected by SEDA • 3-Day Hackathon"],
    ["Next-Gen Project Leader", "2025", "Leadership & Project Management Program"]
  ];
  return html`<section id="about" class="max-w-6xl mx-auto px-5 py-24">
    <${Head} tag=" " title="About Me"/>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class=${card + " md:col-span-3"} style=${cs}>
        <div class="flex items-center gap-4"><img src="assets/profile-photo.jpg" alt="Korawit Suttihtham profile photo" class="w-14 h-14 rounded-2xl object-cover object-[center_30%]"/>
          <div><div class="text-xl font-bold">Korawit Suttihtham (Mark)</div><div class="text-sm text-zinc-400">3rd-year Digital Technology · Suranaree University of Technology</div></div></div>
        <p class="mt-6 text-zinc-300 leading-relaxed">I combine clean code, UI/UX design and modern web technologies to build intuitive, impactful web applications. My toolkit centers on React, Node.js, Tailwind CSS and Supabase — and I love shipping things people actually enjoy using.</p>
        <a href="#portfolio" class="glow-btn inline-block mt-6 rounded-full px-6 py-2.5 text-sm font-semibold text-white">View Projects</a>
      </div>
      <div class="md:col-span-3 grid grid-cols-3 gap-4">
        ${stats.map(([n, l], index) => html`<${FadeUp} key=${l} className="h-full" delay=${(index + 1) / 10}><div class="h-full rounded-3xl border p-3 sm:p-5 min-w-0" style=${cs}><div class="grad text-2xl sm:text-3xl md:text-4xl font-bold">${n}</div><div class="mt-1 text-[11px] sm:text-xs md:text-sm text-zinc-400">${l}</div></div><//>`)}
      </div>
      <div class=${card + " md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8"} style=${cs}>
        <div><h3 class="mono text-xs uppercase tracking-widest text-cyan-300 mb-4">Education</h3>
          ${[["Suranaree University of Technology", "2024 – Present", "SUT"], ["Nongkipittayakom School", "2018 – 2023", "NKP"]].map(([a, b, c]) => html`<div key=${a} class="mb-4 flex items-center gap-4 pl-4 border-l-2" style=${{ borderColor: "var(--acc)" }}><${Logo} id=${c} name=${a}/><div><div class="font-semibold">${a}</div><div class="text-sm text-zinc-400">${b}</div></div></div>`)}</div>
        <div><h3 class="mono text-xs uppercase tracking-widest text-cyan-300 mb-4">Activities</h3>
          ${activities.map(([name, year, subtitle]) => html`<div key=${name} class="mb-3 pl-4 border-l-2" style=${{ borderColor: "var(--acc2)" }}><div class="flex items-baseline justify-between gap-3"><div class="font-semibold">${name}</div><span class="mono text-xs text-zinc-500">${year}</span></div><div class="mt-1 text-xs text-zinc-400">${subtitle}</div></div>`)}</div>
      </div>
    </div>
  </section>`;
}

