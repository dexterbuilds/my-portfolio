function puppyRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  // Each character is one square of the sprite. Draw the moving parts separately.
  const colors = {
    k: "#261d26",
    d: "#c66625",
    o: "#f69735",
    g: "#ffb84d",
    w: "#fff9eb",
    s: "#efdbc0",
    p: "#ff9b88",
    r: "#ff6980",
    b: "#1746fc",
    l: "#699aff",
    y: "#ffda48",
  };
  const head = [
    "..kkk...........kkk..",
    ".kgggk.........kgggk.",
    ".kgwogk.......kgowgk.",
    ".kgppogkkkkkkkgoppgk.",
    ".kgppogggggggggoppgk.",
    ".kogogggggwgggggogok.",
    ".kdgooooowwwooooogdk.",
    "..koowwoowwwoowwook..",
    ".kooooooowwwoooooook.",
    ".kookkkoowwwookkkook.",
    "koookwkowwwwwokwkoook",
    "koookkkwwwwwwwkkkoook",
    "kwoppwwwkkkkkwwwppowk",
    ".kwwwwwwwkkkwwwwwwwk.",
    ".kswwwwkwwkwwkwwwwsk.",
    "..kswwwwkkkkkwwwwsk..",
    "...kksswkrrrkwsskk...",
    ".....kkkkrprkkkk.....",
    ".........kkk.........",
  ];
  const body = [
    "....kkkkkkkkkkkkk....",
    "..kkgggggggggggggkk..",
    ".kgooooooooogggggggk.",
    "kgoooooooooooogggggok",
    "kgooooooooooooowwwwsk",
    "kooooooogooooowwwwwsk",
    "kgooowwooooooowwwwwsk",
    "kdowwwwwwwwwwwwwwwsk.",
    ".kdwwwwwwwwwwwwwwsk..",
    "..kksssssssssssskk...",
    "....kkkkkkkkkkkk.....",
  ];
  const foot = ["koook.", "kdwwkk", "kwwwwk", "kkkkkk"];
  const tail = [
    "..kkkk..",
    ".kwwwwk.",
    "kwsswwk.",
    "kwkogggk",
    ".kkogogk",
    "..kgoook",
    "...kddok",
    "....kkkk",
  ];
  const collar = [
    "kklllllllbbkk",
    "kbbbbbbbbbbbk",
    ".kkkkkyykkkk.",
    ".....kyyk....",
    "......kk.....",
  ];
  function paint(rows, x, y, blink = false) {
    rows.forEach((row, i) => {
      for (let j = 0; j < row.length; j++) {
        let c = row[j];
        if (
          blink &&
          i >= 9 &&
          i <= 11 &&
          ((j >= 4 && j <= 6) || (j >= 14 && j <= 16))
        )
          c = i === 10 ? "k" : "o";
        if (c === ".") continue;
        ctx.fillStyle = colors[c];
        ctx.fillRect(x + j, y + i, 1, 1);
      }
    });
  }

  return function render(t, active, attention, facing, step, lift = 0) {
    const bounce = lift + (step % 2);
    ctx.resetTransform();
    ctx.clearRect(0, 0, 40, 30);
    if (facing < 0) {
      ctx.translate(40, 0);
      ctx.scale(-1, 1);
    }
    ctx.fillStyle = "rgba(47,35,34,.13)";
    ctx.fillRect(8, 29, 25, 1);
    ctx.save();
    ctx.translate(10, 20 - bounce);
    if (active) ctx.rotate(Math.sin(t / (attention ? 55 : 105)) * 0.35);
    paint(tail, -8, -8);
    ctx.restore();
    const stride = [0, 1, 0, -1][step];
    paint(foot, 13 - stride, 25 - lift);
    paint(foot, 26 + stride, 25 - lift);
    paint(body, 7, 16 - bounce);
    paint(foot, 9 + stride, 26 - lift - (step === 1 ? 2 : 0));
    paint(foot, 22 - stride, 26 - lift - (step === 3 ? 2 : 0));
    paint(collar, 18, 17 - bounce);
    paint(
      head,
      17,
      2 - Math.min(bounce, 2) + (attention ? 0 : 1),
      active && t % 3650 < 135,
    );
  };
}
