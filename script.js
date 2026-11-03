/* ============================================================
   JARVIS v1.0 | SS4 Studios
   EDIT THESE SETTINGS FIRST
   ============================================================ */
const CONFIG = {
  // Your GitHub repository (the one where you published the release)
  githubUser: "sakshamsingla4",
  githubRepo: "Jarvis-Download",
  // The page that lists the release (used as a backup if the direct link can't be found)
  releasePage: "https://github.com/sakshamsingla4/Jarvis-Download/releases/latest",
  contactEmail: "you@example.com", // <-- put your real email here
};

// Filled in automatically from your latest GitHub release
let directUrl = "";
let directName = "Jarvis-v1.0.exe";

async function findLatestAsset() {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${CONFIG.githubUser}/${CONFIG.githubRepo}/releases/latest`
    );
    if (!res.ok) throw new Error("no release");
    const data = await res.json();
    const asset =
      (data.assets || []).find((a) => /\.exe$/i.test(a.name)) || (data.assets || [])[0];
    if (asset) {
      directUrl = asset.browser_download_url;
      directName = asset.name;
      const mb = (asset.size / (1024 * 1024)).toFixed(1);
      document.querySelectorAll("[data-download] small").forEach((s) => (s.textContent = mb + " MB"));
    }
  } catch (err) {
    // Fine: the button will open the release page instead
  }
}
findLatestAsset();

/* ---------- Download button ---------- */
const dlButtons = document.querySelectorAll("[data-download]");
const dlNote = document.getElementById("dlNote");

dlButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (btn.getAttribute("href") === "#download") return; // just scroll to section
    e.preventDefault();
    if (directUrl) {
      const a = document.createElement("a");
      a.href = directUrl;
      a.download = directName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      dlNote.textContent = "Your download has started. If Windows shows a warning, see the install steps below.";
    } else {
      window.open(CONFIG.releasePage, "_blank", "noopener");
      dlNote.textContent = "The download page opened in a new tab. Click the Jarvis .exe file under Assets.";
    }
  });
});

/* ---------- Contact + year ---------- */
document.getElementById("contactLink").href = "mailto:" + CONFIG.contactEmail;
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Typing effect ---------- */
const lines = [
  "Jarvis online...",
  "Hello, I'm Jarvis.",
  "Built by SS4 Studios.",
  "Version 1.0 is ready.",
];
const typed = document.getElementById("typed");
let li = 0, ci = 0, deleting = false;

function type() {
  const text = lines[li];
  typed.textContent = text.slice(0, ci);
  if (!deleting && ci < text.length) {
    ci++; setTimeout(type, 70);
  } else if (!deleting) {
    deleting = true; setTimeout(type, 1400);
  } else if (ci > 0) {
    ci--; setTimeout(type, 35);
  } else {
    deleting = false; li = (li + 1) % lines.length; setTimeout(type, 300);
  }
}
type();

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Particle background ---------- */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let W, H, pts = [];
const mouse = { x: -999, y: -999 };

function resize() {
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
  const count = Math.min(90, Math.floor((W * H) / 15000));
  pts = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
  }));
}
addEventListener("resize", resize);
addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
resize();

function draw() {
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56,214,255,.8)";
    ctx.fill();

    for (let j = i + 1; j < pts.length; j++) {
      const q = pts[j];
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 120) {
        ctx.strokeStyle = `rgba(138,107,255,${0.25 * (1 - d / 120)})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    }
    const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
    if (md < 150) {
      ctx.strokeStyle = `rgba(56,214,255,${0.4 * (1 - md / 150)})`;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
  }
  requestAnimationFrame(draw);
}
draw();
