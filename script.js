const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const racine = document.documentElement;

/* ========== 1. Compétences : modifiez cette liste pour en ajouter ========== */
// logos : noms du catalogue devicon.dev ; sans « logos », la compétence passe dans la grande ligne de texte
const COMPETENCES = [
  { nom: "React", couleur: "#149eca", logos: ["react"],
    fr: "Bibliothèque pour construire des interfaces à base de composants réutilisables. Je l’utilise pour structurer mes applications web, avec des états et un rendu dynamique.",
    en: "Library to build interfaces from reusable components. I use it to structure my web applications, with state and dynamic rendering." },
  { nom: "Next.js", couleur: "#000000", logos: ["nextjs"],
    fr: "Framework React qui ajoute le routage, le rendu côté serveur et l’optimisation. Utilisé en version 16 avec React 19 pour un site vitrine et son interface d’administration.",
    en: "React framework adding routing, server-side rendering and optimisation. Used in version 16 with React 19 for a showcase website and its admin interface." },
  { nom: "TypeScript", couleur: "#3178c6", logos: ["typescript"],
    fr: "JavaScript typé : les erreurs se détectent à l’écriture plutôt qu’à l’exécution. Je l’utilise pour garder un code plus sûr et plus lisible.",
    en: "Typed JavaScript: errors are caught while writing rather than at runtime. I use it to keep code safer and more readable." },
  { nom: "JavaScript", couleur: "#e8c800", logos: ["javascript"],
    fr: "Le langage du web, utilisé depuis la L2 côté navigateur et côté serveur avec Node.js. Il relie tous mes projets web.",
    en: "The language of the web, used since Bachelor year 2 in the browser and on the server with Node.js. It ties all my web projects together." },
  { nom: "HTML / CSS", couleur: "#e44d26", logos: ["html5", "css3"],
    fr: "La base de toute page web : structure et mise en forme. Pratiqué dès la L2 pour construire des interfaces claires.",
    en: "The foundation of every web page: structure and styling. Practised since Bachelor year 2 to build clear interfaces." },
  { nom: "Tailwind CSS", couleur: "#06a5c4", logos: ["tailwindcss"],
    fr: "Framework CSS utilitaire pour styliser directement dans le balisage. Tailwind v4 sur un site vitrine avec CMS, pour une interface cohérente et rapide à construire.",
    en: "Utility-first CSS framework to style directly in the markup. Tailwind v4 on a showcase website with a CMS, for a consistent interface that is quick to build." },
  { nom: "PHP", couleur: "#777bb3", logos: ["php"],
    fr: "Langage côté serveur de mes sites de L2. Il fait le lien entre les formulaires, la logique métier et la base MySQL.",
    en: "Server-side language behind my Bachelor year 2 sites. It links forms, business logic and the MySQL database." },
  { nom: "Node.js", couleur: "#3f8f3a", logos: ["nodejs"],
    fr: "JavaScript côté serveur pour construire le back-end de mes applications web. Utilisé en L3 avec React, notamment pour Ataabo.",
    en: "Server-side JavaScript to build the back-end of my web applications. Used in Bachelor year 3 with React, notably for Ataabo." },
  { nom: "MySQL", couleur: "#00618a", logos: ["mysql"],
    fr: "Base relationnelle de mes projets : sites de L2 (bibliothèque, ERP), réservation de billets d’avion et MIAGE Health. J’y modélise les données et j’écris les requêtes SQL qui alimentent les écrans et les tableaux de bord.",
    en: "Relational database behind my projects: Bachelor year 2 sites (library, ERP), flight booking and MIAGE Health. I model the data there and write the SQL queries that feed the screens and dashboards." },
  { nom: "PostgreSQL / Supabase", couleur: "#336791", logos: ["postgresql", "supabase"],
    fr: "PostgreSQL via Supabase (backend hébergé) pour Ataabo : base multi-mutuelles de 31 tables, rôles et migration. Utilisé aussi dans StageTrack, avec Spring Boot et Flyway.",
    en: "PostgreSQL through Supabase (hosted backend) for Ataabo: a 31-table multi-mutuelle database, roles and migration. Also used in StageTrack, with Spring Boot and Flyway." },
  { nom: "Java", couleur: "#ea2d2e", logos: ["java"],
    fr: "Langage orienté objet de mes applications de bureau. J’y applique la programmation objet, la concurrence et le réseau (MeetSync) ainsi que des modules métiers complexes (MIAGE Health).",
    en: "Object-oriented language behind my desktop applications. I apply OOP, concurrency and networking (MeetSync) as well as complex business modules (MIAGE Health)." },
  { nom: "JavaFX", couleur: "#e76f00", logos: [],
    fr: "Framework d’interfaces de bureau : écrans FXML, composants et design system unifié. MeetSync en client-serveur et MIAGE Health avec 19 écrans.",
    en: "Desktop UI framework: FXML screens, components and a unified design system. MeetSync as client-server and MIAGE Health with 19 screens." },
  { nom: "Android / Kotlin", couleur: "#7f52ff", logos: ["android", "kotlin"],
    fr: "Développement mobile natif en Kotlin. Utilisé pour mon projet de M1 : créer des réseaux électroniques sur le plan d’un domicile.",
    en: "Native mobile development in Kotlin. Used for my Master 1 project: creating electronic networks on a home floor plan." },
  { nom: "Git / GitLab", couleur: "#f34f29", logos: ["git", "gitlab"],
    fr: "Gestion de versions et collaboration : dépôts distants et accès SSH au GitLab de l’ISTIC pour les TP de master.",
    en: "Version control and collaboration: remote repositories and SSH access to the ISTIC GitLab for Master’s lab work." },
  { nom: "Tests automatisés", nomEn: "Automated testing", couleur: "#8f83ff",
    fr: "Tests automatisés pour sécuriser les évolutions. Une suite de 61 tests valide les modules de MIAGE Health.",
    en: "Automated tests to secure changes. A 61-test suite validates the MIAGE Health modules." },
  { nom: "Conception", nomEn: "Software design", couleur: "#e0a63f",
    fr: "Modéliser avant de coder : schémas de base de données, découpage en modules et architectures. Présent dans chacun de mes projets, de la L2 au M1.",
    en: "Model before coding: database schemas, module breakdown and architectures. Present in each of my projects, from Bachelor year 2 to Master 1." },

];

