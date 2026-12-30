/**
 * Moteur de l'accueil : un écran fixe où chaque section entre à sa façon selon le défilement,
 * et le portrait d'ouverture dessiné dans un canvas.
 * Le composant Home fournit le HTML ; ce fichier ne fait que déplacer et colorer.
 */
import { prefersReducedMotion } from './motion';

type Couple = [number, number];
type Entree = 'zoom' | 'droite' | 'vertical' | 'fondu' | 'volet' | 'rideau';

// ---------- Réglages faciles à changer ----------
const ROUGE = [192, 17, 25];
const NOIR = [11, 11, 12];
const CONTOUR = '#ffffff';
const EPAISSEUR = 1.6;
const PRENOM = 'ELONM';
// [départ, arrivée] pour ordinateur puis mobile
const PHOTO: Couple[] = [[1.15, 0.92], [1.04, 0.92]];
const NOM: Couple[] = [[0.78, 1.04], [0.84, 1.04]];
const ARRET = 0.4; // la photo se fige et commence à fondre
const VISAGE = 0.236; // hauteur du visage dans la photo
const HERO = 2.2; // durée de l'accueil, en hauteurs d'écran
// Temps passé sur chaque section, en hauteurs d'écran
const PAUSE: Record<string, number> = { apropos: 1.1, projets: 2.6, methode: 1.5, parcours: 2.4, competences: 0.8, contact: 0.35 };
// zoom : suite de l'accueil ; droite : glisse de la gauche vers la droite ; volet : se dévoile de gauche à droite ;
// rideau : la section d'avant se lève
const ENTREE: Record<string, Entree> = {
  apropos: 'zoom', projets: 'droite', methode: 'vertical', parcours: 'fondu', competences: 'volet', contact: 'rideau',
};
const DUREE: Record<Entree, number> = { zoom: 0.5, droite: 0.95, vertical: 1, fondu: 0.75, volet: 0.95, rideau: 1 };
// -------------------------------------------------

interface Scene {
  e: HTMLElement;
  id: string;
  in: HTMLElement | null;
  vue: HTMLElement | null;
  type?: Entree;
  T: number; // durée de l'entrée (px)
  d: number; // début de la pause (px)
  l: number; // longueur de la pause (px)
  trop: number; // ce qui dépasse de l'écran
  a: number; // avancement dans la pause, 0 à 1
  v: boolean; // visible
}

export interface Moteur {
  aller: (id: string, behavior?: ScrollBehavior) => void;
  detruire: () => void;
}

const borne = (v: number) => Math.min(1, Math.max(0, v));
const doux = (v: number) => { const x = borne(v); return x * x * (3 - 2 * x); };
const sort = (v: number) => 1 - (1 - borne(v)) ** 4;
const mix = ([a, b]: Couple, q: number) => a + (b - a) * q;

