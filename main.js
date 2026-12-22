const $ = (s) => document.querySelector(s);
const projects = [
  {
    title: "Voice AI for automotive sales training",
    type: "AI systems",
    client: "Eligere Technologies",
    summary:
      "AI avatars play the customer so sales teams can rehearse a pitch before meeting a buyer.",
    sections: [
      [
        "Practice through conversation",
        "I’m building a training platform where salespeople speak with AI customers and revisit skills they need to improve. My work connects FastAPI services to a React Native progressive web app, with notifications through WhatsApp, mobile apps and email.",
      ],
      [
        "Voice on weak connections",
        "In a live conversation, even a good response fails if the listener misses a word. I tuned audio sample rates to keep speech intelligible on 2G and 3G connections.",
      ],
      [
        "Testing the whole interaction",
        "Across my voice AI work, I’ve integrated speech providers and language models using Pipecat, built plugins to retrieve client data and developed automated evaluations to catch failures before release.",
      ],
    ],
    stack: "Python · Pipecat · FastAPI · React Native · WebSockets",
  },
  {
    title: "Early defect prediction for steel castings",
    type: "Research",
    client: "Independent consulting",
    summary:
      "A two-stage warning system designed to flag casting risks before costly production steps.",
    sections: [
      [
        "Shree Hans Alloys Ltd · June – August 2026",
        "By final inspection, the foundry had already paid for melting, pouring, heat treatment and finishing. I analyzed operator interviews in Hindi and Hinglish and reviewed five foundry studies to identify earlier opportunities to intervene.",
      ],
      [
        "Two decisions on the shop floor",
        "Before moulding, the proposed system checks AutoCAST-X simulations for design risks. Before pouring, it checks sand lab data and readings from a 27-channel spectrometer for process risks.",
      ],
      [
        "A target engineers can evaluate",
        "I proposed gradient-boosted trees with SHAP explanations. The design targets at least 85% precision for red alerts, with engineers retaining the final decision. This target still needs pilot validation.",
      ],
      [
        "From research to pilot",
        "I delivered a process dossier, proposal and technical design. The roadmap starts with structured defect logging and places a pilot 9–12 months later.",
      ],
    ],
    links: [
      ["Chen & Kaufmann (2022)", "https://doi.org/10.3390/met12010001"],
      [
        "Rai & Ganguly (2021) · PDF",
        "https://www.ripublication.com/adsa21/v16n2p87.pdf",
      ],
      ["Shree Hans Alloys", "https://www.hansalloys.com/"],
    ],
    stack: "Manufacturing analytics · Machine learning · SHAP · AI strategy",
  },
  {
    title: "Enterprise agent orchestration",
    type: "AI systems",
    client: "Eligere Technologies",
    summary:
      "A workflow platform connecting open-source and proprietary language models to client systems.",
    sections: [
      [
        "Connecting models and tools",
        "I built enterprise agent harnesses with LangChain and LangGraph, alongside orchestration infrastructure for workflows using different LLM providers. I also created custom plugins so voice agents could look up information in client applications.",
      ],
      [
        "Keeping data under client control",
        "I worked on deployments that keep data on client infrastructure and implemented guardrails to support HIPAA and SOC 2 requirements.",
      ],
      [
        "Evaluating agent behavior",
        "I used Langfuse for tracing, observability and evaluations, and built automated testing frameworks to debug agent workflows before release.",
      ],
    ],
    stack:
      "LangChain · LangGraph · Langfuse · Agent orchestration · Evaluations",
  },
  {
    title: "Scaling B2B email outreach",
    type: "Full-stack",
    client: "FunnL",
    summary:
      "Automated scheduling increased daily email volume from 120,000 to 300,000 without adding staff.",
    sections: [
      [
        "2.5× daily volume",
        "I added automatic scheduling to FunnL’s mailing infrastructure so the team could handle more outbound campaigns with existing staffing.",
      ],
      [
        "Reducing support work",
        "I built analytics and data management features that reduced customer support workload by over 35%. I also developed a Chrome extension to capture LinkedIn prospect data in one click.",
      ],
    ],
    links: [["Visit FunnL", "https://funnl.ai/"]],
    stack: "Vue.js · Laravel · PHP · MySQL · Chrome Extensions",
  },
];

