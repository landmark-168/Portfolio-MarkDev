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

const projectPreviews = {
  smartpos: [
    { title: "Store Dashboard", metrics: [["Today's Sales", "฿24,850", "+12.8%"], ["Orders", "128", "+8 today"], ["Active tables", "18 / 24", "6 available"]], chart: "Sales performance", bars: [42, 58, 48, 76, 62, 88, 70, 96], panel: "Recent orders", rows: [["#2381", "Dine-in", "Preparing"], ["#2380", "Takeaway", "Ready"], ["#2379", "Delivery", "New"], ["#2378", "Dine-in", "Served"]] },
    { title: "Point of Sale", metrics: [["Open orders", "18", "+4 new"], ["Avg. order", "฿485", "This shift"], ["Ready to pay", "06", "2 waiting"]], chart: "Popular menu items", bars: [82, 60, 92, 48, 72, 55, 88, 68], panel: "Current order", rows: [["Pad Thai", "฿120", "× 2"], ["Thai milk tea", "฿65", "× 2"], ["Spring rolls", "฿90", "× 1"], ["Subtotal", "฿460", "THB"]] },
    { title: "Kitchen Display", metrics: [["Waiting", "08", "2 urgent"], ["Preparing", "12", "4 due soon"], ["Ready", "05", "2 min avg."]], chart: "Orders by status", bars: [35, 54, 72, 45, 86, 64, 78, 92], panel: "Kitchen queue", rows: [["#2381 · Table 08", "Mains", "08 min"], ["#2380 · Takeaway", "Drinks", "05 min"], ["#2379 · Table 12", "Mains", "03 min"], ["#2378 · Delivery", "Packed", "Ready"]] }
  ],
  aimatchskills: [
    { title: "Skills Overview", metrics: [["Profiles analyzed", "248", "+18 this week"], ["Top skill", "Design", "+12%"], ["Average match", "82%", "+6.4%"]], chart: "Skills across the cohort", bars: [58, 82, 68, 94, 72, 85, 55, 76], panel: "Top skill areas", rows: [["Problem solving", "92%", "Strong"], ["Communication", "87%", "Strong"], ["Digital literacy", "82%", "Growing"], ["Creativity", "78%", "Growing"]] },
    { title: "Assessment Results", metrics: [["Digital skills", "86 / 100", "Excellent"], ["Creative skills", "78 / 100", "+9 points"], ["Soft skills", "91 / 100", "Excellent"]], chart: "Assessment progress", bars: [40, 62, 76, 68, 88, 73, 96, 84], panel: "Your strengths", rows: [["Critical thinking", "94%", "Top 5%"], ["Teamwork", "91%", "Top 10%"], ["Adaptability", "87%", "Top 15%"], ["Data literacy", "83%", "Top 20%"]] },
    { title: "Talent Insights", metrics: [["Learner profiles", "1,284", "+24 today"], ["Skill pathways", "16", "4 new"], ["Completion rate", "76%", "+8.2%"]], chart: "Learning activity", bars: [48, 65, 53, 76, 68, 91, 82, 98], panel: "Recommended paths", rows: [["Data analytics", "12 skills", "Popular"], ["UX design", "9 skills", "Trending"], ["Web development", "14 skills", "New"], ["AI foundations", "8 skills", "In demand"]] }
  ],
  healthyme: [
    { title: "Wellness Dashboard", metrics: [["Daily energy", "1,840 kcal", "72% of goal"], ["Water", "5 / 8 glasses", "+1 today"], ["Active streak", "12 days", "Keep it up"]], chart: "Weekly activity", bars: [52, 72, 58, 88, 64, 96, 76, 82], panel: "Today's plan", rows: [["Breakfast", "420 kcal", "Completed"], ["Lunch", "610 kcal", "Completed"], ["Afternoon walk", "25 min", "Up next"], ["Water goal", "5 / 8", "In progress"]] },
    { title: "Nutrition Planner", metrics: [["Calories today", "1,240 kcal", "3 meals logged"], ["Protein", "68 g", "82% of goal"], ["Vegetables", "4 servings", "+1 this week"]], chart: "Nutrition balance", bars: [62, 45, 78, 58, 88, 70, 94, 76], panel: "Recent meals", rows: [["Oatmeal bowl", "320 kcal", "Breakfast"], ["Chicken salad", "465 kcal", "Lunch"], ["Greek yogurt", "180 kcal", "Snack"], ["Daily total", "1,240 kcal", "On track"]] },
    { title: "Exercise Programs", metrics: [["Weekly sessions", "4 workouts", "+1 this week"], ["Active time", "2.5 hours", "Great pace"], ["Next session", "Today", "Upper body"]], chart: "Workout consistency", bars: [38, 64, 52, 82, 58, 92, 72, 98], panel: "Suggested workouts", rows: [["Full body strength", "30 min", "Beginner"], ["Morning yoga", "20 min", "All levels"], ["Core essentials", "15 min", "Intermediate"], ["Recovery stretch", "12 min", "Recommended"]] }
  ]
};

