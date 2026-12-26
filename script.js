// ==========================================
// غيّر بيانات كل أوردر من هنا بس
// ==========================================
const CONFIG = {
  password: "2027",
  lockTitle: "Hi Toty",
  recipient: "Sarsoraaa",
  sender: "Your Person",
  letterTitle: "To My Honey",
  date: "January 1, 2027",
  year: "2027",
  song: "assets/christmas.mp3",
  // أول 6 صور بتظهر على الشجرة، وكلهم بيظهروا في المعرض
  photos: [
    "assets/photo1.jpg",
    "assets/photo2.jpg",
    "assets/photo3.jpg",
    "assets/photo4.jpg",
    "assets/photo5.jpg",
    "assets/photo6.jpg",
    "assets/photo7.jpg",
  ],
  message: `
كل سنة وانت معايا يا حبيبي، ويا رب كل سنة جديدة نبدأها سوا ونفضل جنب بعض مهما حصل، انت أجمل حاجة حصلتلي وأحلى جزء في أيامي، ونفسي كل سنة تعدي علينا نكون أقرب لبعض وأكتر حب من اللي قبلها، بحبك ومش عايزة من السنة الجديدة غير إنك تفضل معايا ❤️`,
};

// ==========================================
// الكود (مش محتاج تلمسه)
// ==========================================
const $ = (id) => document.getElementById(id);
const make = (tag, className, parent) => {
  const el = document.createElement(tag);
  el.className = className;
  parent.appendChild(el);
  return el;
};

document.querySelectorAll("[data-text]").forEach((el) => {
  el.textContent = CONFIG[el.dataset.text];
});

const small = matchMedia("(max-width: 700px)").matches;

// التلج
for (let i = 0; i < (small ? 18 : 35); i++) {
  const s = make("span", "snowflake", $("snow")).style;
  const size = 2 + Math.random() * 5 + "px";
  s.left = Math.random() * 100 + "%";
  s.animationDuration = 7 + Math.random() * 15 + "s";
  s.animationDelay = -Math.random() * 22 + "s"; // سالب: التلج يظهر فورًا
  s.width = s.height = size;
  s.opacity = 0.25 + Math.random() * 0.65;
}

// النجوم
const sparkle = `<svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" /> </svg>`;
for (let i = 0; i < (small ? 6 : 12); i++) {
  $("stars").insertAdjacentHTML("beforeend", sparkle);
  const star = $("stars").lastElementChild;
  star.classList.add("floating-star");
  star.setAttribute("width", 10 + (i % 4) * 5);
  star.setAttribute("height", 10 + (i % 4) * 5);
  star.style.left = ((i * 37 + 7) % 100) + "%";
  star.style.top = ((i * 53 + 11) % 100) + "%";
  star.style.animationDelay = i * 0.4 + "s";
  star.style.animationDuration = 3 + (i % 4) + "s";
}

// الأغنية
const song = $("song");
song.volume = 0.35;
let playing = false;
const icons = { on: `<svg class="lucide lucide-volume-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" /> </svg>`, off: `<svg class="lucide lucide-volume-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /> <path d="m16.5 14.5 5-5" /> <path d="m16.5 9.5 5 5" /> </svg>` };
function showMusic(on) {
  playing = on;
  $("music").innerHTML = (on ? icons.on : icons.off) + `<span>Music ${on ? "On" : "Off"}</span>`;
}
showMusic(false);
const playSong = () => song.play().then(() => showMusic(true)).catch(() => showMusic(false));
$("music").onclick = () => {
  if (playing) { song.pause(); showMusic(false); } else playSong();
};

// الصور
function openPhoto(src) {
  $("photoModal").querySelector("img").src = src;
  $("photoModal").hidden = false;
}
$("photoModal").onclick = (e) => {
  if (e.target.tagName !== "IMG") $("photoModal").hidden = true;
};

// الصور بتتحمل بعد الباسورد، عشان الموقع يفتح بسرعة
function loadPhotos() {
  const spots = ["one", "two", "three", "four", "five", "six"];
  CONFIG.photos.forEach((src, i) => {
    if (i < spots.length) {
      const b = make("button", "tree-photo photo-" + spots[i], $("tree"));
      b.type = "button";
      b.setAttribute("aria-label", "Open Christmas photo " + (i + 1));
      b.innerHTML = `<img alt="Memory ${i + 1}" decoding="async"><span class="photo-shine"></span>`;
      b.querySelector("img").src = src;
      b.onclick = () => openPhoto(src);
    }
    const card = make("button", "memory-card", $("gallery"));
    card.type = "button";
    card.innerHTML = `<img alt="Memory ${i + 1}" loading="lazy" decoding="async"><span>Memory #${i + 1}</span>`;
    card.querySelector("img").src = src;
    card.onclick = () => openPhoto(src);
  });
}

// الباسورد
const input = $("christmas-password");
input.oninput = () => ($("wrong").hidden = true);
$("form").onsubmit = (e) => {
  e.preventDefault();
  if (input.value.trim() !== CONFIG.password) {
    $("wrong").hidden = false;
    input.value = "";
    return;
  }
  input.blur();
  hearts();
  $("lock").hidden = true;
  $("giftScreen").hidden = false;
  window.scrollTo(0, 0);
  song.src = CONFIG.song;
  loadPhotos();
};

// الهدية
$("gift").onclick = () => {
  hearts();
  $("giftScreen").hidden = true;
  $("experience").hidden = false;
  $("music").hidden = false;
  $("app").classList.add("is-opened");
  window.scrollTo(0, 0);
  playSong();
};

$("discover").onclick = () => $("christmas-tree-section").scrollIntoView({ behavior: "smooth" });

$("memories").onclick = () => {
  const show = $("gallery").hidden;
  $("gallery").hidden = !show;
  $("memories").querySelector("span").textContent = show ? "اقفلها تاني" : "شوف صورنا";
};

// الجواب
CONFIG.message.split("\n").forEach((line, i) => {
  const p = make("p", "letter-line", $("message"));
  p.style.animationDelay = i * 0.12 + "s";
  p.textContent = line || "\u00A0";
});
const envelope = $("envelope");
envelope.onclick = () => {
  if (envelope.classList.contains("letter-animating")) return;
  envelope.classList.add("letter-animating");
  setTimeout(() => {
    $("reveal").hidden = false;
    $("message").hidden = true;
    $("letter").hidden = false;
    envelope.classList.remove("letter-animating");
  }, 1000);
};
$("reveal").onclick = () => {
  $("reveal").hidden = true;
  $("message").hidden = false;
};
$("letter").onclick = (e) => {
  if (e.target === $("letter") || e.target.closest(".letter-close")) $("letter").hidden = true;
};

// قلوب بتطير
function hearts() {
  for (let i = 0; i < 12; i++) {
    const h = make("span", "pop-heart", document.body);
    h.textContent = i % 3 ? "" : "";
    h.style.left = 5 + Math.random() * 90 + "%";
    h.style.animationDelay = Math.random() * 0.4 + "s";
    h.onanimationend = () => h.remove();
  }
}

// كيبورد أرقام لو الباسورد أرقام بس
if (/^\d+$/.test(CONFIG.password)) input.inputMode = "numeric";

// الأقسام تتحرك لما تظهر، وتقف لما تخرج من الشاشة
const watcher = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    target.classList.toggle("paused", !isIntersecting);
    if (isIntersecting) target.classList.add("show");
  });
});
document.querySelectorAll(".hero-section, .tree-section, .letter-section, .final-section").forEach((el) => {
  if (!el.matches(".hero-section")) el.classList.add("anim");
  watcher.observe(el);
});
