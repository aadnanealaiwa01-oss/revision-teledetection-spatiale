const CHAPTERS = [
  {
    "file": "chapitres/Introduction à la télédétection.html",
    "title": "Introduction à la télédétection",
    "desc": "Définitions, histoire et principe de la télédétection.",
    "color": "#5b4bb7",
    "short": "Introduction"
  },
  {
    "file": "chapitres/Rayonnement et radiométrie.html",
    "title": "Rayonnement et radiométrie",
    "desc": "Rayonnement électromagnétique et radiométrie.",
    "color": "#2f67b1",
    "short": "Rayonnement"
  },
  {
    "file": "chapitres/Interaction avec l'atmosphère.html",
    "title": "Interaction avec l’atmosphère",
    "desc": "Effets de l’atmosphère sur le rayonnement.",
    "color": "#1c8c9c",
    "short": "Atmosphère"
  },
  {
    "file": "chapitres/Interaction avec la cible.html",
    "title": "Interaction avec la cible",
    "desc": "Comportement du rayonnement sur la cible (slides 43–57).",
    "color": "#2e8b62",
    "short": "Cible"
  },
  {
    "file": "chapitres/Signature spectrale de la végétation.html",
    "title": "Signature spectrale de la végétation",
    "desc": "Signature spectrale de la végétation (slides 58–67).",
    "color": "#7f9a2e",
    "short": "Végétation"
  },
  {
    "file": "chapitres/Signatures spectrales eau, minéraux, roches et sols..html",
    "title": "Signatures spectrales : eau, minéraux, roches et sols",
    "desc": "Eau, minéraux, roches et sols (slides 68–82).",
    "color": "#c4821f",
    "short": "Eau et sols"
  },
  {
    "file": "chapitres/Capteurs de télédétection.html",
    "title": "Capteurs de télédétection",
    "desc": "Capteurs passifs, actifs, radiomètres et radar.",
    "color": "#b4473c",
    "short": "Capteurs"
  },
  {
    "file": "chapitres/image numerique et resolutions.html",
    "title": "Image numérique et résolutions",
    "desc": "Image numérique et résolutions spatiale, spectrale, radiométrique et temporelle (pages 100–116).",
    "color": "#0f4c81",
    "short": "img num et résolutions"
  },
  {
    "file": "chapitres/plateformes.html",
    "title": "Plateformes",
    "desc": "Types de plateformes et leurs caractéristiques.",
    "color": "#7a3b69",
    "short": "Plateformes"
  },
  {
    "file": "chapitres/resume.html",
    "title": "Résumé et révision finale",
    "desc": "L’essentiel pour la dernière révision.",
    "color": "#4a5568",
    "short": "Résumé"
  }
];

const $ = (id) => document.getElementById(id);
const KEY = "revision-teledetection-vus";
let seen = [];
try { seen = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
const current = () => Number(location.hash.slice(1)) - 1;

function render() {
  const i = current(), c = CHAPTERS[i];
  const q = $("search").value.toLowerCase();
  $("tabs").innerHTML = CHAPTERS.map((x, n) =>
    `<a href="#${n + 1}" style="--band:${x.color}" title="${x.title}" class="${n === i ? "on" : ""}">${x.short}</a>`).join("");
  $("list").innerHTML = CHAPTERS.map((x, n) =>
    (x.title + x.desc).toLowerCase().includes(q)
      ? `<li value="${n + 1}" style="--band:${x.color}"><a href="#${n + 1}"><span class="dot">${seen.includes(x.file) ? "✓" : n + 1}</span><strong>${x.title}</strong><span>${x.desc}</span></a></li>`
      : "").join("");
  $("progress").textContent = `${seen.length} / ${CHAPTERS.length} chapitres vus`;
  $("home").hidden = !!c;
  $("viewer").hidden = !c;
  if (!c) return;
  const url = encodeURI(c.file);
  $("title").textContent = c.title;
  $("seen").checked = seen.includes(c.file);
  $("open").href = url;
  if ($("frame").getAttribute("src") !== url) $("frame").src = url;
  $("prev").disabled = i === 0;
  $("next").disabled = i === CHAPTERS.length - 1;
}

$("search").oninput = render;
$("seen").onchange = () => {
  const f = CHAPTERS[current()].file;
  seen = $("seen").checked ? [...seen, f] : seen.filter((x) => x !== f);
  try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {}
  render();
};
$("prev").onclick = () => (location.hash = current());
$("next").onclick = () => (location.hash = current() + 2);
$("full").onclick = () => $("frame").requestFullscreen();
window.onhashchange = render;
render();