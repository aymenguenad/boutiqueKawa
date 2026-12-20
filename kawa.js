/* Norma Access – démo "handicap auditif" (sourds et malentendants).
   Boutique fictive KAWA en deux versions : inaccessible / accessible.
   Outils : son coupé (surdité), son étouffé (malentendant), explications.
   Le conteneur #na-kawa peut porter data-files (JSON nom -> URL) ou data-base (préfixe d'URL). */
(function () {
  "use strict";
  var root = document.getElementById("na-kawa");
  if (!root) return;
  var fileMap = {};
  try { fileMap = JSON.parse(root.getAttribute("data-files") || "{}"); } catch (e) { fileMap = {}; }
  var base = root.getAttribute("data-base") || "";
  function F(name) { return fileMap[name] || base + name; }

  var PRODUCTS = [
    { id: "eth", name: "Éthiopie Sidamo", sub: "Café en grains · 250 g", price: "12,90 €", img: "img/DSC_0412.jpg", badge: "Nouveau",
      alt: "Sachet de café en papier kraft, fermé, sur un fond blanc" },
    { id: "bre", name: "Brésil Cerrado", sub: "Café en grains · 250 g", price: "11,50 €", img: "img/DSC_0457.jpg",
      alt: "Grains de café torréfiés qui refroidissent dans le bac de la machine" },
    { id: "tas", name: "Tasses à expresso", sub: "Porcelaine · lot de 3", price: "24,00 €", img: "img/DSC_0503.jpg",
      alt: "Trois tasses blanches vues du dessus : un latte, un expresso et des grains de café" },
    { id: "car", name: "Carafe filtre en verre", sub: "6 tasses · filtres inclus", price: "39,00 €", img: "img/DSC_0518.jpg", badge: "-15 %", old: "45,90 €",
      alt: "Carafe filtre en verre avec un filtre papier, de l’eau versée depuis une bouilloire à col de cygne" }
  ];
  var NAV = ["Cafés", "Accessoires", "Ateliers", "Notre histoire"];
  var TRANSCRIPT = [
    "Chez Kawa, on torréfie chaque café à Lyon, en petites quantités, deux fois par semaine.",
    "Le grain refroidit, puis il part chez vous en 48 heures.",
    "Moulu ou en grains, pour l’expresso ou le filtre : vous choisissez votre mouture à la commande.",
    "Et pour votre première commande, utilisez le code KAWA15 : 15 % de remise."
  ];
  var BAG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7.5 7.5V7a4.5 4.5 0 0 1 9 0v.5H20l-1 13.5H5L4 7.5h3.5Zm1.6 0h5.8V7a2.9 2.9 0 0 0-5.8 0v.5Zm-3.4 1.6.8 10.3h11l.8-10.3H5.7Z"/></svg>';
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var state = { ok: false, cart: 0, sound: "normal", expl: true };

  /* ---------- La boutique ---------- */
  function store(ok) {
    var h = "";
    h += ok
      ? '<a class="k-skip" href="#k-main">Aller au contenu</a><div class="k-announce"><p>Livraison offerte dès 35 € · <strong>-15 % sur votre première commande avec le code KAWA15</strong></p></div>'
      : '<div class="k-announce"><div>Livraison offerte dès 35 €</div></div>';
    // en-tête
    var nav = NAV.map(function (n) { return ok ? '<li><a href="#cafes">' + n + "</a></li>" : '<a href="#cafes">' + n + "</a>"; }).join("");
    h += ok ? '<header class="k-head"><div class="k-head__in">' : '<div class="k-head"><div class="k-head__in">';
    if (ok) h += '<button type="button" class="k-burger" aria-expanded="false" aria-controls="k-menu" data-burger><span class="k-burger__bars" aria-hidden="true"></span>Menu</button>';
    h += ok ? '<nav class="k-nav" id="k-menu" aria-label="Menu principal"><ul>' + nav + "</ul></nav>" : '<div class="k-nav">' + nav + "</div>";
    h += ok
      ? '<a class="k-logo" href="#k-main" aria-label="Kawa, torréfacteur à Lyon, accueil"><span aria-hidden="true">KAWA</span><small aria-hidden="true">TORRÉFACTEUR · LYON</small></a>'
      : '<a class="k-logo" href="#"><span>KAWA</span><small>TORRÉFACTEUR · LYON</small></a>';
    h += ok
      ? '<button type="button" class="k-cart" data-cart-btn aria-label="Panier, ' + cartLabel() + '">' + BAG + '<span aria-hidden="true" data-count>' + state.cart + "</span></button>"
      : '<a class="k-cart" href="#panier">( <span data-count>' + state.cart + "</span> )</a>";
    h += "</div>" + (ok ? "</header>" : "</div>");

    h += ok ? '<main id="k-main" tabindex="-1">' : '<div class="k-main">';
    // hero : la vidéo est l'élément principal
    var heroP = "Des cafés de spécialité, torréfiés deux fois par semaine dans notre atelier de la Croix-Rousse.";
    if (ok) {
      h += '<section class="k-vhero" aria-labelledby="k-hero-t"><div class="k-vhero__txt"><h1 id="k-hero-t">Torréfié à Lyon, livré en 48 h</h1><p>' + heroP + '</p>' +
        '<button type="button" class="k-btn" data-play>Notre torréfaction en 24 secondes</button>' +
        '<p class="k-hint">Sous-titres activés. La transcription complète est sous la vidéo.</p></div>' +
        '<div class="k-video__box k-vhero__video"><video data-video controls preload="metadata" playsinline poster="' + F("media/kawa-torrefaction-poster.jpg") + '" aria-describedby="k-transcript-t">' +
        '<source src="' + F("media/kawa-torrefaction.mp4") + '" type="video/mp4">' +
        '<track kind="captions" srclang="fr" label="Français" src="' + F("media/kawa-torrefaction.fr.vtt") + '" default></video></div>' +
        '<details class="k-transcript k-vhero__tr" open><summary id="k-transcript-t">Transcription de la vidéo</summary><div>' +
        TRANSCRIPT.map(function (t) { return "<p>" + t + "</p>"; }).join("") + "</div></details></section>";
    } else {
      h += '<div class="k-vhero"><div class="k-vhero__txt"><div class="k-h1">Torréfié à Lyon, livré en 48 h</div><div class="k-p">' + heroP + '</div>' +
        '<a class="k-btn" href="#k-video" data-play>Notre torréfaction en 24 secondes</a><div class="k-hint">Montez le son !</div></div>' +
        '<div class="k-video__box k-vhero__video" id="k-video"><video data-video data-autoplay controls preload="auto" playsinline poster="' + F("media/kawa-torrefaction-poster.jpg") + '">' +
        '<source src="' + F("media/kawa-torrefaction.mp4") + '" type="video/mp4"></video></div></div>';
    }
    // produits
    h += ok ? '<section class="k-shop" id="cafes" aria-labelledby="k-shop-t"><div class="k-sechead"><h2 id="k-shop-t">Nos cafés et accessoires</h2><a href="#cafes">Voir toute la boutique</a></div><ul class="k-grid">'
            : '<div class="k-shop" id="cafes"><div class="k-sechead"><div class="k-h2">Nos cafés et accessoires</div><a href="#cafes">Tout voir ›</a></div><div class="k-grid">';
    PRODUCTS.forEach(function (p) {
      var badge = p.badge ? '<span class="k-badge">' + p.badge + "</span>" : "";
      var price = ok && p.old ? '<span class="k-sr">Prix soldé : </span>' + p.price + ' <s><span class="k-sr">au lieu de </span>' + p.old + "</s>" : p.price + (p.old ? " <s>" + p.old + "</s>" : "");
      h += ok ? '<li class="k-card">' : '<div class="k-card">';
      h += '<div class="k-card__media"><img src="' + F(p.img) + '"' + (ok ? ' alt="' + esc(p.alt) + '"' : "") + ' loading="lazy">' + badge + "</div>";
      h += ok ? '<h3 class="k-card__name"><a href="#cafes">' + p.name + "</a></h3>" : '<div class="k-card__name"><a href="#cafes">' + p.name + "</a></div>";
      h += '<p class="k-card__sub">' + p.sub + '</p><p class="k-card__price">' + price + "</p>";
      h += ok
        ? '<button type="button" class="k-add" data-add="' + p.id + '">Ajouter au panier<span class="k-sr"> : ' + p.name + "</span></button></li>"
        : '<button type="button" class="k-add" data-add="' + p.id + '">Ajouter</button></div>';
    });
    h += ok ? "</ul></section>" : "</div></div>";

    // atelier
    if (ok) {
      h += '<section class="k-atelier" aria-labelledby="k-atelier-t"><img src="' + F("img/atelier-latte.jpg") + '" alt="Un barista verse du lait dans un café et dessine un cœur" loading="lazy">' +
        '<div class="k-atelier__txt"><h2 id="k-atelier-t">Atelier dégustation, le samedi matin</h2><p>Deux heures pour goûter nos cafés et apprendre l’extraction. 35 € par personne, café et viennoiseries compris.</p>' +
        '<form class="k-form" data-book novalidate><div class="k-field"><label for="k-date">Date</label><select id="k-date"><option>Samedi 10 janvier, 10 h</option><option>Samedi 17 janvier, 10 h</option><option>Samedi 24 janvier, 10 h</option></select></div>' +
        '<div class="k-field"><label for="k-nb">Nombre de personnes</label><select id="k-nb"><option>1</option><option>2</option><option>3</option><option>4</option></select></div>' +
        '<div class="k-field k-field--wide"><label for="k-mail">Adresse e-mail</label><input id="k-mail" type="email" autocomplete="email" aria-describedby="k-mail-err"><p class="k-err" id="k-mail-err"></p></div>' +
        '<button type="submit" class="k-btn">Réserver en ligne</button></form><p class="k-ok" data-book-ok></p>' +
        '<p class="k-contact">Vous préférez nous écrire ? Formulaire de contact, chat en direct ou e-mail : on répond en moins de 24 h. Par téléphone aussi, au 04 99 00 18 42.</p></div></section>';
    } else {
      h += '<div class="k-atelier"><img src="' + F("img/atelier-latte.jpg") + '" loading="lazy"><div class="k-atelier__txt"><div class="k-h2">Atelier dégustation, le samedi matin</div>' +
        '<div class="k-p">Deux heures pour goûter nos cafés et apprendre l’extraction. 35 € par personne, café et viennoiseries compris.</div>' +
        '<div class="k-phone">Réservation uniquement par téléphone<br><a href="tel:+33499001842" data-phone>04 99 00 18 42</a></div></div></div>';
    }

    // newsletter
    h += ok
      ? '<section class="k-news" aria-labelledby="k-news-t"><h2 id="k-news-t">Le journal du torréfacteur</h2><p>Nos nouveaux cafés et nos ateliers, une fois par mois.</p><form class="k-news__form" data-news novalidate><label for="k-nmail">Adresse e-mail</label><div class="k-news__row"><input id="k-nmail" type="email" autocomplete="email" aria-describedby="k-nmail-err"><button type="submit" class="k-btn k-btn--coral">S’inscrire</button></div><p class="k-err" id="k-nmail-err"></p></form><p class="k-ok" data-news-ok></p></section>'
      : '<div class="k-news"><div class="k-h2">Le journal du torréfacteur</div><div class="k-p">Nos nouveaux cafés et nos ateliers, une fois par mois.</div><div class="k-news__form"><div class="k-news__row"><input type="email" placeholder="E-mail" data-news-input><button type="button" class="k-btn k-btn--coral" data-news-ko>OK</button></div></div></div>';

    h += ok ? "</main>" : "</div>";
    // pied de page
    var COLS = [["Boutique", ["Cafés en grains", "Cafés moulus", "Accessoires"]], ["Kawa", ["Notre histoire", "Nos ateliers", "Le journal"]], ["Aide", ["Livraison et retours", "Nous contacter", "Accessibilité"]]];
    h += ok ? '<footer class="k-foot"><div class="k-foot__cols">' : '<div class="k-foot"><div class="k-foot__cols">';
    COLS.forEach(function (c) {
      h += ok ? '<div><h2>' + c[0] + "</h2><ul>" + c[1].map(function (l) { return '<li><a href="#cafes">' + l + "</a></li>"; }).join("") + "</ul></div>"
              : '<div><div class="k-foot__h">' + c[0] + "</div>" + c[1].map(function (l) { return '<a href="#cafes">' + l + "</a>"; }).join("") + "</div>";
    });
    h += '</div><p class="k-foot__legal">© 2026 Kawa. Marque fictive : boutique de démonstration créée par Norma Access.</p>' + (ok ? "</footer>" : "</div>");
    h += ok ? '<div class="k-sr" role="status" data-live></div><div class="k-toast" data-toast aria-hidden="true"></div>' : "";
    return h;
  }
  function cartLabel() { return state.cart + (state.cart > 1 ? " articles" : " article"); }

  /* ---------- Coquille de la démo ---------- */
  root.className = "kd";
  root.innerHTML =
    '<div class="kd-bar" role="region" aria-label="Commandes de la démonstration"><div class="kd-bar__in">' +
      '<p class="kd-brand"><strong>Norma Access</strong><span>Démo · handicap auditif</span></p>' +
      '<div class="kd-seg" role="group" aria-label="Version du site">' +
        '<button type="button" data-ver="ko" aria-pressed="true">Inaccessible</button>' +
        '<button type="button" data-ver="ok" aria-pressed="false">Accessible</button></div>' +
      '<div class="kd-tools" role="group" aria-label="Simulations">' +
        '<button type="button" data-sound="deaf" aria-pressed="false">Son coupé (surdité)</button>' +
        '<button type="button" data-sound="hard" aria-pressed="false">Son étouffé (malentendant)</button>' +
        '<button type="button" data-expl aria-pressed="true">Explications</button></div>' +
    "</div></div>" +
    '<div class="kd-stage"><div class="k" data-store></div></div>' +
    '<div class="kd-note" data-note role="status" aria-live="polite" hidden><p class="kd-note__tag" data-note-tag></p><p class="kd-note__txt" data-note-txt></p><button type="button" class="kd-note__x" data-note-x aria-label="Fermer l’explication">×</button></div>';

  var stEl = root.querySelector("[data-store]");
  var bar = root.querySelector(".kd-bar");
  var note = root.querySelector("[data-note]");

  /* ---------- Son : simulation surdité / malentendant ---------- */
  var actx = null, master = null, lp = null, hs = null, srcFor = null;
  function audio() {
    if (actx) return actx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    master = actx.createGain();
    lp = actx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 20000; lp.Q.value = 0.5;
    hs = actx.createBiquadFilter(); hs.type = "highshelf"; hs.frequency.value = 1500; hs.gain.value = 0;
    master.connect(lp); lp.connect(hs); hs.connect(actx.destination);
    applySound();
    return actx;
  }
  function applySound() {
    if (!actx) return;
    var t = actx.currentTime;
    if (state.sound === "deaf") { master.gain.setTargetAtTime(0, t, 0.02); }
    else if (state.sound === "hard") { master.gain.setTargetAtTime(0.32, t, 0.05); lp.frequency.setTargetAtTime(650, t, 0.05); hs.gain.setTargetAtTime(-24, t, 0.05); }
    else { master.gain.setTargetAtTime(1, t, 0.05); lp.frequency.setTargetAtTime(20000, t, 0.05); hs.gain.setTargetAtTime(0, t, 0.05); }
  }
  function routeVideo(v) {
    // la vidéo passe par la chaîne de simulation (une seule source par élément)
    if (!v || v._routed || !actx || actx.state !== "running") return;
    try { var s = actx.createMediaElementSource(v); s.connect(master); v._routed = true; } catch (e) { /* lecture directe */ }
  }
  function ding() {
    if (!audio()) return;
    if (actx.state === "suspended") actx.resume();
    var t = actx.currentTime;
    [880, 1320].forEach(function (f, i) {
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0, t + i * 0.12); g.gain.linearRampToValueAtTime(0.25, t + i * 0.12 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.12 + 0.5);
      o.connect(g); g.connect(master); o.start(t + i * 0.12); o.stop(t + i * 0.12 + 0.55);
    });
  }

  /* ---------- Explications ---------- */
  var noteTimer;
  function explain(kind, txt) {
    if (!state.expl) return;
    note.className = "kd-note kd-note--" + kind;
    note.querySelector("[data-note-tag]").textContent = kind === "bad" ? "Ce que vit une personne sourde" : "Version accessible";
    note.querySelector("[data-note-txt]").textContent = txt;
    note.hidden = false;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { note.hidden = true; }, 9000);
  }
  note.querySelector("[data-note-x]").addEventListener("click", function () { note.hidden = true; });

  /* ---------- Rendu ---------- */
  var io = null;
  function render() {
    stEl.className = "k " + (state.ok ? "k--ok" : "k--ko");
    stEl.innerHTML = store(state.ok);
    stEl.style.setProperty("--kd-top", bar.offsetHeight + "px");
    root.querySelectorAll("[data-ver]").forEach(function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-ver") === "ok") === state.ok)); });
    var v = stEl.querySelector("[data-video]");
    if (actx) routeVideo(v);
    v.addEventListener("play", function () { routeVideo(v); });
    v.addEventListener("ended", function () {
      if (state.ok) explain("good", "Sous-titres synchronisés et transcription : le message et le code KAWA15 sont lisibles par tout le monde (RGAA 4.1 et 4.3).");
      else explain("bad", "Pas de sous-titres, pas de transcription : la personne n’a rien compris à la vidéo, ni l’histoire, ni le code -15 % KAWA15 qui n’est donné qu’à l’oral (RGAA 4.1 et 4.3).");
    });
    // version inaccessible : la vidéo démarre seule, avec le son, dès qu'elle est visible
    if (io) io.disconnect();
    if (!state.ok && "IntersectionObserver" in window) {
      io = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (x.isIntersecting && x.intersectionRatio > 0.6 && v.paused && !v._autoplayed) {
            v._autoplayed = true;
            routeVideo(v);
            var p = v.play();
            var withSound = function () { explain("bad", "La vidéo démarre seule, avec le son, sans prévenir (RGAA 4.10). Et sans sous-titres : une personne sourde ne sait même pas qu’on lui parle."); };
            var muted = function () { explain("bad", "La vidéo démarre seule, sans sous-titres ni transcription : une personne sourde voit des images, mais ne sait pas ce qui est dit (RGAA 4.1 et 4.3)."); };
            if (p && p.then) p.then(withSound, function () { v.muted = true; v.play().then(muted, function () {}); });
            else withSound();
          }
        });
      }, { threshold: [0.6] });
      io.observe(v);
    }
  }

  var toastTimer;
  function addToCart(id) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    state.cart += 1;
    stEl.querySelectorAll("[data-count]").forEach(function (c) { c.textContent = state.cart; });
    ding();
    if (state.ok) {
      var b = stEl.querySelector("[data-cart-btn]"); if (b) b.setAttribute("aria-label", "Panier, " + cartLabel());
      var msg = "Ajouté au panier : " + p.name + ". Panier : " + cartLabel() + ".";
      var live = stEl.querySelector("[data-live]"); live.textContent = ""; setTimeout(function () { live.textContent = msg; }, 50);
      var t = stEl.querySelector("[data-toast]"); t.textContent = "✓ Ajouté au panier : " + p.name; t.classList.add("is-on");
      clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 3200);
      explain("good", "Un message visible confirme l’ajout, en plus du son. Il est aussi annoncé aux lecteurs d’écran.");
    } else {
      explain("bad", "Seul un petit « ding » confirme l’ajout au panier. Sans le son, impossible de savoir si ça a marché (WCAG 1.3.3).");
    }
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  stEl.addEventListener("click", function (e) {
    var t = e.target;
    var add = t.closest("[data-add]");
    if (add) { addToCart(add.getAttribute("data-add")); return; }
    var pl = t.closest("[data-play]");
    if (pl) {
      e.preventDefault();
      var vid = stEl.querySelector("[data-video]");
      vid.muted = false;
      routeVideo(vid);
      var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
      if (state.ok) vid.focus({ preventScroll: true });
      return;
    }
    if (t.closest("[data-phone]")) {
      e.preventDefault();
      explain("bad", "La réservation se fait uniquement par téléphone : une personne sourde ou malentendante ne peut pas réserver.");
      return;
    }
    var bg = t.closest("[data-burger]");
    if (bg) { var o = bg.getAttribute("aria-expanded") !== "true"; bg.setAttribute("aria-expanded", String(o)); stEl.querySelector(".k-nav").classList.toggle("is-open", o); return; }
    if (t.closest("[data-news-ko]")) {
      var inp = stEl.querySelector("[data-news-input]");
      inp.classList.toggle("is-bad", !validEmail(inp.value.trim()));
      return;
    }
    var a = t.closest('a[href^="#"]');
    if (a) {
      e.preventDefault();
      var id = a.getAttribute("href").slice(1), d = id && stEl.querySelector("#" + id);
      if (d) { d.scrollIntoView({ block: "start" }); if (id === "k-main") d.focus({ preventScroll: true }); }
    }
  });
  stEl.addEventListener("submit", function (e) {
    var f = e.target; e.preventDefault();
    var inp = f.querySelector('input[type="email"]'), err = f.querySelector(".k-err");
    var okEl = f.hasAttribute("data-book") ? stEl.querySelector("[data-book-ok]") : stEl.querySelector("[data-news-ok]");
    var v = inp.value.trim();
    if (!validEmail(v)) {
      inp.setAttribute("aria-invalid", "true");
      err.textContent = v ? "Cette adresse e-mail n’est pas valide. Exemple : prenom@domaine.fr" : "Saisissez votre adresse e-mail.";
      okEl.textContent = ""; inp.focus();
      return;
    }
    inp.removeAttribute("aria-invalid"); err.textContent = "";
    okEl.setAttribute("role", "status");
    if (f.hasAttribute("data-book")) {
      okEl.textContent = "Demande envoyée pour le " + stEl.querySelector("#k-date").value.toLowerCase() + ". Vous recevez la confirmation par e-mail.";
      explain("good", "Réservation possible en ligne, par écrit. Le téléphone reste proposé, mais il n’est plus le seul moyen.");
    } else {
      okEl.textContent = "Merci ! Votre inscription est confirmée.";
    }
    f.reset();
  });

  /* ---------- Barre de la démo ---------- */
  bar.addEventListener("click", function (e) {
    var v = e.target.closest("[data-ver]");
    if (v) { var ok = v.getAttribute("data-ver") === "ok"; if (ok !== state.ok) { state.ok = ok; note.hidden = true; render(); } return; }
    var s = e.target.closest("[data-sound]");
    if (s) {
      var mode = s.getAttribute("data-sound");
      state.sound = state.sound === mode ? "normal" : mode;
      bar.querySelectorAll("[data-sound]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-sound") === state.sound)); });
      audio();
      var go = function () { routeVideo(stEl.querySelector("[data-video]")); applySound(); };
      if (actx && actx.state === "suspended") actx.resume().then(go, go); else go();
      return;
    }
    var x = e.target.closest("[data-expl]");
    if (x) { state.expl = !state.expl; x.setAttribute("aria-pressed", String(state.expl)); if (!state.expl) note.hidden = true; }
  });

  window.addEventListener("resize", function () { stEl.style.setProperty("--kd-top", bar.offsetHeight + "px"); });
  render();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { root.classList.add("is-ready"); stEl.style.setProperty("--kd-top", bar.offsetHeight + "px"); });
  else root.classList.add("is-ready");
})();