/* ========== 2. Affichage des projets (contenu dans projets.js) ========== */
const fr = t => (Array.isArray(t) ? t[0] : t);
const en = t => (Array.isArray(t) ? t[1] : t);
const texte = t => (langue === "fr" ? fr(t) : en(t));
const image = (p, k) => `img/${p.dossier}/${p.captures[k][0]}.jpg`;
let langue = "fr";

// Les liens vers le site en ligne et le code, pour les projets qui en ont
const LIENS = {
  demo: ["Essayer la démo", "Try the demo"],
  code: ["Voir le code", "View the code"],
  attente: ["Après une pause, le site met environ une minute à s’ouvrir.", "After a pause, the site takes about a minute to open."],
};
function liens(p) {
  const d = document.createElement("div");
  d.className = "liens";
  ["demo", "code"].filter(k => p[k]).forEach(k => {
    const a = document.createElement("a");
    a.className = k === "demo" ? "bouton plein" : "bouton";
    a.href = p[k]; a.target = "_blank"; a.rel = "noopener";
    a.textContent = texte(LIENS[k]); a.dataset.en = en(LIENS[k]);
    d.append(a);
  });
  if (p.demo) {
    const n = document.createElement("p");
    n.textContent = texte(LIENS.attente); n.dataset.en = en(LIENS.attente);
    d.append(n);
  }
  return d;
}

PROJETS.forEach((p, i) => {
  const a = document.createElement("article");
  a.className = `projet ${p.format}`;
  a.classList.toggle("inverse", !p.droit && (PROJETS.length - i) % 2 === 0);   // un projet sur deux est inversé, sauf « droit »
  a.dataset.niveau = p.niveau;
  a.style.setProperty("--p", p.couleur);
  a.innerHTML = `
    <div class="scene">
      <div class="bloc"></div>
      ${p.scene.map((k, n) => `<button class="ecran e${n + 1}" data-capture="${k}"><img src="${image(p, k)}" alt=""></button>`).join("")}
      <svg class="signe" viewBox="0 0 600 414" aria-hidden="true">${SIGNES[i] || ""}</svg>
    </div>
    <div class="texte">
      <h3></h3><p class="poste"></p><p class="meta"></p><p class="resume"></p>
      <button class="bouton" data-capture="0" data-en="See the screens and details">Voir les écrans et le détail</button>
    </div>`;
  const ecrire = (s, t) => { $(s, a).textContent = fr(t); $(s, a).dataset.en = en(t); };
  ecrire("h3", p.nom); ecrire(".poste", p.role); ecrire(".meta", p.meta); ecrire(".resume", p.description);
  $$("[data-capture]", a).forEach(b => (b.onclick = () => ouvrir(p, +b.dataset.capture)));
  if (p.demo || p.code) $(".texte", a).append(liens(p));
  $(".piste").append(a);
});
const projets = $$(".projet");

/* ========== 3. Langue, thème, animations ========== */
const traduits = $$("[data-en]");
traduits.forEach(e => (e.dataset.fr = e.textContent));

function traduire() {
  const f = langue === "fr";
  traduits.forEach(e => (e.textContent = e.dataset[langue]));
  racine.lang = langue;
  $("#langue").textContent = f ? "EN" : "FR";
  $("#langue").ariaLabel = f ? "Switch to English" : "Passer en français";
  $("#theme").ariaLabel = f ? "Changer de thème" : "Switch theme";
  $(".fermer").ariaLabel = f ? "Fermer" : "Close";
  $(".prec").ariaLabel = f ? "Écran précédent" : "Previous screen";
  $(".suiv").ariaLabel = f ? "Écran suivant" : "Next screen";
  projets.forEach((a, i) => $$(".ecran", a).forEach(b => {
    const c = PROJETS[i].captures[b.dataset.capture];
    b.ariaLabel = (f ? "Agrandir : " + c[1] : "Enlarge: " + c[2]);
  }));
  afficherFiche();
  nommerRotation();
}

$("#langue").onclick = () => {
  const y = scrollY;
  langue = langue === "fr" ? "en" : "fr";
  if (animations) animations.revert();   // on retire les animations…
  traduire();
  lancerAnimations();                    // …puis on les recrée sur les nouveaux textes
  scrollTo({ top: y, behavior: "instant" });
};

