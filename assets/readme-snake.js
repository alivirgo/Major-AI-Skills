"use strict";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const toggle = document.getElementById("toggle");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const eaten = new Set();
const stepMs = 90;
const directions = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
let paragraphs, pages, page = 0;
let pitch, columns, rows, left, topEdge;
let food, trail, target, sparks, playing, lastStep, frame;

// The README is only a source of letters. Never execute its markup or fetch its images.
function readText(markdown) {
  const lines = markdown.split(/\r?\n/);
  return lines.filter((line, i) => !(line.startsWith("### ") && lines[i + 2]?.startsWith("[![")))
    .filter(line => !/^\s*(?:<|!\[|\[!\[|```|[┌│└]|---|> \[!)/.test(line))
    .map(line => line
      .replace(/!?\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/·/g, "|").replace(/[^\x20-\x7e]|`|\*\*/g, "")
      .replace(/^[>|-] +|\s*\|$/g, "").replace(/\s+/g, " ").trim())
    .filter(line => /[a-z0-9]/i.test(line));
}

// Keep offsets in the original paragraphs so a resize never brings eaten letters back.
function layout() {
  const first = pages?.[page][0]?.offset ?? 0;
  const { width, height } = canvas.getBoundingClientRect();
  const scale = Math.min(devicePixelRatio, 3);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.scale(scale, scale);
  pitch = width < 550 ? 10 : 12;
  columns = Math.max(8, Math.floor(width / pitch) - 3);
  rows = Math.max(1, Math.floor(height / (pitch * 2)) - 2);
  left = (width - (columns - 1) * pitch) / 2;
  topEdge = (height - (rows - 1) * pitch * 2) / 2;
  const lines = [];
  let offset = 0;
  for (const text of paragraphs) {
    if (text.startsWith("#") && lines.length % rows && lines.length % rows < rows - 1) {
      lines.push({ offset, text: "" });
    }
    let start = 0;
    while (start < text.length) {
      let end = start + columns;
      if (end < text.length) {
        const space = text.lastIndexOf(" ", end);
        if (space > start) end = space;
      }
      lines.push({ offset: offset + start, text: text.slice(start, end), heading: text.startsWith("#") });
      start = end + (text[end] === " " ? 1 : 0);
    }
    offset += text.length;
  }
  pages = [];
  for (let i = 0; i < lines.length; i += rows) pages.push(lines.slice(i, i + rows));
  showPage(pages.findLastIndex(lines => lines[0].offset <= first));
}

function showPage(index) {
  page = (index + pages.length) % pages.length;
  document.getElementById("page").textContent = (page + 1) + " / " + pages.length;
  food = new Map();
  pages[page].forEach(({ text, offset, heading }, row) => {
    [...text].forEach((letter, x) => {
      if (letter === " " || eaten.has(offset + x)) return;
      const y = row * 2;
      food.set(y * columns + x, { x, y, id: offset + x, letter, heading });
    });
  });
  trail = Array.from({ length: 8 }, (_, i) => ({ x: 7 - i, y: 1 }));
  target = null;
  sparks = [];
  lastStep = performance.now();
  updateHint();
  paint(1);
}

function advance() {
  const head = trail[0];
  const key = head.y * columns + head.x;
  const bite = food.get(key);
  if (bite) {
    food.delete(key);
    eaten.add(bite.id);
    count.textContent = String(eaten.size).padStart(4, "0");
    sparks.push({ ...bite, time: lastStep });
  }
  if (!target || (head.x === target.x && head.y === target.y)) {
    if (!food.size) {
      setPlaying(false);
      hint.textContent = "Page cleared! Choose another page or restore the text.";
      return;
    }
    const letters = [...food.values()];
    const nearby = letters.filter(p => Math.abs(p.x - head.x) + Math.abs(p.y - head.y) <= 16);
    const pool = nearby.length && (trail.length === 8 || Math.random() < .55) ? nearby : letters;
    target = pool[Math.floor(Math.random() * pool.length)];
  }
  // Follow short straight runs, taking an occasional detour around the tail.
  const choices = Object.values(directions)
    .map(([dx, dy]) => ({ x: head.x + dx, y: head.y + dy }))
    .filter(p => p.x >= 0 && p.x < columns && p.y >= 0 && p.y < rows * 2)
    .map(p => ({
      ...p, cost: Math.abs(target.x - p.x) + Math.abs(target.y - p.y)
        + (trail.some(s => s.x === p.x && s.y === p.y) ? 4 : 0)
        + (p.x === trail[1].x || p.y === trail[1].y ? 0 : 0.75) + Math.random()
    }));
  const next = choices.sort((a, b) => a.cost - b.cost)[0];
  trail.unshift(next);
  trail.length = Math.min(trail.length, 9 + Math.min(7, Math.floor(eaten.size / 12)));
}

function paint(progress) {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = (pitch + 6) + "px Consolas, 'Liberation Mono', monospace";
  for (const cell of food.values()) {
    ctx.fillStyle = cell.heading ? "#85d6ff" : "#c5d4ee";
    ctx.fillText(cell.letter, left + cell.x * pitch, topEdge + cell.y * pitch);
  }
  if (target) {
    ctx.strokeStyle = "#ffe186";
    ctx.strokeRect(left + target.x * pitch - pitch * .6, topEdge + target.y * pitch - pitch, pitch * 1.2, pitch * 2);
  }
  for (const spark of sparks) {
    const age = (lastStep - spark.time + progress * stepMs) / 400;
    if (age > 1) continue;
    ctx.fillStyle = "rgba(255,220,125," + (1 - age) + ")";
    for (let angle = 0; angle < 6; angle++) {
      const radius = pitch * (.7 + age * 1.3);
      ctx.fillRect(left + spark.x * pitch + radius * Math.cos(angle),
        topEdge + spark.y * pitch + radius * Math.sin(angle), 3, 3);
    }
  }
  const palette = ["#a8ff89", "#60f1a0", "#40dfac", "#27c9b9", "#22adc7", "#2698ca", "#2374a6"];
  for (let i = trail.length - 2; i >= 0; i--) {
    const a = trail[i + 1], b = trail[i];
    const size = i ? pitch * (1 - .3 * i / trail.length) : pitch * 1.45;
    ctx.save();
    ctx.translate(left + (a.x + (b.x - a.x) * progress) * pitch, topEdge + (a.y + (b.y - a.y) * progress) * pitch);
    ctx.fillStyle = palette[Math.round(6 * i / (trail.length - 2))];
    ctx.beginPath();
    ctx.roundRect(-size / 2, -size / 2, size, size, size * .25);
    ctx.fill();
    if (!i) {
      ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x));
      ctx.fillStyle = "#102335";
      ctx.fillRect(2, -5, 3, 3);
      ctx.fillRect(2, 2, 3, 3);
    }
    ctx.restore();
  }
}

function tick(now) {
  if (!playing) return;
  if (now - lastStep >= stepMs) {
    lastStep = now;
    sparks = sparks.filter(s => now - s.time < 400);
    advance();
  }
  paint(Math.max(0, now - lastStep) / stepMs);
  if (playing) frame = requestAnimationFrame(tick);
}

function updateHint() {
  hint.textContent = playing
    ? "Tap a letter or use the arrow keys to steer. Each bite earns one point."
    : "Paused. Press Play to let the snake roam.";
}

function setPlaying(on) {
  if (playing === on) return;
  playing = on;
  toggle.textContent = playing ? "Pause" : "Play";
  updateHint();
  if (playing) {
    lastStep = performance.now() - stepMs;
    frame = requestAnimationFrame(tick);
  } else cancelAnimationFrame(frame);
}

async function start() {
  const response = await fetch("./README.md");
  if (!response.ok) throw Error(response.status);
  paragraphs = readText(await response.text());
  if (!paragraphs.length) throw Error("Empty README");
  document.querySelector("footer").hidden = false;
  layout();
  setPlaying(!motion.matches);
  new ResizeObserver(layout).observe(canvas);
  motion.addEventListener("change", () => { if (motion.matches) setPlaying(false); });
  toggle.onclick = () => setPlaying(!playing);
  document.getElementById("prev").onclick = () => showPage(page - 1);
  document.getElementById("next").onclick = () => showPage(page + 1);
  document.getElementById("restore").onclick = () => {
    eaten.clear();
    count.textContent = "0000";
    showPage(page);
  };
  function steer(x, y) {
    target = { x: Math.max(0, Math.min(columns - 1, x)), y: Math.max(0, Math.min(rows * 2 - 1, y)) };
    setPlaying(true);
  }
  canvas.onclick = event => steer(Math.round((event.offsetX - left) / pitch), Math.round((event.offsetY - topEdge) / pitch));
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (Object.hasOwn(directions, event.key)) {
      event.preventDefault();
      const [dx, dy] = directions[event.key];
      steer(trail[0].x + dx * columns, trail[0].y + dy * rows * 2);
    } else if (event.code === "Space" && event.target === document.body) {
      event.preventDefault();
      setPlaying(!playing);
    }
  });
}

start().catch(() => { hint.textContent = "Couldn’t load README.md. Reload this page to try again."; });