const dialog = $("#project");
const cards = $("#cards");
const contributions = [
  { name: "Remotion", description: "Video creation with React", pulls: [["Rendering completion sound", "3315"], ["Watch static files", "3107"], ["Static files documentation", "3082"]], repo: "remotion-dev/remotion" },
  { name: "Agenta", description: "LLM evaluation and experimentation", pulls: [["Edit custom code evaluations", "718"], ["AI critique visibility", "628"], ["Code evaluation view", "619"], ["Similarity threshold state", "614"]], repo: "Agenta-AI/agenta" },
  { name: "Twenty", description: "Open-source CRM", pulls: [["Favourite button styling", "2128"]], repo: "twentyhq/twenty" },
];
const ossProjects = $("#oss-projects");
contributions.forEach(({ name, description, pulls, repo }) => {
  const card = document.createElement("article");
  card.className = "oss-card";
  card.innerHTML = `<div class="oss-card-top"><h3>${name}</h3><span>${pulls.length} merged ${pulls.length === 1 ? "PR" : "PRs"}</span></div><p>${description}</p><ul>${pulls.map(([title, number]) => `<li><a href="https://github.com/${repo}/pull/${number}" target="_blank" rel="noopener noreferrer">${title} <span aria-hidden="true">↗</span></a></li>`).join("")}</ul>`;
  ossProjects.append(card);
});
const drawArt = (canvas, i) => {
  canvas.width = 1280;
  canvas.height = 700;
  const ctx = canvas.getContext("2d");
  const { PI, cos, sin, exp } = Math;
  if (i === 0) {
    const bg = ctx.createRadialGradient(670, 320, 5, 670, 320, 750);
    bg.addColorStop(0, "#281071");
    bg.addColorStop(1, "#08091e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1280, 700);
    for (let j = 0; j < 100; j++) {
      ctx.fillStyle =
        "hsla(" +
        (265 - j * 0.62) +
        ",100%," +
        (65 + 22 * sin(j / 16)) +
        "%," +
        (0.44 + 0.35 * cos(j * 0.09)) +
        ")";
      for (let x = -5; x < 1290; x += 5) {
        const t = x / 1280;
        const y =
          330 +
          (j - 50) * 2.3 +
          sin(12 * t + j * 0.021) * 180 * exp(-9 * (t - 0.49) ** 2) +
          cos(14 * t - j * 0.024) * 104;
        ctx.beginPath();
        ctx.arc(x, y, 1.65, 0, 2 * PI);
        ctx.fill();
      }
    }
  } else if (i === 2) {
    ctx.fillStyle = "#dfe7ff";
    ctx.fillRect(0, 0, 1280, 700);
    ctx.translate(640, 350);
    ctx.rotate(-0.32);
    ctx.strokeStyle = "#1b39da";
    ctx.lineWidth = 2.5;
    for (let j = 0; j < 84; j++) {
      const a = (j * PI) / 42;
      ctx.beginPath();
      ctx.ellipse(cos(a) * 280, sin(a) * 104, 210, 111, a * 0.5, 0, 2 * PI);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = "#162e29";
    ctx.fillRect(0, 0, 1280, 700);
    for (let k = 0; k < 20; k++) {
      const h = 88 + Math.pow(k, 1.7) * 3.4;
      ctx.fillStyle = "hsl(" + (165 - k * 3) + ",78%," + (32 + k * 2) + "%)";
      ctx.fillRect(112 + k * 53, 610 - h, 36, h);
    }
    ctx.fillStyle = "#f8ffdf";
    ctx.font = "bold 170px Helvetica,Arial";
    ctx.fillText("2.5×", 110, 232);
  }
};
projects.forEach((p, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.setAttribute("aria-haspopup", "dialog");
  const visual =
    i === 1
      ? '<img src="assets/foundry.webp" loading="lazy" alt="Illustration of molten steel pouring into a mould">'
      : '<canvas aria-hidden="true"></canvas>';
  card.innerHTML = `<span class="visual">${visual}<span class="launch"><svg><use href="#arrow"/></svg></span></span>
  <span class="meta">${p.type} &nbsp; / &nbsp; ${p.client}</span><span class="title">${p.title}</span><span class="summary">${p.summary}</span>`;
  cards.append(card);
  if (i !== 1) drawArt(card.querySelector("canvas"), i);
  card.onclick = () => {
    dialog.querySelector("article").innerHTML =
      `<div class="meta">${p.client}</div><h2 id="caseTitle">${p.title}</h2>
    ${p.sections.map(([title, body]) => `<h3>${title}</h3><p>${body}</p>`).join("")}
    <div class="stack">${p.stack}</div>
    ${(p.links || []).map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`).join("")}`;
    dialog.showModal();
    dialog.scrollTop = 0;
  };
});
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
const filters = [...document.querySelectorAll(".filters button")];
filters.forEach(
  (filter) =>
    (filter.onclick = () => {
      filters.forEach((f) =>
        f.setAttribute("aria-pressed", String(f === filter)),
      );
      projects.forEach(
        (p, i) =>
          (cards.children[i].hidden =
            filter !== filters[0] && p.type !== filter.textContent),
      );
    }),
);
$("#year").textContent = new Date().getFullYear();
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});
function tick() {
  $("time").textContent = " / " + clock.format(new Date()) + " IST";
}
tick();
setInterval(tick, 15000);

// Mozart — Eine kleine Nachtmusik, II. Romance.
const sound = $("#sound"),
  wave = $(".signal");
let frame;
const music = new Audio();
music.preload = "none";
music.loop = true;
music.volume = 0.55;
music.src = "assets/mozart-romance.mp3";
function drawWave(t = 0) {
  let path = "";
  for (let x = 0; x <= 600; x += 4) {
    const a = Math.min(x, 600 - x);
    const h =
      1.2 +
      Math.min(1, a / 26) *
        (7 + 70 * Math.exp(-(((a - 90) / 43) ** 2))) *
        (0.2 +
          0.8 * Math.abs(Math.sin(a * 0.11 + t) * Math.cos(a * 0.026 - t)));
    path += "M" + x + " " + (110 - h).toFixed(1) + "v" + (2 * h).toFixed(1);
  }
  wave.innerHTML =
    '<path d="' +
    path +
    '" stroke="currentColor" stroke-width="1.55" fill="none"/>';
}
drawWave();
function animate(t) {
  drawWave(t * 0.001);
  frame = requestAnimationFrame(animate);
}
function showPlayback(on) {
  sound.setAttribute("aria-pressed", String(on));
  sound.querySelector("span").textContent = on ? "Pause Mozart" : "Play Mozart";
  cancelAnimationFrame(frame);
  if (on && !matchMedia("(prefers-reduced-motion: reduce)").matches) animate(0);
  else drawWave();
}
sound.onclick = () => {
  if (music.paused) {
    showPlayback(true);
    music.play().catch((error) => {
      if (error.name !== "AbortError") showPlayback(false);
    });
  } else {
    music.pause();
    showPlayback(false);
  }
};
music.onpause = () => {
  if (music.paused) showPlayback(false);
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) music.pause();
});

const portfolioTitle = document.title;
function switchView() {
  const tab = location.hash.slice(1);
  const collection = tab === "apps" || tab === "reading";
  $("#portfolio-content").hidden = collection;
  $("#puppy").hidden = collection;
  for (const panel of document.querySelectorAll("[data-view]")) {
    panel.hidden = panel.dataset.view !== tab;
  }
  for (const link of document.querySelectorAll("#nav a")) {
    if (link.hash === location.hash) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.title = collection
    ? $("#nav [aria-current]").textContent + " — Kirtiraj Jain"
    : portfolioTitle;
  if (collection) window.scrollTo({ top: 0, behavior: "instant" });
  else if (tab)
    document.getElementById(tab)?.scrollIntoView({ behavior: "instant" });
}
window.addEventListener("hashchange", switchView);
switchView();

const socialToggle = $("#social-toggle");
const socialDock = $(".social-dock");
document.body.append(socialDock);
function closeSocials() {
  socialToggle.setAttribute("aria-expanded", "false");
}
socialToggle.onclick = () => {
  socialToggle.setAttribute(
    "aria-expanded",
    String(socialToggle.getAttribute("aria-expanded") !== "true"),
  );
};
socialDock.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") socialToggle.setAttribute("aria-expanded", "true");
});
socialDock.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "mouse") closeSocials();
});
document.addEventListener("click", (event) => {
  if (!socialDock.contains(event.target)) closeSocials();
});
document.addEventListener("focusin", (event) => {
  if (!socialDock.contains(event.target)) closeSocials();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    socialToggle.getAttribute("aria-expanded") === "true"
  ) {
    closeSocials();
    socialToggle.focus();
  }
});
window.addEventListener("hashchange", closeSocials);
