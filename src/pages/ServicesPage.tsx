import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../styles/base.css';
import '../styles/projets.css';
import '../styles/services.css';
import Icon from '../components/Icon';
import Nuage from '../components/Nuage';
import SiteNav from '../components/SiteNav';
import { NUAGE_BOUTON } from '../data/nuage';
import { SERVICES, prix, type Devise } from '../data/services';
import { useProfile } from '../hooks/useProfile';
import { getLang } from '../lib/lang';
import { prefersReducedMotion } from '../lib/motion';

const ouvrir = { target: '_blank', rel: 'noopener noreferrer' };
const ETAPES = ['understand', 'prepare', 'build', 'launch'] as const;

const ServicesPage = () => {
  const { t, i18n } = useTranslation();
  const lang = getLang(i18n.language);
  const { profile } = useProfile();
  const [devise, setDevise] = useState<Devise>(lang === 'fr' ? 'xof' : 'eur');
  const page = useRef<HTMLDivElement>(null);
  const animee = useMemo(() => !prefersReducedMotion(), []);

  useEffect(() => setDevise(lang === 'fr' ? 'xof' : 'eur'), [lang]);

  // Apparition des cartes au défilement
  useEffect(() => {
    if (!animee) return;
    const oeil = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); oeil.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    page.current?.querySelectorAll('.sv:not(.vu)').forEach((c) => oeil.observe(c));
    return () => oeil.disconnect();
  }, [animee]);

  const devis = (nom: string) => `${profile.whatsapp.href}?text=${encodeURIComponent(t('site.services.message', { nom }))}`;

  return (
    <div className={`v2 js ${animee ? 'anime' : ''}`}>
      <div id="page" ref={page}>
        <header id="shaut">
          <SiteNav />
          <div className="large">
            <h1>{t('site.services.title')}</h1>
            <p>{t('site.services.intro')}</p>
            <div id="devise" role="group" aria-label={t('site.services.currency')}>
              {(['xof', 'eur'] as const).map((d) => (
                <button key={d} type="button" aria-pressed={devise === d} onClick={() => setDevise(d)}>{t(`site.services.${d}`)}</button>
              ))}
            </div>
          </div>
          <ol className="sx" aria-hidden="true">{ETAPES.map((e) => <li key={e}>{t(`site.services.steps.${e}`)}</li>)}</ol>
        </header>

        <section className="jour" id="sgrille" aria-label={t('site.services.title')}>
          <div className="large">
            <div className="grille">
              {SERVICES.map((s) => {
                const x = s[lang];
                return (
                  <article key={s.cle} className={`sv ${s.phare ? 'top' : ''}`}>
                    <div className="svh">
                      <span className="cat">{t(`site.services.groups.${s.groupe}`)}</span>
                      {s.phare && <span className="tag">{t('site.services.start')}</span>}
                    </div>
                    <h3>{x.nom}</h3>
                    <p className="sd">{x.texte}</p>
                    <div className="pz">
                      <span className="dp">{t('site.services.from')}</span>
                      <strong className="px">{prix(s, devise, lang)}</strong>
                    </div>
                    <a className="b" href={devis(x.nom)} {...ouvrir}>{t('site.services.quote')}<Icon name="i-arrow-right" className="ic fl" /></a>
                    <ul>
                      {x.inclus.map((i) => (
                        <li key={i}><svg className="ok" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>{i}</li>
                      ))}
                    </ul>
                    <p className="dl">{t('site.services.delay', { delai: x.delai })}</p>
                  </article>
                );
              })}
            </div>
            <p className="note">{t('site.services.note')}</p>
          </div>
        </section>

        <section className="nuit" id="fin" aria-labelledby="sq">
          <div className="large">
            <div>
              <h2 id="sq">{t('site.services.custom')}</h2>
              <p className="sfp">{t('site.services.custom_text')}</p>
            </div>
            <div className="d">
              <a className="nb" href={`${profile.whatsapp.href}?text=${encodeURIComponent(t('site.services.message_free'))}`} {...ouvrir}>
                <Nuage trace={NUAGE_BOUTON} /><Icon name="i-whatsapp" /><span>{t('site.contact.talk')}</span>
              </a>
              <Link id="retour" to="/">{t('site.list.home')}</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServicesPage;