// intro.debut : heure de la première apparition, gardée d'un montage à l'autre pour ne pas rejouer l'ouverture.
export function monterScenes(racine: HTMLElement, photo: string, intro: { debut?: number } = {}): Moteur {
  const $ = <T extends HTMLElement>(s: string) => racine.querySelector<T>(s)!;
  const tous = <T extends HTMLElement>(s: string) => [...racine.querySelectorAll<T>(s)];
  const calme = prefersReducedMotion();
  const arret = new AbortController();
  const { signal } = arret;

  const boite = $('#scenes');
  const accueil = $('#accueil');
  const piste = $('#piste');
  const menu = $('#scenes > nav');
  const lame = $('#lame');
  const scenes: Scene[] = tous('.scene').map((e) => ({
    e, id: e.id, in: e.querySelector<HTMLElement>('.in'), vue: e.querySelector<HTMLElement>('.vue'),
    T: 0, d: 0, l: 0, trop: 0, a: 0, v: false,
  }));
  const scene = (id: string) => scenes.find((s) => s.id === id)!;

  const mots = tous('#phrase span');
  const etapes = tous('#etapes > li');
  const articles = tous('#pj > article');
  const onglets = tous('#onglets > button');
  let ongletVu = -1;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lignes = tous('#lignes button');
  const fiches = tous('#fiches > article');

  // ---------- Contenus qui avancent avec le défilement ----------
  const poste = (n: number) => lignes.forEach((b, i) => {
    b.classList.toggle('vu', i <= n);
    b.classList.toggle('on', i === n);
    b.setAttribute('aria-pressed', String(i === n));
    fiches[i]?.classList.toggle('on', i === n);
  });
  const versPart = (id: string, i: number, n: number) => {
    const s = scene(id);
    scrollTo({ top: s.d + (s.l * (i + 0.5)) / n, behavior: 'smooth' });
  };
  onglets.forEach((b, i) => b.addEventListener('click', () => versPart('projets', i, onglets.length), { signal }));
  lignes.forEach((b, i) => b.addEventListener('click', () => (calme ? poste(i) : versPart('parcours', i, lignes.length)), { signal }));
  poste(calme ? lignes.length - 1 : 0);

  // ---------- Accueil : photo et prénom (canvas) ----------
  const cv = $<HTMLCanvasElement>('#c');
  const x = cv.getContext('2d')!;
  const tampon = document.createElement('canvas');
  const t2 = tampon.getContext('2d')!;
  let visage: HTMLImageElement | null = null;
  let W = 0, H = 0, D = 1, mobile = false, F = 0, pivot = 0, centre = 0, plein = 1;
  let lettres: { c: string; x: number; e: number; n: number }[] = [];
  let p = 0, sx = 0, sy = 0, tx = 0, ty = 0;

  function mesure() {
    const b = accueil.getBoundingClientRect();
    W = b.width; H = b.height; D = Math.min(devicePixelRatio || 1, 2); mobile = W <= 820;
    for (const k of [cv, tampon]) { k.width = Math.round(W * D); k.height = Math.round(H * D); }
    F = mobile ? W * 0.41 : Math.min(W * 0.38, H * 0.7);
    x.font = `400 ${F}px Anton,Impact,sans-serif`;
    lettres = [];
    const e = Math.min(1, (W * 0.94) / (x.measureText(PRENOM).width + F * 0.02 * PRENOM.length));
    let q = 0;
    for (const c of PRENOM) { lettres.push({ c, x: q, e, n: lettres.length }); q += (x.measureText(c).width + F * 0.02) * e; }
    centre = (q - F * 0.02 * e) / 2;
    // Le zoom vise la jambe gauche du N : à la fin, elle remplit l'écran.
    const N = lettres[3];
    pivot = N.x + F * 0.1 * N.e;
    plein = 1.35 * Math.max((W + 40) / (F * 0.15 * N.e), (H + 40) / (F * 0.84));
  }

  function ecrit(k: CanvasRenderingContext2D, contour: boolean, encre: string, fx: number, cy: number, age: number, g: number) {
    k.font = x.font; k.textBaseline = 'alphabetic'; k.fillStyle = encre;
    k.strokeStyle = CONTOUR; k.lineWidth = EPAISSEUR / g; k.lineJoin = 'round';
    for (const l of lettres) {
      const gauche = fx + (l.x - pivot) * g;
      if (gauche > W + 4 || gauche + F * 0.62 * g < -4) continue;
      const e = calme ? 1 : sort((age - l.n * 70) / 1000);
      k.globalAlpha = e;
      k.save();
      k.translate(fx - sx * 14, cy + (1 - e) * F * 0.35 - sy * 7);
      k.scale(g, g);
      k.translate(l.x - pivot, F * 0.43);
      k.scale(l.e, 1);
      if (contour) k.strokeText(l.c, 0, 0); else k.fillText(l.c, 0, 0);
      k.restore();
    }
    k.globalAlpha = 1;
  }

  function dessine(now: number) {
    if (!visage || !W) return;
    const age = calme ? 1e5 : now - (intro.debut ?? now);
    const e = calme ? 1 : sort((age - 250) / 1300);
    const r = visage.width / visage.height;
    const m = mobile ? 1 : 0;
    const q = doux(p / ARRET);
    const u = borne((p - ARRET * 0.8) / (0.94 - ARRET * 0.8));
    const c = doux(u);

    const h0 = mobile ? Math.min(H * 0.78, W * 1.5) : Math.min(H * 0.84, W * 1.18);
    const bas0 = H + 4 - (mobile ? H * 0.09 : 0);
    const y0 = bas0 - h0 + h0 * VISAGE;
    const bas = bas0 + (H + 4 - bas0) * q;
    const h = h0 * mix(PHOTO[m], q);
    const haut = bas - h;
    const yv = haut + h * VISAGE;
    const g0 = mix(NOM[m], q);
    const g = g0 * Math.pow(plein / g0, Math.pow(u, 1.35));
    const cy0 = yv + ((76 + F * 0.49 - y0) * h) / h0;
    const cy = cy0 + (H * 0.5 - cy0) * c;
    const fx = W / 2 + (pivot - centre) * g0 * (1 - c);

    const z = (1 + (calme ? 0 : 0.004 * Math.sin(now / 830))) * (1.05 - 0.05 * e);
    const hh = h * z, w = hh * r, ix = W / 2 - w / 2 + sx * 11, iy = bas - hh + sy * 4 + (1 - e) * h * 0.1;
    const nr = doux((u - 0.12) / 0.62);
    const encre = `rgb(${ROUGE.map((v, i) => Math.round(v + (NOIR[i] - v) * nr))})`;
    accueil.style.setProperty('--c', (1 - doux((p - 0.2) / 0.16)).toFixed(3));
    accueil.classList.toggle('fondu', p > 0.36);

    x.setTransform(D, 0, 0, D, 0, 0);
    x.clearRect(0, 0, W, H);
    // 1. lettres pleines derrière
    ecrit(x, false, encre, fx, cy, age, g);
    if (u > 0.97) { x.fillStyle = encre; x.fillRect(0, 0, W, H); }

    // 2. photo et son ombre
    x.globalAlpha = e * (1 - doux((p - ARRET) / 0.26));
    const ox = W / 2 - sx * 16, oy = haut + h * 0.55;
    const o = x.createRadialGradient(ox, oy, 0, ox, oy, w * 0.68);
    o.addColorStop(0, `rgba(0,0,0,${(0.46 * (1 - c)).toFixed(3)})`);
    o.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = o;
    x.fillRect(0, 0, W, H);
    x.drawImage(visage, ix, iy, w, hh);

    t2.setTransform(D, 0, 0, D, 0, 0);
    // Reflet qui traverse la photo de temps en temps
    const f = ((age - 1500) % 8000) / 3200;
    if (!calme && f > 0 && f < 1) {
      t2.globalCompositeOperation = 'source-over';
      t2.clearRect(0, 0, W, H);
      const gx = ix - w * 0.5 + f * w * 2;
      const l = t2.createLinearGradient(gx - w * 0.22, 0, gx + w * 0.22, h * 0.12);
      l.addColorStop(0, '#fff0'); l.addColorStop(0.5, '#fff9'); l.addColorStop(1, '#fff0');
      t2.fillStyle = l;
      t2.fillRect(0, 0, W, H);
      t2.globalCompositeOperation = 'destination-in';
      t2.drawImage(visage, ix, iy, w, hh);
      x.globalCompositeOperation = 'soft-light';
      x.drawImage(tampon, 0, 0, W, H);
      x.globalCompositeOperation = 'source-over';
    }

    // 3. contour des mêmes lettres, écrêté sur la silhouette
    t2.globalCompositeOperation = 'source-over';
    t2.clearRect(0, 0, W, H);
    ecrit(t2, true, encre, fx, cy, age, g);
    t2.globalCompositeOperation = 'destination-in';
    t2.drawImage(visage, ix, iy, w, hh);
    x.drawImage(tampon, 0, 0, W, H);
    x.globalAlpha = 1;
  }

  // ---------- Déroulé ----------
  let VH = 0, y = 0, actif = -1;

  function plan() {
    VH = boite.clientHeight;
    let q = 0;
    scenes.forEach((s, i) => {
      s.type = ENTREE[s.id];
      s.T = i && s.type ? DUREE[s.type] * VH : 0;
      s.trop = s.in ? Math.max(0, s.in.offsetHeight - VH) : 0;
      q += s.T;
      s.d = q;
      s.l = (i ? PAUSE[s.id] : HERO) * VH + s.trop * 1.15;
      q += s.l;
      s.e.style.zIndex = String(s.type === 'rideau' ? 0 : i + 1);
    });
    piste.style.height = `${q}px`;
  }

  function pose(now: number) {
    let k = 0, voileMenu = 0, bande = '';
    scenes.forEach((s, i) => {
      const n = scenes[i + 1];
      const t = i ? borne((y - (s.d - s.T)) / s.T) : 1; // entrée de cette section
      const q = n ? borne((y - (n.d - n.T)) / n.T) : 0; // entrée de la suivante
      s.v = t > 0 && q < 1 && !(n?.type === 'zoom' && q > 0);
      if (t >= 0.5) k = i;

      // Bande rouge : s'épaissit au milieu du passage, disparaît aux deux bouts
      if (t > 0 && t < 1) {
        const e = Math.sin(Math.PI * t) * 0.15, b = t * 100, h = (1 - t) * 100;
        if (s.type === 'droite' || s.type === 'volet') bande = `translate(${(b - (s.type === 'droite' ? e * 50 : 0)).toFixed(2)}%,0) scale(${e.toFixed(4)},1)`;
        if (s.type === 'vertical' || s.type === 'rideau') bande = `translate(0,${(h - (s.type === 'vertical' ? e * 50 : 0)).toFixed(2)}%) scale(1,${e.toFixed(4)})`;
      }
      if (t < 1 && (s.type === 'vertical' || s.type === 'rideau' || s.type === 'fondu')) voileMenu = Math.max(voileMenu, Math.min(1, t / 0.14, (1 - t) / 0.14));

      s.e.style.visibility = s.v ? 'visible' : 'hidden';
      if (!s.v) return;

      let dx = 0, dy = 0, o = 1, vo = 1, ech = 1, clip = 'none';
      if (s.type === 'zoom') { vo = doux(t); ech = 0.96 + 0.04 * vo; }
      if (s.type === 'droite') dx = -100 * (1 - t);
      if (s.type === 'vertical') dy = 100 * (1 - t);
      if (s.type === 'fondu') { o = doux((t - 0.32) / 0.36); vo = doux((t - 0.38) / 0.55); ech = 0.97 + 0.03 * vo; }
      if (s.type === 'volet' && t < 1) clip = `inset(0 ${(100 * (1 - t)).toFixed(2)}% 0 0)`;
      if (n && q) {
        if (n.type === 'droite') dx = 100 * q;
        if (n.type === 'vertical' || n.type === 'rideau') dy = -100 * q;
        if (n.type === 'fondu') { vo *= 1 - doux(q / 0.62); ech = 1 + 0.04 * q; }
      }
      s.e.style.transform = dx || dy ? `translate3d(${dx.toFixed(3)}%,${dy.toFixed(3)}%,0)` : 'none';
      s.e.style.opacity = o.toFixed(3);
      s.e.style.clipPath = clip;
      if (s.in && s.vue) {
        s.a = borne((y - s.d) / s.l);
        s.vue.style.opacity = vo.toFixed(3);
        s.in.style.transform = `translate3d(0,${(-s.trop * borne((s.a - 0.06) / 0.88)).toFixed(1)}px,0) scale(${ech.toFixed(4)})`;
      }
    });

    menu.style.opacity = (1 - voileMenu).toFixed(3);
    lame.style.visibility = bande ? 'visible' : 'hidden';
    if (bande) lame.style.transform = bande;
    menu.classList.toggle('clair', scenes[0].v);
    menu.classList.toggle('sur', y / scenes[0].l > (innerWidth <= 820 ? 0.7 : 0.52));
    if (k !== actif) { actif = k; scenes.forEach((s, i) => s.e.classList.toggle('on', i === k)); window.dispatchEvent(new CustomEvent('scene-active', { detail: scenes[k].id })); }

    const apropos = scene('apropos'), projets = scene('projets'), methode = scene('methode'), parcours = scene('parcours'), contact = scene('contact');
    if (apropos.v) {
      const n = Math.floor(apropos.a * 1.25 * mots.length + 0.5);
      mots.forEach((m, i) => { m.classList.toggle('lu', i < n); m.classList.toggle('tete', i === n - 1 && n <= mots.length); });
    }
    if (projets.v) {
      const n = Math.min(articles.length - 1, Math.floor(projets.a * articles.length));
      articles.forEach((a, i) => { a.classList.toggle('on', i === n); a.classList.toggle('passe', i < n); onglets[i]?.setAttribute('aria-current', String(i === n)); });
      // Sur téléphone, la ligne d'onglets glisse pour garder l'onglet actif visible.
      const o = onglets[n], rangee = o?.parentElement;
      if (n !== ongletVu && o && rangee && rangee.scrollWidth > rangee.clientWidth) rangee.scrollTo({ left: Math.max(0, o.offsetLeft - rangee.offsetLeft - 8), behavior: reduit ? 'auto' : 'smooth' });
      ongletVu = n;
    }
    if (methode.v) {
      const n = Math.min(etapes.length - 1, Math.floor(methode.a * etapes.length));
      etapes.forEach((e, i) => { e.classList.toggle('lu', methode.a > 0); e.classList.toggle('ici', i === n); });
    }
    if (parcours.v) poste(Math.min(lignes.length - 1, Math.floor(parcours.a * lignes.length)));
    contact.e.classList.toggle('casse', contact.v && y > contact.d - contact.T * 0.3);
    if (scenes[0].v && visage) { p = borne(y / scenes[0].l); dessine(now); }
  }

  let demande = 0;
  const image = (now: number) => {
    demande = 0;
    if (document.hidden || signal.aborted) return;
    y += (scrollY - y) * 0.13;
    if (Math.abs(scrollY - y) < 0.4) y = scrollY;
    sx += (tx - sx) * 0.07;
    sy += (ty - sy) * 0.07;
    pose(now);
    if (y !== scrollY || scenes[0].v) go();
  };
  const go = () => { if (!demande) demande = requestAnimationFrame(image); };

  // Section visée par l'adresse : on y revient après le chargement des polices, tant que la personne n'a pas défilé.
  let cible: string | null = null;
  function aller(id: string, behavior: ScrollBehavior = 'smooth') {
    const s = scenes.find((k) => k.id === id);
    if (!s) return;
    if (calme) { s.e.scrollIntoView({ behavior: 'instant' }); return; }
    const debutSection = !s.in || s.trop || id === 'projets' || id === 'parcours' || id === 'methode';
    scrollTo({ top: s.d + (debutSection ? 0 : s.l * 0.3), behavior });
    if (behavior === 'instant') { cible = id; y = scrollY; pose(performance.now()); go(); }
  }

  const charge = new Image();
  charge.onload = () => {
    document.fonts.load('100px Anton', PRENOM).catch(() => []).then(() => {
      if (signal.aborted) return;
      visage = charge;
      mesure();
      intro.debut ??= performance.now();
      if (calme) dessine(0); else go();
    });
  };
  charge.src = photo;

  if (calme) {
    articles.forEach((a) => a.classList.add('on'));
    addEventListener('resize', () => { if (visage) { mesure(); dessine(0); } }, { signal });
  } else {
    plan();
    y = scrollY;
    pose(performance.now());
    document.fonts.ready.then(() => {
      if (signal.aborted) return;
      plan();
      if (cible) aller(cible, 'instant'); else go();
    });
    for (const type of ['wheel', 'touchstart', 'keydown'] as const) addEventListener(type, () => { cible = null; }, { signal, passive: true });
    addEventListener('scroll', go, { signal, passive: true });
    document.addEventListener('visibilitychange', go, { signal });
    // Clavier : amener à l'écran la section de l'élément sélectionné
    boite.addEventListener('focusin', (e) => {
      const el = e.target as HTMLElement;
      const s = el.closest<HTMLElement>('.scene');
      if (s && scenes[actif]?.e !== s && el.matches(':focus-visible')) aller(s.id, 'instant');
    }, { signal });
    if (matchMedia('(hover:hover)').matches) {
      addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; if (scenes[0].v) go(); }, { signal });
    }
  }

  // Redimensionnement : on reste au même endroit de la même section
  let largeur = innerWidth, hauteur = boite.clientHeight;
  const taille = new ResizeObserver(() => {
    const h = boite.clientHeight;
    if (calme || !h || (h === hauteur && innerWidth === largeur)) return;
    const s = scenes[Math.max(0, actif)];
    const r = s.l ? (y - s.d) / s.l : 0;
    hauteur = h;
    largeur = innerWidth;
    plan();
    if (visage) mesure();
    if (scrollY > 10) { y = s.d + r * s.l; scrollTo({ top: y, behavior: 'instant' }); }
    go();
  });
  taille.observe(boite);

  return {
    aller,
    detruire: () => { arret.abort(); taille.disconnect(); cancelAnimationFrame(demande); },
  };
}
