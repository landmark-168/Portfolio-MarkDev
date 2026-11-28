const projectRoot = document.getElementById("project-root");
const projectId = new URLSearchParams(window.location.search).get("id");
const project = PROJECTS.find(item => item.id === projectId);
const escapeProjectHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[char]);

if (!project) {
  projectRoot.innerHTML = `<main class="project-page grid place-items-center"><div class="text-center">
    <p class="project-kicker">Project not found</p>
    <h1 class="mt-3 text-4xl font-bold">This project is unavailable.</h1>
    <a href="MarkDev.html#portfolio" class="ghost-btn mt-6 inline-block rounded-full px-5 py-2.5">Back to projects</a>
  </div></main>`;
} else {
  const name = escapeProjectHtml(project.n);
  const githubAction = project.github
    ? `<a href="${escapeProjectHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="glow-btn inline-flex rounded-full px-6 py-3 font-semibold text-white">Open GitHub Repository <span class="ml-2" aria-hidden="true">↗</span></a>`
    : `<span class="rounded-full border border-white/10 px-5 py-3 text-sm text-zinc-500" aria-label="GitHub repository link not available">GitHub repository link unavailable</span>`;
  document.title = `${project.n} — Project Details`;
  projectRoot.innerHTML = `<main class="project-page">
    <nav class="project-breadcrumb" aria-label="Breadcrumb">
      <a href="MarkDev.html#portfolio" class="ghost-btn rounded-full px-4 py-2 text-sm text-zinc-200">← Back</a>
      <a href="MarkDev.html#portfolio" class="hover:text-white">Projects</a>
      <span aria-hidden="true">›</span>
      <span class="text-zinc-200">${name}</span>
    </nav>
    <article class="project-detail">
      <div>
        <p class="project-kicker">Project Details</p>
        <h1 class="project-heading grad mt-4 font-bold">${name}</h1>
        <p class="project-description mt-6">${escapeProjectHtml(project.summary)}</p>
        <h2 class="mt-8 flex items-center gap-2 text-lg font-bold"><span class="text-cyan-300" aria-hidden="true">⌘</span> Key Features</h2>
        <ul class="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300">${project.f.map(feature => `<li class="flex gap-3"><span class="text-cyan-300" aria-hidden="true">•</span><span>${escapeProjectHtml(feature)}</span></li>`).join("")}</ul>
        <h2 class="mt-8 text-lg font-bold">Technologies Used</h2>
        <div class="mt-3 flex flex-wrap gap-2">${project.t.map(technology => `<span class="project-tag rounded-xl px-3 py-2 text-xs font-semibold">${escapeProjectHtml(technology)}</span>`).join("")}</div>
        <div class="mt-8 flex flex-wrap gap-3">${githubAction}</div>
      </div>
      <div class="project-art" style="--project-accent:${escapeProjectHtml(project.accent || "#8B5CF6")}" aria-label="${name} project cover">
        <div class="relative z-10 flex h-full min-h-[310px] flex-col justify-between">
          <span class="project-kicker">MARKDEV · SELECTED WORK</span>
          <div><div class="project-art-mark">${escapeProjectHtml(project.mark)}</div><p class="mt-3 text-lg font-semibold text-zinc-200">${name}</p></div>
          <span class="mono text-xs tracking-widest text-zinc-500">PROJECT / ${escapeProjectHtml(project.id.toUpperCase())}</span>
        </div>
      </div>
    </article>
  </main>`;
}