function lire(cle) { try { return localStorage.getItem(cle); } catch { return null; } }
function garder(cle, valeur) { try { localStorage.setItem(cle, valeur); } catch {} }
if (lire("theme")) racine.dataset.theme = lire("theme");
$("#theme").onclick = () => {
  racine.dataset.theme = racine.dataset.theme === "light" ? "dark" : "light";
  garder("theme", racine.dataset.theme);
};

// Si Windows ou le téléphone demande moins d'animations, on respecte ce choix,
// mais un bouton du menu permet de les activer quand même.
const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
let bouge = !reduit || lire("mouvement") === "oui";
$("#mouvement").hidden = bouge;
$("#mouvement").onclick = () => {
  bouge = true;
  garder("mouvement", "oui");
  $("#mouvement").hidden = true;
  scrollTo({ top: 0, behavior: "instant" });
  mesurer();
  lancerAnimations();
  tourner(true);
  if (racine.classList.contains("anime")) ouverture();
};

/* ========== 4. Fiche d'un projet : visionneuse et détails ========== */
const fiche = $("dialog");
let ouvert = null, vue = 0;

function ouvrir(p, k) {
  ouvert = p;
  fiche.style.setProperty("--p", p.couleur);
  fiche.classList.toggle("mobile", p.format === "mobile");
  $("#fiche-titre").textContent = texte(p.nom);
  $(".poste", fiche).textContent = texte(p.role);
  $(".meta", fiche).textContent = texte(p.meta);
  $(".resume", fiche).textContent = texte(p.description);
  $(".liens", fiche)?.remove();
  if (p.demo || p.code) $(".resume", fiche).after(liens(p));
  $(".vignettes").replaceChildren(...p.captures.map((c, n) => {
    const b = document.createElement("button"), im = new Image();
    im.src = image(p, n); im.alt = c[langue === "fr" ? 1 : 2]; im.loading = "lazy";
    b.append(im);
    b.onclick = () => montrer(n);
    return b;
  }));
  const f = langue === "fr";
  $(".colonnes").replaceChildren(...[
    [f ? "Fonctionnalités" : "Features", p.fonctions],
    [f ? "Conception et architecture" : "Design and architecture", p.architecture],
    [f ? "Technologies" : "Tech stack", p.stack],
  ].map(([titre, liste]) => {
    const d = document.createElement("div"), h = document.createElement("h4"), ul = document.createElement("ul");
    h.textContent = titre;
    liste.forEach(t => { const li = document.createElement("li"); li.textContent = texte(t); ul.append(li); });
    d.append(h, ul);
    return d;
  }));
  fiche.showModal();
  fiche.scrollTop = 0;
  montrer(k, true);
}

function montrer(k, direct) {
  const n = ouvert.captures.length, sens = k < vue ? -1 : 1;
  vue = (k + n) % n;
  const c = ouvert.captures[vue], legende = c[langue === "fr" ? 1 : 2], im = $(".vue img");
  im.src = image(ouvert, vue);
  im.alt = legende;
  $("figcaption span", fiche).textContent = `${legende} (${vue + 1}/${n})`;
  $$(".vignettes button").forEach((b, i) => {
    b.toggleAttribute("aria-current", i === vue);
    if (i === vue) $(".vignettes").scrollLeft = b.offsetLeft - $(".vignettes").clientWidth / 2 + b.offsetWidth / 2;
  });
  if (!direct && racine.classList.contains("anime"))
    gsap.fromTo(im, { x: 90 * sens, rotationY: -14 * sens, opacity: 0, transformPerspective: 1200 },
      { x: 0, rotationY: 0, opacity: 1, duration: .45, ease: "power3.out", overwrite: true });
}
$(".prec").onclick = () => montrer(vue - 1);
$(".suiv").onclick = () => montrer(vue + 1);
$(".fermer").onclick = () => fiche.close();
fiche.onkeydown = e => {
  if (e.key === "ArrowLeft") { e.preventDefault(); montrer(vue - 1); }
  if (e.key === "ArrowRight") { e.preventDefault(); montrer(vue + 1); }
};
fiche.onclick = e => {
  if (e.target !== fiche) return;
  const r = fiche.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) fiche.close();
};

