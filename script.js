/* ============ EASY EDIT ZONE ============ */
// PHOTOS: drop files into the "photos" folder with these names (or edit the names).
// Add or remove lines freely. Every 4 photos make one page automatically.
const PHOTOS = [
  { src: "photos/photo1.jpeg", caption: "Us ♡" },
  { src: "photos/photo2.jpeg", caption: "Always us" },
  { src: "photos/photo3.jpeg", caption: "Cheese!" },
  { src: "photos/photo4.jpeg", caption: "Together" },
  { src: "photos/photo5.jpeg", caption: "Smile!" },
  { src: "photos/photo6.jpeg", caption: "My favourite" },
  { src: "photos/photo7.jpeg", caption: "Us again" },
  { src: "photos/photo8.jpeg", caption: "Always ♡" }
];
const MUSIC_FILE = "music/song.mp3"; // optional

const THINGS = [
  ["💡", "She lights up the house", "Brighter than any bulb we own."],
  ["🎉", "Excited over tiny things", "A new snack flavour? National holiday."],
  ["🤪", "Her goofy side", "Peak comedy. No audience needed."],
  ["👑", "Her delusional moments", "Main character energy. We love it."],
  ["🌷", "So sensitive", "Feels everything deeply. Softest heart at home."],
  ["✨", "All the little things", "Too many for one card, so we kept them all."]
];

const TODO = ["Eat something delicious 🍰", "Laugh uncontrollably 😂", "Get excited over tiny things ✨", "Be treated like royalty 👑", "Make the best memories 📸"];

// LETTER: each inner list is ONE page. Edit the words freely.
const LETTER = [
  [ "Happy Birthday, Didi! God bless you always ❤️",
    "Today is all about YOU, so I hope it’s full of cake, laughter and every little thing that makes you smile! 🎂",
    "I miss having you around so much! I miss the way you light up the whole house, get excited over the tiniest things, and somehow make even the most ordinary moments so much more fun.",
    "I miss your goofy side, your occasional delusional moments (I love them!), your big sensitive heart, and all those little things that make you YOU.",
    "I am also so, so proud of you. The way you’ve grown into such a responsible person, handling everything so well and figuring things out along the way. You deserve all the appreciation for that.",
    "May you get everything you deserve and everything your heart wishes for. May life bring you all the happiness in the world, success in everything you do, good health, and countless reasons to get excited, laugh uncontrollably and smile every single day.",
    "Now go enjoy your day, Didi! Have lots of fun, eat something delicious, and make the best memories.",
    "I love you loads and can’t wait to have you back home!",
    "Happy Birthday once again, Didi. ❤️" ]
];
/* ============ END EASY EDIT ZONE ============ */

const $ = s => document.querySelector(s);
const rots = [-4, 3, -2, 5, -5, 2, -3, 4];

function polaroid(p, i, label) {
  const el = document.createElement("div");
  el.className = "polaroid";
  el.style.setProperty("--r", rots[i % rots.length] + "deg");
  const img = new Image();
  img.alt = p.caption; img.src = p.src;
  img.onerror = () => {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.innerHTML = `<b>♡</b>${label} goes here<br>${p.src}`;
    img.replaceWith(ph);
  };
  el.appendChild(img);
  const c = document.createElement("div"); c.className = "cap"; c.textContent = p.caption;
  el.appendChild(c);
  el.onclick = () => {
    const was = el.classList.contains("pop");
    document.querySelectorAll(".polaroid.pop").forEach(x => x.classList.remove("pop"));
    if (!was) el.classList.add("pop");
  };
  return el;
}
function slide(html, anchor) {
  const s = document.createElement("section");
  s.className = "slide"; s.innerHTML = html;
  $(anchor).before(s); return s;
}

// memory pages (4 photos each)
for (let i = 0; i < PHOTOS.length; i += 4) {
  const s = slide(`<p class="hand">scrapbook time ✦ tap a photo</p><h2>Our little memories</h2><div class="gallery"></div>`, "#memAnchor");
  PHOTOS.slice(i, i + 4).forEach((p, j) => s.querySelector(".gallery").appendChild(polaroid(p, i + j, "Photo " + (i + j + 1))));
}
// letter: ONE scrolling page
const ls = slide(`<p class="hand">a little note for you ♡</p><p class="hand hint">scroll down to read ↓</p><div class="paper">${LETTER.flat().map((t, k, a) => `<p${k === a.length - 1 ? ' class="sign"' : k === 0 ? ' class="first"' : ""}>${t}</p>`).join("")}</div><p class="hand end">♡ the end ♡</p>`, "#letterAnchor");
ls.classList.add("scrollslide");
$("#memAnchor").remove(); $("#letterAnchor").remove();

THINGS.forEach(t => {
  const d = document.createElement("div"); d.className = "card";
  d.innerHTML = `<div class="in"><div class="face front"><b>${t[0]}</b><span>${t[1]}</span></div><div class="face back">${t[2]}</div></div>`;
  d.onclick = () => d.classList.toggle("flip");
  $("#things").appendChild(d);
});
TODO.forEach(t => {
  const li = document.createElement("li"); li.innerHTML = `<span>${t}</span>`;
  li.onclick = () => { li.classList.toggle("done"); if (li.classList.contains("done") && document.querySelectorAll("#todo .done").length === TODO.length) confetti(); };
  $("#todo").appendChild(li);
});

