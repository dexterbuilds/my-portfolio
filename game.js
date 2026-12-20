// Pup Catch runs inside its own dialog and shares no state with the portfolio.
(() => {
  const game = document.querySelector("#game");
  const get = (selector) => game.querySelector(selector);
  const canvas = get("canvas");
  const ctx = canvas.getContext("2d");
  const start = get("#start");
  const pause = get("#pause");
  const left = get('[data-move="-1"]');
  const right = get('[data-move="1"]');
  const duration = 20;
  const storageKey = "kirtiraj-pup-catch-best";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let state = "ready",
    frame,
    previous,
    remaining,
    spawnTime,
    points,
    best = 0;
  let dogX, falling, feedback, target, held, direction, steps;
  try {
    const saved = Number(localStorage.getItem(storageKey));
    if (Number.isSafeInteger(saved) && saved > 0) best = saved;
  } catch {
    /* Game works in browsers that block local storage. */
  }
  const images = {};
  for (const name of ["star", "bug"]) {
    const image = new Image();
    images[name] = image;
    image.onload = () => {
      if (game.open) draw();
    };
    image.src = "assets/" + name + ".svg";
  }
  ctx.imageSmoothingEnabled = false;

  function box(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function scenery() {
    box(0, 0, 480, 300, "#cfece8");
    for (const [x, y] of [
      [30, 44],
      [340, 30],
      [211, 100],
      [410, 116],
    ]) {
      box(x, y, 78, 10, "#f9fff9");
      box(x + 12, y - 8, 48, 8, "#f9fff9");
      box(x + 20, y - 16, 24, 8, "#f9fff9");
      box(x + 8, y + 10, 62, 4, "#bde4e2");
    }
    for (let x = 0; x < 480; x += 6) {
      const ridge =
        6 * Math.floor(28 + 4 * Math.cos(x / 50) + 3 * Math.sin(x / 24));
      const hill =
        6 * Math.floor(35 + 3 * Math.sin(x / 57) + 2 * Math.cos(x / 23));
      box(x, ridge, 6, 280 - ridge, "#a4d6be");
      box(x, hill, 6, 280 - hill, "#7fb89b");
      const bush = 6 * Math.floor(42 + Math.sin(x / 14) + Math.cos(x / 6));
      box(x, bush, 6, 280 - bush, "#518d6b");
    }
    box(0, 278, 480, 22, "#79462b");
    box(0, 278, 480, 10, "#427044");
    box(0, 278, 480, 6, "#a6d758");
    for (let x = 10; x < 480; x += 32) {
      box(x, 288, 10, 4, "#b66f3a");
      box(x + 12, 293, 8, 4, "#613e2c");
      box(x, 268, 3, 10, "#9fcb6c");
      box(x - 3, 265, 9, 5, x % 64 === 10 ? "#fff4ae" : "#ffb184");
    }
  }
  const sprite = document.createElement("canvas");
  sprite.width = 40;
  sprite.height = 30;
  const render = puppyRenderer(sprite);
  function drawPup() {
    const step = reduce.matches ? 0 : Math.floor(steps * 2) % 4;
    render(
      (duration - remaining) * 1000,
      !reduce.matches,
      false,
      direction,
      step,
    );
    ctx.drawImage(sprite, Math.round(dogX) - 40, 218, 80, 60);
  }
  function draw() {
    scenery();
    if (state === "ready" || state === "over") {
      for (const [x, y] of [
        [42, 100],
        [391, 58],
        [363, 180],
        [81, 191],
      ]) {
        if (images.star.naturalWidth) ctx.drawImage(images.star, x, y, 30, 28);
      }
    }
    for (const item of falling) {
      const sprite = images[item.name];
      if (sprite.naturalWidth)
        ctx.drawImage(
          sprite,
          Math.round(item.x) - 15,
          Math.round(item.y) - 14,
          30,
          28,
        );
    }
    drawPup();
    for (const f of feedback) {
      ctx.font = "bold 20px monospace";
      ctx.fillStyle = f.label === "+1" ? "#164c36" : "#922e20";
      ctx.fillText(
        f.label,
        Math.round(f.x) - 11,
        195 + (reduce.matches ? 0 : Math.round(f.life * 42)),
      );
    }
  }

  function controls(active) {
    pause.disabled = left.disabled = right.disabled = !active;
    get(".overlay").hidden = active;
    held = 0;
    target = null;
  }
  function reset() {
    dogX = 240;
    direction = 1;
    steps = points = spawnTime = 0;
    remaining = duration;
    falling = [];
    feedback = [];
    get("#time").textContent = duration;
    get("#points").textContent = 0;
    get("#best").textContent = best;
  }
  function open() {
    state = "ready";
    reset();
    controls(false);
    get("#status").textContent = "Catch the stars!";
    start.textContent = "Start game";
    game.showModal();
    draw();
    start.focus({ preventScroll: true });
  }
  function suspend() {
    if (state !== "playing") return;
    state = "paused";
    cancelAnimationFrame(frame);
    controls(false);
    get("#status").textContent = "Game paused";
    start.textContent = "Resume";
    start.focus({ preventScroll: true });
  }
  function finish() {
    state = "over";
    controls(false);
    const record = points > best;
    if (record) {
      best = points;
      get("#best").textContent = best;
      try {
        localStorage.setItem(storageKey, String(best));
      } catch {}
    }
    get("#status").textContent = (record ? "New best! " : "Score ") + points;
    start.textContent = "Play again";
    falling = [];
    feedback = [];
    draw();
    start.focus({ preventScroll: true });
  }
  function update(dt) {
    const before = dogX;
    if (held) dogX += held * dt * 410;
    else if (target !== null)
      dogX += Math.max(-500 * dt, Math.min(500 * dt, target - dogX));
    dogX = Math.min(442, Math.max(38, dogX));
    if (Math.abs(dogX - before) > 0.1) {
      direction = Math.sign(dogX - before);
      steps += Math.abs(dogX - before) * 0.09;
    }
    spawnTime -= dt;
    if (spawnTime <= 0) {
      const elapsed = duration - remaining;
      const first = elapsed < 0.3;
      falling.push({
        x: first ? 240 : 25 + Math.random() * 430,
        y: -15,
        speed: 128 + elapsed * 4,
        name: elapsed > 2 && Math.random() < 0.23 ? "bug" : "star",
      });
      spawnTime = 0.68 - elapsed * 0.015;
    }
    falling = falling.filter((item) => {
      item.y += item.speed * dt;
      if (item.y >= 218 && item.y < 266 && Math.abs(item.x - dogX) < 42) {
        const caught = item.name === "star";
        const delta = caught ? 1 : -1;
        points += delta;
        get("#points").textContent = points;
        feedback.push({ x: dogX, life: 0.45, label: caught ? "+1" : "−1" });
        return false;
      }
      return item.y < 292;
    });
    feedback = feedback.filter((f) => (f.life -= dt) > 0);
  }
  function loop(time) {
    if (state !== "playing") return;
    const delta = Math.max(0, (time - previous) / 1000);
    previous = time;
    remaining = Math.max(0, remaining - delta);
    get("#time").textContent = Math.ceil(remaining);
    if (remaining === 0) return finish();
    update(Math.min(delta, 0.05));
    draw();
    frame = requestAnimationFrame(loop);
  }
  function play() {
    if (state === "playing") return;
    if (state !== "paused") reset();
    state = "playing";
    controls(true);
    pause.focus({ preventScroll: true });
    previous = performance.now();
    frame = requestAnimationFrame(loop);
  }
  document.querySelector("#puppy").addEventListener("click", open);
  start.onclick = play;
  pause.onclick = suspend;
  game.addEventListener("close", () => {
    state = "closed";
    cancelAnimationFrame(frame);
  });
  window.addEventListener("blur", suspend);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) suspend();
  });
  // Even a tap shorter than a frame should move the pup.
  let pressX;
  function moveStart(direction) {
    pressX = dogX;
    target = null;
    held = direction;
  }
  function moveEnd() {
    if (held && Math.abs(dogX - pressX) < 38) target = pressX + 38 * held;
    held = 0;
  }
  game.addEventListener("keydown", (e) => {
    if (state !== "playing") return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      if (!e.repeat) moveStart(e.key === "ArrowLeft" ? -1 : 1);
    }
  });
  game.addEventListener("keyup", (e) => {
    if (
      (e.key === "ArrowLeft" && held < 0) ||
      (e.key === "ArrowRight" && held > 0)
    )
      moveEnd();
  });
  function follow(e) {
    if (state !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    target = ((e.clientX - rect.left) * 480) / rect.width;
    held = 0;
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    follow(e);
  };
  canvas.onpointermove = follow;
  for (const button of [left, right]) {
    const move = Number(button.dataset.move);
    button.onpointerdown = (e) => {
      if (state !== "playing") return;
      button.setPointerCapture(e.pointerId);
      moveStart(move);
    };
    button.onlostpointercapture = moveEnd;
    button.onclick = (e) => {
      if (!e.detail) target = dogX + move * 60;
    };
  }
})();
