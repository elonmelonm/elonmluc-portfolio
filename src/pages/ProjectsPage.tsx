import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../styles/base.css';
import '../styles/projets.css';
import Icon from '../components/Icon';
import Nuage from '../components/Nuage';
import SiteNav from '../components/SiteNav';
import { NUAGE_BOUTON } from '../data/nuage';
import { projets, projetsSecours, type Famille, type Projet } from '../data/projets';
import { useProfile } from '../hooks/useProfile';
import { useProjects } from '../hooks/useProjects';
import { getLang } from '../lib/lang';
import { prefersReducedMotion } from '../lib/motion';

type Filtre = 'tout' | Famille;
const FILTRES: Filtre[] = ['tout', 'web', 'mobile', 'hackathon', 'defi'];

const ouvrir = { target: '_blank', rel: 'noopener noreferrer' };

function Carte({ projet: p, grande }: { projet: Projet; grande?: 'g' | 'g inv' }) {
  const { t } = useTranslation();
  const image = p.image && <img src={p.image} width={1280} height={640} alt="" loading="lazy" />;
  return (
    <article className={`pr ${grande ?? ''}`}>
      {p.lien && <a className="im" href={p.lien} {...ouvrir} tabIndex={-1} aria-hidden="true">{image}</a>}
      {!p.lien && <span className="im">{image}</span>}
      <div>
        <h3>{p.nom}</h3>
        {p.phrase && <p className="ph">{p.phrase}</p>}
        <p>{p.texte}</p>
        <div className="l">
          {p.lien && <a className="b" href={p.lien} {...ouvrir}>{t(p.code ? 'site.projects.code' : 'site.projects.site')}</a>}
          {p.slug && <Link className="b" to={`/projects/${p.slug}`}>{t('site.projects.case')}</Link>}
        </div>
      </div>
    </article>
  );
}

// Rythme de la grille : un grand, deux petits, un grand inversé, deux petits... Un dernier seul passe en grand.
function rythme(i: number, n: number): 'g' | 'g inv' | undefined {
  if (n < 3) return undefined;
  const k = i % 6;
  if (k === 0) return 'g';
  if (k === 3) return 'g inv';
  const seul = i === n - 1 && (k === 1 || k === 4);
  return seul ? 'g' : undefined;
}

// Mur de captures qui défile derrière le titre
function Mur({ liste }: { liste: Projet[] }) {
  const vignettes = liste.flatMap((p) => p.vignette ?? []);
  return (
    <div id="mur" aria-hidden="true">
      {[0, 1, 2].map((col) => {
        const images = vignettes.filter((_, i) => i % 3 === col);
        return <div key={col}>{[...images, ...images].map((src, i) => <img key={i} src={src} alt="" />)}</div>;
      })}
    </div>
  );
}