// floating decorations
const sy = ["♡", "✿", "✦", "❀", "♡", "✧", "❁", "★"];
for (let i = 0; i < 24; i++) {
  const s = document.createElement("span");
  s.className = "fl"; s.textContent = sy[i % sy.length];
  s.style.left = Math.random() * 100 + "%";
  s.style.fontSize = 14 + Math.random() * 20 + "px";
  s.style.animationDuration = 14 + Math.random() * 14 + "s";
  s.style.animationDelay = -Math.random() * 20 + "s";
  $("#floaters").appendChild(s);
}

for (let i = 0; i < 26; i++) {
  const t = document.createElement("span");
  t.className = "tw"; t.textContent = i % 3 ? "✦" : "✧";
  t.style.left = Math.random() * 100 + "%"; t.style.top = Math.random() * 100 + "%";
  t.style.fontSize = 8 + Math.random() * 10 + "px";
  t.style.animationDelay = -Math.random() * 5 + "s";
  $("#floaters").appendChild(t);
}

// confetti
const cv = $("#confetti"), cx = cv.getContext("2d");
let parts = [], raf;
function size() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", size); size();
function confetti() {
  const cols = ["#d98c95", "#f1cfcf", "#c9a45c", "#b9c8b0", "#fff", "#f4ead9"];
  for (let i = 0; i < 140; i++) parts.push({
    x: innerWidth / 2, y: innerHeight * .45,
    vx: (Math.random() - .5) * 14, vy: Math.random() * -13 - 3,
    s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
    c: cols[(Math.random() * cols.length) | 0], life: 0
  });
  cancelAnimationFrame(raf); loop();
}
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts.forEach(p => {
    p.vy += .28; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
    cx.globalAlpha = Math.max(0, 1 - p.life / 170); cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); cx.restore();
  });
  parts = parts.filter(p => p.life < 170);
  if (parts.length) raf = requestAnimationFrame(loop); else cx.clearRect(0, 0, cv.width, cv.height);
}

// slide navigation
const slides = [...document.querySelectorAll(".slide")];
let cur = 0;
slides.forEach((_, i) => { if (i) { const d = document.createElement("i"); $("#dots").appendChild(d); } });
function go(n) {
  n = Math.max(0, Math.min(slides.length - 1, n));
  slides[cur].classList.remove("active"); slides[cur].classList.add("out");
  const old = slides[cur];
  setTimeout(() => old.classList.remove("out"), 650);
  cur = n; slides[cur].classList.remove("out"); slides[cur].classList.add("active");
  slides[cur].scrollTop = 0;
  document.querySelectorAll("#dots i").forEach((d, i) => d.classList.toggle("on", i === cur - 1));
  $("#prev").disabled = cur <= 1;
  $("#next").textContent = cur === slides.length - 1 ? "♡" : "Next ›";
  $("#next").disabled = cur === slides.length - 1;
}
$("#next").onclick = () => go(cur + 1);
$("#prev").onclick = () => go(cur - 1);
let sx = 0;
addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
addEventListener("touchend", e => {
  if (cur === 0) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 70) go(cur + (dx < 0 ? 1 : -1));
}, { passive: true });
addEventListener("keydown", e => { if (cur === 0) return; if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); });

$("#openBtn").onclick = () => {
  confetti(); go(1);
  $("#nav").classList.remove("hidden"); $("#musicBtn").classList.remove("hidden");
};
$("#againBtn").onclick = () => { confetti(); setTimeout(confetti, 500); setTimeout(confetti, 1000); balloons(); };
$("#blowBtn").onclick = () => {
  document.querySelectorAll(".flame").forEach(f => f.classList.add("off"));
  $("#wishMsg").textContent = "Wish made! It’s definitely coming true ✨";
  $("#blowBtn").classList.add("hidden"); confetti();
};

// music (OFF by default)
const bgm = $("#bgm"), mb = $("#musicBtn");
bgm.src = MUSIC_FILE;
function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("show"); setTimeout(() => e.classList.remove("show"), 2500); }
mb.onclick = () => {
  if (bgm.paused) bgm.play().then(() => mb.querySelector("span").textContent = "on").catch(() => toast("Add a song at " + MUSIC_FILE + " to enable music ♪"));
  else { bgm.pause(); mb.querySelector("span").textContent = "off"; }
};

// gift + birthday finale
function balloons() {
  const cols = ["#f1cfcf", "#d98c95", "#c9a45c", "#e8d5f0", "#cfe3d4", "#fff3e6"];
  for (let i = 0; i < 16; i++) {
    const b = document.createElement("span");
    b.className = "balloon";
    b.style.left = 3 + Math.random() * 90 + "%";
    b.style.background = cols[i % cols.length];
    b.style.animationDuration = 7 + Math.random() * 6 + "s";
    b.style.animationDelay = Math.random() * 3 + "s";
    $("#balloons").appendChild(b);
  }
  for (let i = 0; i < 18; i++) {
    const h = document.createElement("span");
    h.className = "rhrt"; h.textContent = i % 3 ? "♡" : "❀";
    h.style.left = Math.random() * 95 + "%";
    h.style.fontSize = 18 + Math.random() * 22 + "px";
    h.style.animationDuration = 6 + Math.random() * 7 + "s";
    h.style.animationDelay = Math.random() * 4 + "s";
    $("#balloons").appendChild(h);
  }
}
$("#giftBtn").onclick = () => {
  $("#giftBox").classList.add("hidden");
  $("#finalContent").classList.remove("hidden");
  confetti(); setTimeout(confetti, 700); setTimeout(confetti, 1400);
  balloons();
};