const previewNavigation = {
  smartpos: ["Overview", "Orders", "Menu", "Reports"],
  aimatchskills: ["Overview", "Assessments", "Learners", "Insights"],
  healthyme: ["Overview", "Nutrition", "Programs", "Progress"]
};

function createPreviewImage(project, screen, index) {
  if (screen.image) return screen.image;

  const accent = /^#[\da-f]{6}$/i.test(project.accent || "") ? project.accent : "#8B5CF6";
  const safe = value => escapeProjectHtml(SiteUI.t(value));
  const metricCards = screen.metrics.map(([label, value, note], cardIndex) => {
    const x = 216 + cardIndex * 239;
    return `<rect x="${x}" y="132" width="224" height="96" rx="14" fill="#121a2b" stroke="#243047"/>
      <text x="${x + 18}" y="160" fill="#91a0b8" font-size="12">${safe(label)}</text>
      <text x="${x + 18}" y="193" fill="#f3f6fb" font-size="23" font-weight="700">${safe(value)}</text>
      <text x="${x + 18}" y="214" fill="${accent}" font-size="11">${safe(note)}</text>`;
  }).join("");
  const bars = screen.bars.map((height, barIndex) => {
    const x = 244 + barIndex * 51;
    const y = 505 - height * 1.25;
    return `<rect x="${x}" y="${y}" width="30" height="${height * 1.25}" rx="7" fill="${accent}" opacity="${barIndex === screen.bars.length - 1 ? ".95" : ".48"}"/>
      <text x="${x + 15}" y="528" fill="#718096" font-size="9" text-anchor="middle">${["M", "T", "W", "T", "F", "S", "S", "M"][barIndex]}</text>`;
  }).join("");
  const rows = screen.rows.map(([label, value, status], rowIndex) => {
    const y = 346 + rowIndex * 51;
    return `<line x1="728" y1="${y + 17}" x2="915" y2="${y + 17}" stroke="#202a3d"/>
      <text x="728" y="${y}" fill="#dce4ef" font-size="11">${safe(label)}</text>
      <text x="728" y="${y + 14}" fill="#75839b" font-size="9">${safe(value)}</text>
      <text x="915" y="${y}" fill="${rowIndex === 0 ? accent : "#8492a8"}" font-size="9" text-anchor="end">${safe(status)}</text>`;
  }).join("");
  const navigation = previewNavigation[project.id] || ["Overview", "Projects", "Activity", "Settings"];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">
    <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#111a2b"/><stop offset="1" stop-color="#080d17"/></linearGradient><linearGradient id="accent" x2="1"><stop stop-color="${accent}"/><stop offset="1" stop-color="${accent}" stop-opacity=".2"/></linearGradient></defs>
    <rect width="960" height="600" fill="url(#bg)"/>
    <rect width="184" height="600" fill="#0b111e"/>
    <rect x="20" y="24" width="32" height="32" rx="10" fill="${accent}"/>
    <path d="M29 40h14M36 33v14" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <text x="64" y="39" fill="#f4f7fc" font-size="12" font-weight="700">${safe(project.n.toUpperCase())}</text>
    <text x="64" y="54" fill="#75839b" font-size="8">${safe("WORKSPACE")}</text>
    ${navigation.map((item, navIndex) => `<rect x="14" y="${88 + navIndex * 43}" width="156" height="34" rx="9" fill="${navIndex === index % navigation.length ? accent : "transparent"}" opacity="${navIndex === index % navigation.length ? ".2" : "1"}"/>
      <circle cx="32" cy="${105 + navIndex * 43}" r="5" fill="${navIndex === index % navigation.length ? accent : "#526078"}"/>
      <text x="48" y="${109 + navIndex * 43}" fill="${navIndex === index % navigation.length ? "#f5f7fb" : "#8996aa"}" font-size="11">${safe(item)}</text>`).join("")}
    <line x1="18" y1="286" x2="166" y2="286" stroke="#202a3d"/>
    <text x="24" y="313" fill="#617087" font-size="9" letter-spacing="1.5">${safe("YOUR WORKSPACE")}</text>
    <circle cx="34" cy="562" r="15" fill="${accent}" opacity=".28"/>
    <text x="34" y="566" fill="#f4f7fc" font-size="10" text-anchor="middle">M</text>
    <text x="58" y="560" fill="#dce4ef" font-size="10">${safe("Mark")}</text>
    <text x="58" y="574" fill="#718096" font-size="8">${safe("Administrator")}</text>
    <text x="216" y="46" fill="#72819a" font-size="10">${safe("WORKSPACE")}  /  ${safe(project.n.toUpperCase())}</text>
    <text x="216" y="86" fill="#f5f7fb" font-size="25" font-weight="700">${safe(screen.title)}</text>
    <text x="216" y="108" fill="#8794a9" font-size="11">${safe("A quick look at what's happening in your workspace")}</text>
    <rect x="820" y="40" width="112" height="31" rx="9" fill="#151e2f" stroke="#27334a"/>
    <text x="876" y="60" fill="#c5cfdd" font-size="10" text-anchor="middle">${safe("This week  ▾")}</text>
    ${metricCards}
    <rect x="216" y="250" width="476" height="315" rx="15" fill="#101827" stroke="#243047"/>
    <text x="238" y="280" fill="#edf2f8" font-size="13" font-weight="700">${safe(screen.chart)}</text>
    <text x="238" y="299" fill="#718096" font-size="9">${safe("Last 8 days")}</text>
    ${[0, 1, 2, 3].map(line => `<line x1="238" y1="${340 + line * 49}" x2="670" y2="${340 + line * 49}" stroke="#202a3d"/>`).join("")}
    ${bars}
    <rect x="710" y="250" width="222" height="315" rx="15" fill="#101827" stroke="#243047"/>
    <text x="728" y="280" fill="#edf2f8" font-size="13" font-weight="700">${safe(screen.panel)}</text>
    <text x="728" y="299" fill="#718096" font-size="9">${safe("Updated just now")}</text>
    ${rows}
    <text x="216" y="586" fill="#66758c" font-size="8" letter-spacing="1.4">${safe(project.id.toUpperCase())}  ·  ${safe("UI CONCEPT PREVIEW")}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function setupProjectGallery(gallery, project, previews) {
  const slides = [...gallery.querySelectorAll(".project-gallery-slide")];
  const dots = [...gallery.querySelectorAll("[data-gallery-dot]")];
  const caption = gallery.querySelector("[data-gallery-caption]");
  const count = gallery.querySelector("[data-gallery-count]");
  const toggle = gallery.querySelector("[data-gallery-toggle]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let timer = null;
  let manuallyPaused = reducedMotion.matches;
  let activeLanguage = SiteUI.language;
  let isHovered = false;
  let hasFocus = false;
  let swipeStart = null;

  const stop = () => {
    window.clearInterval(timer);
    timer = null;
  };
  const goTo = index => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, dotIndex) => {
      if (dotIndex === activeIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    caption.textContent = slides[activeIndex].dataset.title;
    count.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  };
  const start = () => {
    stop();
    if (!manuallyPaused && !isHovered && !hasFocus && !document.hidden) {
      timer = window.setInterval(() => goTo(activeIndex + 1), 5000);
    }
  };

  slides.forEach((slide, index) => {
    slide.dataset.title = slide.getAttribute("data-title");
    const image = slide.querySelector("img");
    image.addEventListener("error", () => {
      slide.classList.add("image-error");
    }, { once: true });
    dots[index].addEventListener("click", () => {
      goTo(index);
      start();
    });
  });
  gallery.querySelector("[data-gallery-prev]").addEventListener("click", () => {
    goTo(activeIndex - 1);
    start();
  });
  gallery.querySelector("[data-gallery-next]").addEventListener("click", () => {
    goTo(activeIndex + 1);
    start();
  });
  toggle.addEventListener("click", () => {
    manuallyPaused = !manuallyPaused;
    toggle.setAttribute("aria-label", manuallyPaused ? "Play slideshow" : "Pause slideshow");
    toggle.setAttribute("aria-pressed", String(manuallyPaused));
    toggle.textContent = manuallyPaused ? "▶" : "Ⅱ";
    start();
  });
  gallery.addEventListener("mouseenter", () => {
    isHovered = true;
    stop();
  });
  gallery.addEventListener("mouseleave", () => {
    isHovered = false;
    start();
  });
  gallery.addEventListener("focusin", () => {
    hasFocus = true;
    stop();
  });
  gallery.addEventListener("focusout", event => {
    if (!gallery.contains(event.relatedTarget)) {
      hasFocus = false;
      start();
    }
  });
  gallery.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      goTo(activeIndex - 1);
      start();
    } else if (event.key === "ArrowRight") {
      goTo(activeIndex + 1);
      start();
    }
  });
  gallery.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch") swipeStart = event.clientX;
  });
  gallery.addEventListener("pointerup", event => {
    if (swipeStart === null) return;
    const delta = event.clientX - swipeStart;
    swipeStart = null;
    if (Math.abs(delta) > 45) {
      goTo(activeIndex + (delta < 0 ? 1 : -1));
      start();
    }
  });
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  window.addEventListener("sitepreferenceschange", event => {
    if (event.detail.language === activeLanguage) return;
    activeLanguage = event.detail.language;
    slides.forEach((slide, index) => {
      slide.querySelector("img").src = createPreviewImage(project, previews[index], index);
    });
  });

  goTo(0);
  toggle.setAttribute("aria-label", manuallyPaused ? "Play slideshow" : "Pause slideshow");
  toggle.setAttribute("aria-pressed", String(manuallyPaused));
  toggle.textContent = manuallyPaused ? "▶" : "Ⅱ";
  start();
}