const ProjectsPage = () => {
  const { t, i18n } = useTranslation();
  const lang = getLang(i18n.language);
  const { projects, loading, error } = useProjects();
  const { profile } = useProfile();
  const [filtre, setFiltre] = useState<Filtre>('tout');
  const [apercu, setApercu] = useState<string | null>(null);
  const page = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLDivElement>(null);
  const animee = useMemo(() => !prefersReducedMotion(), []);

  const liste = useMemo(() => (error ? projetsSecours(lang) : projets(projects, lang, true)), [projects, error, lang]);
  const produits = liste.filter((p) => (p.famille === 'web' || p.famille === 'mobile') && (filtre === 'tout' || p.famille === filtre));
  const hackathons = liste.filter((p) => p.famille === 'hackathon' && (filtre === 'tout' || filtre === 'hackathon'));
  const defis = liste.filter((p) => p.famille === 'defi' && (filtre === 'tout' || filtre === 'defi'));
  const nombre = (f: Filtre) => liste.filter((p) => f === 'tout' || p.famille === f).length;

  const choisir = (f: Filtre) => {
    setFiltre(f);
    if (f !== 'tout') requestAnimationFrame(() => page.current?.querySelector('#liste-projets')?.scrollIntoView({ behavior: animee ? 'smooth' : 'instant' }));
  };

  // Apparition des projets au défilement
  useEffect(() => {
    if (!animee) return;
    const oeil = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); oeil.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    page.current?.querySelectorAll('.pr:not(.vu)').forEach((c) => oeil.observe(c));
    return () => oeil.disconnect();
  }, [liste, filtre, animee]);

  // L'aperçu des défis suit la souris
  useEffect(() => {
    if (!apercu) return;
    const cacher = () => setApercu(null);
    window.addEventListener('scroll', cacher, { passive: true, once: true });
    return () => window.removeEventListener('scroll', cacher);
  }, [apercu]);
  const suivre = (e: React.PointerEvent, src: string | null) => {
    const el = image.current;
    if (e.pointerType !== 'mouse' || !el) return;
    const { offsetWidth: w, offsetHeight: h } = el;
    const haut = e.clientY - h - 26 < 8 ? e.clientY + 26 : e.clientY - h - 26;
    el.style.transform = `translate(${Math.min(innerWidth - w - 16, Math.max(16, e.clientX - w / 2))}px,${haut}px)`;
    setApercu(src);
  };

  return (
    <div className={`v2 js ${animee ? 'anime' : ''}`}>
      <div id="page" ref={page}>
        <header id="haut">
          <SiteNav />
          <Mur liste={liste} />
          <div className="large">
            <h1>{t('site.list.title')}</h1>
            <p>{t('site.list.intro')}</p>
            <div id="filtres" role="group" aria-label={t('site.list.filter')}>
              {FILTRES.filter((f) => f === 'tout' || nombre(f) > 0).map((f) => (
                <button key={f} type="button" aria-pressed={filtre === f} onClick={() => choisir(f)}>
                  {t(`site.list.${f}`)}{!loading && <span>{nombre(f)}</span>}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div id="liste-projets">
          {loading && <section className="jour"><div className="large" role="status">{t('site.list.loading')}</div></section>}

          {produits.length > 0 && (
            <section className="jour" aria-labelledby="q1">
              <div className="large">
                <h2 id="q1">{t('site.list.products')}</h2>
                <div className="gr">{produits.map((p, i) => <Carte key={p.cle} projet={p} grande={rythme(i, produits.length)} />)}</div>
              </div>
            </section>
          )}

          {hackathons.length > 0 && (
            <section className="nuit" aria-labelledby="q2">
              <div className="large">
                <h2 id="q2">{t('site.list.hacks')}</h2>
                <div className="gr">{hackathons.map((p) => <Carte key={p.cle} projet={p} />)}</div>
              </div>
            </section>
          )}

          {defis.length > 0 && (
            <section className="jour" aria-labelledby="q3">
              <div className="large">
                <h2 id="q3">{t('site.list.challenges')}</h2>
                <div id="liste" onPointerLeave={() => setApercu(null)}>
                  {defis.map((p) => (
                    <a key={p.cle} href={p.lien ?? undefined} {...ouvrir} onPointerMove={(e) => suivre(e, p.vignette)}>
                      {p.vignette && <img src={p.vignette} width={560} height={280} alt="" loading="lazy" />}
                      <b>{p.nom}</b><span>{p.phrase}</span><Icon name="i-arrow-right" />
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        <section className="nuit" id="fin" aria-labelledby="q4">
          <div className="large">
            <h2 id="q4">{t('site.contact.title')}</h2>
            <div className="d">
              <a className="nb" href={profile.whatsapp.href} {...ouvrir}>
                <Nuage trace={NUAGE_BOUTON} /><Icon name="i-whatsapp" /><span>{t('site.contact.talk')}</span>
              </a>
              <Link id="retour" to="/">{t('site.list.home')}</Link>
            </div>
          </div>
        </section>
      </div>
      <div id="apercu" className={apercu ? 'vu' : ''} ref={image} aria-hidden="true">{apercu && <img src={apercu} alt="" />}</div>
    </div>
  );
};

export default ProjectsPage;