/* ========== 5. Compétences : la ligne de logos qui défile ========== */
const bande = $(".bande"), rail = $(".rail"), geante = $(".geante"), railGeant = $(".rail-geant");
const adresse = l => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${l}/${l}-original.svg`;
let choisie = -1;                         // -1 : rien de choisi
let glisse = false;

// Chaque ligne est répétée trois fois pour défiler sans fin ; seules les premières copies sont lues à voix haute
function remplir(parent, liste, dessiner, copies = 3) {   // assez de copies pour couvrir les grands écrans
  for (let n = 0; n < copies; n++) {
    const g = document.createElement("div");
    g.className = "groupe";
    g.ariaHidden = n ? "true" : null;
    liste.forEach(c => {
      const b = document.createElement("button"), i = COMPETENCES.indexOf(c);
      b.dataset.i = i;
      b.style.setProperty("--k", c.couleur);
      if (n) b.tabIndex = -1;
      dessiner(b, c);
      b.onclick = () => { if (!glisse) choisir(i, b); };
      if (!n) b.onfocus = () => { if (b.matches(":focus-visible")) amener(b); };
      g.append(b);
    });
    parent.append(g);
  }
}
remplir(rail, COMPETENCES.filter(c => c.logos), (b, c) => {
  b.innerHTML = `<span class="logos">${c.logos.map(l => `<img src="${adresse(l)}" alt="" width="64" height="64" draggable="false">`).join("") || "<i></i>"}</span><b></b>`;
  $("b", b).textContent = c.nom;
  if (!c.logos.length) $("i", b).textContent = "Fx";      // JavaFX n'a pas de logo officiel
  b.classList.toggle("double", c.logos.length > 1);
});
remplir(railGeant, COMPETENCES.filter(c => !c.logos), (b, c) => {
  b.textContent = c.nom;
  b.dataset.fr = c.nom; b.dataset.en = c.nomEn;
  traduits.push(b);
}, 9);
const logos = $$("button", rail), mots = $$("button", railGeant);

function afficherFiche(anime) {
  const c = COMPETENCES[choisie], f = langue === "fr";
  $(".fiche").style.setProperty("--k", c ? c.couleur : "var(--trait)");
  $(".fiche h3").textContent = c ? (f ? c.nom : c.nomEn || c.nom) : (f ? "Choisissez une technologie" : "Pick a technology");
  $(".fiche p").textContent = c ? c[langue] : (f ? "Cliquez sur un logo pour voir où et comment je l’ai utilisé." : "Click a logo to see where and how I used it.");
  [...logos, ...mots].forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === choisie));
  if (anime && racine.classList.contains("anime"))
    gsap.fromTo(".fiche > *", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .06, ease: "power3.out", overwrite: true });
}

function choisir(i, b) {
  choisie = i;
  afficherFiche(true);
  amener(b);
}

// VITESSE en pixels par seconde
const VITESSE = 70;
let tourne = bouge, visible = false, survol = false, avant = 0, vitesse = 0, dernierY = 0;
let pos = 0, posGeante = 0, cible = null, depart = null, largeur = 1, largeurGeante = 1, centres = [];

function mesurer() {
  bande.classList.toggle("roule", bouge);
  geante.classList.toggle("roule", bouge);
  if (!bouge) return;
  largeur = $(".groupe", rail).offsetWidth;
  largeurGeante = $(".groupe", railGeant).offsetWidth;
  centres = logos.map(b => b.offsetLeft + b.offsetWidth / 2);
  placer();
}
const boucle = (v, l) => ((v % l) + l) % l;

function placer() {
  const x = boucle(pos, largeur), milieu = bande.clientWidth / 2;
  rail.style.transform = `translate3d(${-x}px,0,0)`;
  railGeant.style.transform = `translate3d(${-boucle(posGeante, largeurGeante)}px,0,0)`;
  // effet loupe : un logo grandit en passant au centre
  logos.forEach((b, i) => {
    const d = Math.min(1, Math.abs(centres[i] - x - milieu) / 260);
    b.style.setProperty("--s", (1 + .45 * (1 - d) * (1 - d)).toFixed(3));
  });
}

function amener(b) {                      // arrête la ligne et place ce logo au centre
  tourner(false);
  if (!bouge || !rail.contains(b)) return;
  const but = b.offsetLeft + b.offsetWidth / 2 - bande.clientWidth / 2;
  cible = but + Math.round((pos - but) / largeur) * largeur;
  bande.scrollLeft = 0;
}

function nommerRotation() {
  const f = langue === "fr";
  $("#rotation").hidden = !bouge;
  $("#rotation").textContent = tourne ? (f ? "Arrêter le défilement" : "Stop scrolling") : (f ? "Relancer le défilement" : "Resume scrolling");
}
function tourner(oui) { tourne = oui && bouge; cible = null; nommerRotation(); }
$("#rotation").onclick = () => tourner(!tourne);

function defiler(t) {
  if (!visible || !bouge) return;
  const dt = Math.min(.05, (t - avant) / 1000 || 0);
  avant = t;
  const elan = scrollY - dernierY;        // le défilement de la page donne de l'élan à la ligne
  dernierY = scrollY;
  if (!depart) {
    const voulue = tourne ? VITESSE * (survol ? .15 : 1) + Math.max(-700, Math.min(700, elan * 14)) : 0;
    vitesse += (voulue - vitesse) * Math.min(1, dt * 5);
    pos += vitesse * dt;
    posGeante -= vitesse * dt * .8;
    if (cible !== null) pos += (cible - pos) * Math.min(1, dt * 8);
    placer();
  }
  requestAnimationFrame(defiler);
}
new IntersectionObserver(([e]) => {
  const etait = visible;
  visible = e.isIntersecting;
  if (visible && !etait) { mesurer(); dernierY = scrollY; requestAnimationFrame(t => { avant = t; defiler(t); }); }
}).observe($("#competences"));
new ResizeObserver(mesurer).observe(rail.firstChild);
addEventListener("resize", mesurer);

bande.addEventListener("pointerenter", e => (survol = e.pointerType === "mouse"));
bande.addEventListener("pointerleave", () => (survol = false));
bande.addEventListener("pointerdown", e => { if (bouge) { depart = { x: e.clientX, pos, dernier: e.clientX, t: e.timeStamp }; glisse = false; } });
addEventListener("pointermove", e => {    // on peut aussi tirer la ligne à la souris ou au doigt
  if (!depart) return;
  const dx = e.clientX - depart.x;
  if (Math.abs(dx) > 6) { glisse = true; cible = null; }
  if (!glisse) return;
  vitesse = Math.max(-1500, Math.min(1500, -(e.clientX - depart.dernier) / Math.max(.008, (e.timeStamp - depart.t) / 1000)));
  depart.dernier = e.clientX; depart.t = e.timeStamp;
  pos = depart.pos - dx;
  placer();
});
["pointerup", "pointercancel"].forEach(n => addEventListener(n, () => { depart = null; setTimeout(() => (glisse = false)); }));

/* ========== 5 bis. Parcours : la courbe qui relie les étapes ========== */
const etapes = $(".etapes"), traces = $$(".courbe path"), tete = $(".tete-courbe");
let arrivees = [], longueurs = [];

function tracer() {
  const h = etapes.offsetHeight, l = etapes.offsetWidth, etroit = l < 760;
  const milieu = etroit ? 26 : l / 2, ecart = etroit ? 14 : Math.min(70, l * .06);
  const points = $$("li", etapes).map((li, i) => {
    const x = milieu + (i % 2 ? -ecart : ecart), y = li.offsetTop + 34;
    li.style.setProperty("--px", x + "px");
    return [x, y];
  });
  arrivees = points.map(p => p[1]);
  let d = `M${milieu} 0`, [ax, ay] = [milieu, 0];
  [...points, [milieu, h]].forEach(([x, y]) => { const m = (ay + y) / 2; d += `C${ax} ${m} ${x} ${m} ${x} ${y}`; [ax, ay] = [x, y]; });
  $(".courbe").setAttribute("viewBox", `0 0 ${l} ${h}`);
  traces.forEach(t => t.setAttribute("d", d));
  const total = traces[1].getTotalLength();
  traces[1].style.strokeDasharray = total;
  // table hauteur -> longueur, pour que la pointe suive exactement le défilement
  longueurs = Array.from({ length: 201 }, (_, i) => { const s = total * i / 200, p = traces[1].getPointAtLength(s); return [p.y, s, p.x]; });
  avancer(racine.classList.contains("anime") ? avancee : 1);
}
let avancee = 0;
function avancer(p) {                     // p va de 0 (début) à 1 (fin)
  avancee = p;
  const y = p * etapes.offsetHeight, i = Math.max(1, longueurs.findIndex(v => v[0] >= y)), total = longueurs[200][1];
  const [a, b] = p >= 1 ? [longueurs[200], longueurs[200]] : [longueurs[i - 1], longueurs[i]];
  const k = b[0] > a[0] ? (y - a[0]) / (b[0] - a[0]) : 0;
  traces[1].style.strokeDashoffset = total - (a[1] + (b[1] - a[1]) * k);
  tete.style.transform = `translate(${a[2] + (b[2] - a[2]) * k}px, ${y}px)`;
  $$("li", etapes).forEach((li, n) => li.classList.toggle("atteint", y >= arrivees[n] - 2));
}
new ResizeObserver(tracer).observe(etapes);

/* ========== 5 ter. Photo : le double robot apparaît sous un serpent ========== */
// robot.webp est caché par un masque. Le serpent suit le chemin de la souris et perce ce masque.
const LONGUEUR = 760, EPAISSEUR = 50, ANNEAUX = 56;   // taille du serpent (la photo fait 838 de large)
const photo = $(".photo");
const traits = '<path stroke-linecap="round"/>'.repeat(ANNEAUX);
photo.insertAdjacentHTML("beforeend", `
  <svg class="robot" viewBox="0 0 838 923" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <mask id="percee" maskUnits="userSpaceOnUse" x="0" y="0" width="838" height="923"><g stroke="#fff">${traits}</g></mask>
    <g class="bord">${traits}</g>
    <image href="robot.webp" width="838" height="923" mask="url(#percee)"/>
  </svg>`);
const robot = $(".robot"), trous = $$("mask path", robot), bords = $$(".bord path", robot);
let chemin = [];                          // points parcourus, de la tête vers la queue
let but = null, retrait = false, longueur = LONGUEUR, actif = false, heure = 0, onde = 0, demo = null, minuteur = 0;

function versPhoto(e) {                   // position de la souris dans le repère de la photo
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(robot.getScreenCTM().inverse());
  return { x: p.x, y: p.y };
}
function guider(p) {                      // la tête se dirige vers p
  if (!but) chemin = [{ ...p }];
  but = p;
  retrait = false;
  longueur = LONGUEUR;
  if (!actif) { actif = true; heure = performance.now(); requestAnimationFrame(ramper); }
}
// Au doigt, il n'y a plus de pointeur une fois l'écran relâché : la queue rejoint doucement la tête
function retirer() { if (but) retrait = true; }
function effacer() { but = null; retrait = false; robot.style.visibility = "hidden"; }

// Épaisseur le long du corps : museau pointu, tête, cou, corps, queue effilée
function epaisseur(s) {
  const museau = Math.min(1, Math.pow(s / .15, .75)), queue = Math.min(1, (1 - s) / .5);
  const tete = 1 + .14 * Math.exp(-(((s - .13) / .05) ** 2)) - .1 * Math.exp(-(((s - .25) / .05) ** 2));
  return EPAISSEUR * museau * tete * Math.pow(queue, .8);
}

function avancerSerpent(dt) {
  const doux = racine.classList.contains("anime"), t = chemin[0];
  const k = doux ? 1 - Math.exp(-14 * dt) : 1;
  const x = t.x + (but.x - t.x) * k, y = t.y + (but.y - t.y) * k;
  if (retrait) longueur = Math.max(0, doux ? longueur - 420 * dt : 0);
  // on garde le chemin de la tête, un point tous les 8 pixels environ
  const d = Math.hypot(x - t.x, y - t.y), n = Math.ceil(d / 8);
  if (d > .3) for (let i = 1; i <= n; i++) chemin.unshift({ x: t.x + (x - t.x) * i / n, y: t.y + (y - t.y) * i / n });
  if (doux) onde += dt * 4 + d * .012;     // il ondule plus vite quand il avance
  dessinerSerpent(doux ? 11 : 0);
}

function dessinerSerpent(ampleur) {
  // 1. on coupe le chemin à la longueur du serpent
  const cumul = [0];
  for (let i = 1; i < chemin.length; i++) {
    cumul[i] = cumul[i - 1] + Math.hypot(chemin[i].x - chemin[i - 1].x, chemin[i].y - chemin[i - 1].y);
    if (cumul[i] > longueur + 40) { chemin.length = i + 1; break; }
  }
  const total = Math.min(longueur, cumul[chemin.length - 1]);
  // 2. des points réguliers de la tête à la queue
  let pts = [];
  for (let i = 0, j = 0; i <= ANNEAUX; i++) {
    const l = total * i / ANNEAUX;
    while (j < chemin.length - 2 && cumul[j + 1] < l) j++;
    const a = chemin[j], b = chemin[j + 1] || a, k = b === a ? 0 : Math.min(1, (l - cumul[j]) / (cumul[j + 1] - cumul[j] || 1));
    pts.push({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
  }
  // 3. on arrondit les virages
  for (let n = 0; n < 6; n++) pts = pts.map((p, i) => i && i < ANNEAUX
    ? { x: (pts[i - 1].x + 2 * p.x + pts[i + 1].x) / 4, y: (pts[i - 1].y + 2 * p.y + pts[i + 1].y) / 4 } : p);
  // 4. ondulation sur les côtés, nulle à la tête
  const corps = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(ANNEAUX, i + 1)], n = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const o = ampleur * Math.min(1, i / 14) * Math.sin(i * total / ANNEAUX * .017 - onde);
    return { x: p.x - (b.y - a.y) / n * o, y: p.y + (b.x - a.x) / n * o };
  });
  const ouverture = Math.min(1, total / 260);   // il grandit en entrant
  for (let i = 0; i < ANNEAUX; i++) {
    const a = corps[i], b = corps[i + 1], r = epaisseur((i + .5) / ANNEAUX) * ouverture;
    const d = `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${(b.x + .05).toFixed(1)} ${b.y.toFixed(1)}`;
    trous[i].setAttribute("d", d); trous[i].setAttribute("stroke-width", 2 * r);
    bords[i].setAttribute("d", d); bords[i].setAttribute("stroke-width", total > 6 ? 2 * r + 8 : 0);
  }
  robot.style.visibility = "visible";
}
function ramper(t) {
  const dt = Math.min(.05, Math.max(.001, (t - heure) / 1000));
  heure = t;
  if (!but) { actif = false; return; }
  avancerSerpent(dt);
  // il ne s'efface que si tout son corps est sorti de la photo, ou si la queue a rejoint la tête
  const dehors = c => c.x < -70 || c.x > 908 || c.y < -70 || c.y > 993;
  if (longueur < 1 || (dehors(but) && chemin.every(dehors))) { effacer(); actif = false; return; }
  requestAnimationFrame(ramper);
}

// Le serpent traverse la photo tout seul, à la hauteur y
function traverser(y) {
  clearTimeout(minuteur);
  if (demo) demo.kill();
  demo = null; but = null;
  if (!racine.classList.contains("anime")) {              // sans animations : une bande fixe
    guider({ x: 60, y }); guider({ x: 790, y });
    minuteur = setTimeout(retirer, 1500);
    return;
  }
  const p = { x: -60, t: 0 };
  guider({ x: p.x, y });
  demo = gsap.to(p, { x: 1750, t: 2.2, duration: 4, ease: "sine.inOut",
    onUpdate: () => guider({ x: p.x, y: y + 38 * Math.sin(p.t * 7) }), onComplete: () => { demo = null; } });
}
function passageRobot() { if (scrollY < 50 && !but) traverser(300); }   // après l'ouverture du site

// Le serpent naît sur la photo, puis suit le pointeur partout sur la page : s'il s'arrête,
// le serpent reste ; s'il sort de la photo, le corps sort avec lui et la queue part en dernier.
addEventListener("pointermove", e => {
  const dessus = photo.contains(e.target), doigt = e.pointerType !== "mouse";
  if (!dessus && (!but || demo || doigt)) return;
  if (doigt && Math.hypot(e.movementX, e.movementY) < 2) return;
  if (demo) { demo.kill(); demo = null; but = null; }
  clearTimeout(minuteur);
  guider(versPhoto(e));
});
["pointerup", "pointercancel"].forEach(n => photo.addEventListener(n, e => { if (e.pointerType !== "mouse" && !demo) retirer(); }));
photo.addEventListener("click", e => { if (e.pointerType !== "mouse") traverser(versPhoto(e).y); });   // au doigt

/* ========== 6. Navigation entre les niveaux ========== */
let defilement = null;                    // l'animation horizontale, sur grand écran

function allerA(projet, behavior = "smooth") {
  if (!defilement) return projet.scrollIntoView({ behavior, block: "center" });
  const st = defilement.scrollTrigger;
  const x = projet.offsetLeft - (innerWidth - projet.offsetWidth) / 2;
  scrollTo({ top: st.start + Math.max(0, Math.min(x, st.end - st.start)), behavior });
}
$$(".niveaux button").forEach(b => (b.onclick = () => allerA($(`.projet[data-niveau="${b.dataset.niveau}"]`))));

function marquerNiveau(niveau) {
  $$(".niveaux button").forEach(b => b.toggleAttribute("aria-current", b.dataset.niveau === niveau));
}

// Au clavier (Tab), on amène à l'écran le projet qui reçoit le focus
$(".piste").addEventListener("focusin", e => {
  if (!defilement || !e.target.matches(":focus-visible")) return;
  $(".cadre").scrollLeft = 0;
  allerA(e.target.closest(".projet"), "instant");
});

/* ========== 7. Motion design (GSAP) ========== */
let animations = null;

// Entoure chaque mot d'un <span> pour les animer un par un
function decouper(el) {
  const mots = el.textContent.split(" ");
  el.textContent = "";
  return mots.map((m, i) => {
    const s = document.createElement("span");
    s.textContent = m;
    if (i) el.append(" ");
    el.append(s);
    return s;
  });
}

// Chaque élément d'illustration porte data-a="…", qui choisit son mouvement
const MOUVEMENTS = {
  trait:  { strokeDashoffset: 1, ease: "power1.inOut" },
  pop:    { scale: 0, transformOrigin: "50% 50%", ease: "back.out(2)" },
  monte:  { scaleY: 0, transformOrigin: "50% 100%", ease: "power3.out" },
  tombe:  { y: -200, rotation: -14, opacity: 0, transformOrigin: "50% 50%", ease: "bounce.out" },
  glisse: { x: -320, opacity: 0, ease: "power2.out" },
  recule: { x: 200, y: 120, opacity: 0, ease: "power2.out" },
  camion: { x: -240, ease: "power1.out" },
};

function dessiner(projet, scrollTrigger, traversee) {
  const tl = gsap.timeline({ scrollTrigger });
  const [e1, e2, e3] = $$(".ecran", projet);
  // 1. le bloc de couleur se déploie
  tl.from($(".bloc", projet), { scaleX: 0, rotation: -8, transformOrigin: "0% 100%", duration: 1, ease: "power3.out" }, 0)
  // 2. l'écran principal arrive de profil et se redresse
    .from(e1, { x: 260, rotationY: -55, rotationX: 12, z: -300, opacity: 0, duration: 1.3, ease: "power3.out" }, .15)
  // 3. les deux autres sortent de derrière lui
    .from(e2, { x: () => (e1.offsetLeft + e1.offsetWidth / 2) - (e2.offsetLeft + e2.offsetWidth / 2), y: 40, scale: .5, rotation: 10, opacity: 0, duration: 1, ease: "back.out(1.4)" }, .85)
    .from(e3, { x: () => (e1.offsetLeft + e1.offsetWidth / 2) - (e3.offsetLeft + e3.offsetWidth / 2), y: -40, scale: .5, rotation: -10, opacity: 0, duration: 1, ease: "back.out(1.4)" }, 1);
  // 4. le petit dessin propre au projet
  const formes = $$("[data-a]", projet);
  formes.forEach((f, i) => tl.from(f, { ...MOUVEMENTS[f.dataset.a], duration: .9 }, 1.1 + i * .9 / formes.length));
  const avion = $(".avion", projet);
  if (avion) tl.fromTo(avion,
    { motionPath: { path: "#vol", align: "#vol", alignOrigin: [.5, .5], autoRotate: true, start: 0, end: 0 } },
    { motionPath: { path: "#vol", align: "#vol", alignOrigin: [.5, .5], autoRotate: true, start: 0, end: .8 }, duration: 1.8, ease: "none" }, .8);
  // 5. le texte
  tl.from($(".texte", projet).children, { y: 50, opacity: 0, duration: .8, stagger: .12, ease: "power3.out" }, .7);

  // Pendant toute la traversée : profondeur, et la page défile dans l'écran principal
  gsap.timeline({ scrollTrigger: traversee, defaults: { ease: "none" } })
    .fromTo($("img", e1), { objectPosition: "0% 0%" }, { objectPosition: "0% 100%" }, 0)
    .fromTo(e2, { yPercent: 14 }, { yPercent: -14 }, 0)
    .fromTo(e3, { yPercent: -14 }, { yPercent: 14 }, 0);
}

// Ouverture : la mosaïque dorée s'efface et dévoile la photo
function ouverture() {
  const m = document.createElement("div");
  m.className = "mosaique";
  m.innerHTML = "<i></i>".repeat(72);
  $(".photo").append(m);
  gsap.timeline({ onComplete: () => { m.remove(); passageRobot(); } })
    .from(".photo", { clipPath: "inset(100% 0% 0% 0%)", duration: .9, ease: "power4.inOut" })
    .to(m.children, { scale: 0, rotation: 45, duration: .7, ease: "power2.in", stagger: { amount: .8, grid: [9, 8], from: "center" } }, .7)
    .from(".nom-g > span", { x: 120, opacity: 0, duration: 1, stagger: .1, ease: "power4.out" }, 1.1)
    .from(".nom-d > span", { x: -120, opacity: 0, duration: 1, stagger: .1, ease: "power4.out" }, 1.1);
}

function lancerAnimations() {
  if (!bouge) return;
  if (!window.gsap || !window.ScrollTrigger || !window.MotionPathPlugin) return;  // sans Internet, la page reste lisible
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
  animations = gsap.matchMedia();

  animations.add({
    large: "(min-width: 900px) and (min-height: 560px)",
    petit: "(max-width: 899px), (max-height: 559px)",
  }, ctx => {
    const { large } = ctx.conditions;
    racine.classList.add("anime");
    racine.classList.toggle("large", large);

    // --- Accueil : le nom s'écarte, la photo se décale, la présentation se lit mot à mot
    const phrase = $(".phrase"), texte = phrase.textContent;
    const mots = decouper(phrase);
    const deuxColonnes = innerWidth >= 900;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: ".scene-accueil", start: "top top", end: "+=170%", pin: true, scrub: .6 },
    });
    tl.to(".nom-g", { x: () => -innerWidth * (deuxColonnes ? .6 : 1.1), duration: 1, ease: "power2.in" }, 0)
      .to(".nom-d", { x: () => innerWidth * (deuxColonnes ? .6 : 1.1), duration: 1, ease: "power2.in" }, 0)
      .to(".role, .actions", { autoAlpha: 0, y: 40, duration: .5 }, 0);
    if (deuxColonnes) tl.to(".photo", { x: () => -innerWidth * .27, duration: 1.1, ease: "power2.inOut" }, .5);
    tl.fromTo(mots, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .5, stagger: .12 }, 1.2)
      .from(".suite", { autoAlpha: 0, y: 30, duration: .6 }, ">-.1")
      .to({}, { duration: .6 });

    // --- Projets
    if (large) {
      const piste = $(".piste");
      const distance = () => piste.scrollWidth - innerWidth;
      defilement = gsap.to(piste, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: ".cadre", start: "top top", end: () => "+=" + distance(),
          pin: true, scrub: .5, invalidateOnRefresh: true,
        },
      });
      projets.forEach((p, i) => {
        const suivi = { trigger: p, containerAnimation: defilement, scrub: .6 };
        dessiner(p,
          i === 0 ? { trigger: ".cadre", start: "top 75%", end: "top top", scrub: .6 } : { ...suivi, start: "left 88%", end: "left 12%" },
          { ...suivi, start: "left 60%", end: "right 20%" });
        ScrollTrigger.create({
          trigger: p, containerAnimation: defilement, start: "left 50%", end: "right 50%",
          onToggle: s => s.isActive && marquerNiveau(p.dataset.niveau),
        });
      });
      // le fil doré avance jusqu'au niveau en cours : M1 | Hors cursus | L3 | L2
      const fil = gsap.timeline({ scrollTrigger: { trigger: "#projets", start: "top top", end: () => "+=" + distance(), scrub: .5 } });
      [2, 2, 4, 1].forEach((n, i) => fil.fromTo(".fil", { scaleX: i / 4 }, { scaleX: (i + 1) / 4, duration: n, ease: "none", immediateRender: false }));
      marquerNiveau("M1");
    } else {
      projets.forEach(p => dessiner(p,
        { trigger: p, start: "top 85%", end: "top 15%", scrub: .6 },
        { trigger: p, start: "top 60%", end: "bottom 30%", scrub: .6 }));
    }

    // --- Compétences : les logos montent en vague dans la ligne
    gsap.from($$(".logos"), {
      y: 150, rotation: 25, ease: "back.out(1.6)", duration: .6, stagger: { each: .05, from: "start" },
      scrollTrigger: { trigger: bande, start: "top 90%", toggleActions: "play none none reverse" },
    });

    // --- Parcours : la courbe se dessine de haut en bas
    const trajet = { p: 0 };
    avancee = 0;
    tracer();
    gsap.to(trajet, {
      p: 1, ease: "none", onUpdate: () => avancer(trajet.p),
      scrollTrigger: { trigger: etapes, start: "top 62%", end: "bottom 62%", scrub: .5 },
    });

    // --- Contact : le titre s'élargit jusqu'à remplir l'écran
    gsap.from(".geant", { "--l": 50, ease: "none", scrollTrigger: { trigger: "#contact", start: "top 80%", end: "top top", scrub: .6 } });

    return () => {                        // nettoyage (changement de langue ou de taille d'écran)
      defilement = null;
      phrase.textContent = texte;
      racine.classList.remove("anime", "large");
      avancer(1);
      marquerNiveau(null);
    };
  });
}

/* ========== 8. Démarrage ========== */
traduire();
mesurer();
tracer();
lancerAnimations();
if (racine.classList.contains("anime") && scrollY < 50) ouverture();
// on prépare les images à l'avance pour qu'elles soient prêtes au défilement
addEventListener("load", () => $$(".ecran img").forEach(im => im.decode().catch(() => {})));
// les polices changent la taille des textes : on recalcule une fois chargées
document.fonts.ready.then(() => animations && ScrollTrigger.refresh());