if (!project) {
  projectRoot.innerHTML = `<main class="project-page grid place-items-center"><div class="text-center">
    <p class="project-kicker">Project not found</p>
    <h1 class="mt-3 text-4xl font-bold">This project is unavailable.</h1>
    <a href="index.html#portfolio" class="ghost-btn mt-6 inline-block rounded-full px-5 py-2.5">Back to projects</a>
  </div></main>`;
} else {
  const name = escapeProjectHtml(project.n);
  const githubAction = project.github
    ? `<a href="${escapeProjectHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="glow-btn inline-flex rounded-full px-6 py-3 font-semibold text-white">Open GitHub Repository <span class="ml-2" aria-hidden="true">↗</span></a>`
    : `<span class="rounded-full border border-white/10 px-5 py-3 text-sm text-zinc-500" aria-label="GitHub repository link not available">GitHub repository link unavailable</span>`;
  const previews = projectPreviews[project.id] || [];
  document.title = `${project.n} — Project Details`;
  projectRoot.innerHTML = `<main class="project-page">
    <nav class="project-breadcrumb" aria-label="Breadcrumb">
      <a href="index.html#portfolio" class="ghost-btn rounded-full px-4 py-2 text-sm text-zinc-200">← Back</a>
      <a href="index.html#portfolio" class="hover:text-white">Projects</a>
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
      <div class="project-art project-gallery" data-project-gallery role="region" aria-label="${name} project previews" aria-roledescription="carousel" tabindex="0" style="--project-accent:${escapeProjectHtml(project.accent || "#8B5CF6")}">
        <div class="project-gallery-slides">
          ${previews.map((screen, index) => `<div class="project-gallery-slide${index === 0 ? " is-active" : ""}" data-title="${escapeProjectHtml(screen.title)}" aria-hidden="${index !== 0}">
            <img src="${createPreviewImage(project, screen, index)}" alt="${name} ${escapeProjectHtml(screen.title)} preview" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}/>
          </div>`).join("")}
        </div>
        <div class="project-gallery-shade"></div>
        <div class="project-gallery-top"><span>PROJECT PREVIEW</span><span class="project-gallery-mockup">MOCKUP</span></div>
        <div class="project-gallery-bottom">
          <div class="project-gallery-meta"><div><p data-gallery-caption></p><span class="project-gallery-note">Sample UI · replace with your screenshots anytime</span></div><span class="project-gallery-count mono" data-gallery-count></span></div>
          <div class="project-gallery-controls">
            <div class="project-gallery-dots">${previews.map((screen, index) => `<button type="button" class="project-gallery-dot" data-gallery-dot aria-label="Show preview ${index + 1}: ${escapeProjectHtml(screen.title)}" ${index === 0 ? 'aria-current="true"' : ""}></button>`).join("")}</div>
            <div class="project-gallery-buttons">
              <button type="button" data-gallery-toggle class="project-gallery-button" aria-label="Pause slideshow" aria-pressed="false">Ⅱ</button>
              <button type="button" data-gallery-prev class="project-gallery-button" aria-label="Previous preview">‹</button>
              <button type="button" data-gallery-next class="project-gallery-button" aria-label="Next preview">›</button>
            </div>
          </div>
        </div>
      </div>
    </article>
  </main>`;
  document.querySelectorAll("[data-project-gallery]").forEach(gallery => setupProjectGallery(gallery, project, previews));
}
