// The pup walks on existing dividers without changing the page layout.
(() => {
  const pup = document.querySelector("#puppy");
  const nap = document.querySelector("#nap");
  const callout = pup.querySelector(".invite");
  const canvas = pup.querySelector("canvas");
  const render = puppyRenderer(canvas);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const rails = [...document.querySelectorAll("main .block,footer")];
  const key = "portfolio-puppy-rest";
  try {
    nap.checked = localStorage.getItem(key) === "yes";
  } catch {}

  let x, y, min, max, width, height, perched;
  let facing = -1,
    gait = 0,
    walking = false,
    target;
  let next,
    inviteUntil,
    hopAt,
    last = 0,
    timer,
    frame;
  const prompts = [
    "Play with me?",
    "Psst… tap me!",
    "One quick game?",
    "Catch a star?",
  ];
  let phrase = 0;
  function draw(t, active, attention) {
    const step = walking ? Math.floor(gait / 4) % 4 : 0;
    const lift = active
      ? Math.round(
          4 * Math.sin(Math.PI * Math.max(0, Math.min(1, (t - hopAt) / 360))),
        )
      : 0;
    render(t, active, attention, facing, step, lift);
  }

  function layout() {
    width = pup.offsetWidth;
    height = pup.offsetHeight;
    const view = document.documentElement.clientWidth;
    const first = rails[0].getBoundingClientRect();
    const bottom = innerHeight - 12;
    const line = rails
      .map((el) => el.getBoundingClientRect().top)
      .find((top) => top >= Math.min(225, innerHeight * 0.42) && top <= bottom);
    const atHero = line === first.top;
    perched = line === undefined;
    const prevMin = min,
      prevMax = max;
    min = Math.max(22, first.left);
    max = view - min - width;
    if (atHero) {
      // Keep the voice toggle and portrait clear.
      max = Math.min(max, view * (view <= 740 ? 0.63 : 0.58) - width);
    } else if (perched) {
      // Between sections, wait near the edge instead of crossing text or links.
      min = max = view - width - 20;
      if (first.top > bottom && view <= 740) min = max = 20;
    }
    max = Math.max(min, max);
    y = Math.round((line ?? bottom) - height);
    if (
      perched &&
      document.querySelector("footer").getBoundingClientRect().top < bottom
    )
      y -= 72;
    if (x === undefined || prevMin === prevMax || min === max) {
      x = min + (max - min) * (view <= 740 ? 0.18 : 0.76);
      walking = false;
    }
    x = Math.max(min, Math.min(max, x));
    if (walking) target = Math.max(min, Math.min(max, target));
    place();
  }
  function place() {
    pup.style.transform = "translate3d(" + Math.round(x) + "px," + y + "px,0)";
  }
  function invite(t) {
    callout.textContent = prompts[phrase++ % prompts.length];
    hopAt = t;
    inviteUntil = t + 3100;
    next = t + 4200;
  }
  function update(t) {
    const dt = Math.min(80, t - last);
    last = t;
    const held = pup.matches(":hover,:focus-visible,:active");
    const active = !nap.checked && !reduce.matches;
    if (!active || held) {
      walking = false;
      next = t + 2200;
    } else if (t >= next && !walking) {
      if (max - min > 30) {
        const part = (x - min) / (max - min);
        target =
          min +
          (max - min) *
            (part > 0.5
              ? 0.06 + Math.random() * 0.25
              : 0.69 + Math.random() * 0.25);
        facing = target > x ? 1 : -1;
        walking = true;
      } else invite(t);
    }
    if (walking) {
      const move = Math.min(Math.abs(target - x), dt * 0.088);
      x += move * facing;
      gait += move;
      place();
      if (Math.abs(target - x) < 1) {
        walking = false;
        facing = x > innerWidth * 0.5 ? -1 : 1;
        invite(t);
      }
    }
    const calling = active && t < inviteUntil && !walking;
    pup.classList.toggle("calling", calling);
    draw(t, active, held || calling);
    if (active)
      timer = setTimeout(
        () => {
          frame = requestAnimationFrame(update);
        },
        walking || held || t - hopAt < 400 ? 32 : 95,
      );
  }
  function resume() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    if (
      pup.hidden ||
      document.hidden ||
      document.querySelector("dialog[open],nav.open")
    )
      return;
    walking = false;
    const now = performance.now();
    next = now + 3500;
    inviteUntil = 0;
    hopAt = now - 500;
    layout();
    update(now);
  }
  nap.addEventListener("change", () => {
    try {
      localStorage.setItem(key, nap.checked ? "yes" : "no");
    } catch {}
    resume();
  });
  let pending = false;
  function reposition() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      layout();
    });
  }
  window.addEventListener("scroll", reposition, { passive: true });
  window.addEventListener("resize", reposition);
  new ResizeObserver(reposition).observe(document.body);
  const watch = new MutationObserver(resume);
  document.querySelectorAll("dialog,nav").forEach((el) =>
    watch.observe(el, {
      attributes: true,
      attributeFilter: ["open", "class"],
    }),
  );
  document.addEventListener("visibilitychange", resume);
  watch.observe(pup, { attributes: true, attributeFilter: ["hidden"] });
  reduce.addEventListener("change", resume);
  pup.hidden = document.querySelector("#portfolio-content").hidden;
  resume();
  invite(performance.now() - 400);
  pup.classList.toggle("calling", !nap.checked && !reduce.matches);
})();
