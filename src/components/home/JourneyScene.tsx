import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { echelle, type Etape } from '../../data/parcours';
import { getLang } from '../../lib/lang';
import { ecrirePeriode } from '../../lib/period';
import Scene from './Scene';

const variables = (v: Record<string, string | number>) => v as CSSProperties;

export default function JourneyScene({ etapes }: { etapes: Etape[] }) {
  const { t, i18n } = useTranslation();
  const lang = getLang(i18n.language);
  const { annees, place } = echelle(etapes);

  return (
    <Scene id="parcours" fond="jour" titre="t5">
      <div className="tete2">
        <h2 id="t5">{t('site.journey.title')}</h2>
        <Link to="/journey">{t('site.journey.more')}</Link>
      </div>
      <div id="frise" style={variables({ '--annees': annees.length })}>
        <div id="fiches">
          {etapes.map((e) => (
            <article key={e.cle}>
              <p className="da">
                {ecrirePeriode(e.periode, lang)}
                {e.periode.enCours && <b className={e.principal ? 'ac' : undefined}>{t('site.journey.current')}</b>}
              </p>
              <h3>{e.nom}</h3>
              <p className="ro">{e.role}</p>
              <p>{e.texte}</p>
            </article>
          ))}
        </div>
        <div>
          <div id="ans" aria-hidden="true">{annees.map((a) => <span key={a}>{a}</span>)}</div>
          <ol id="lignes">
            {etapes.map((e) => {
              const { gauche, largeur } = place(e.periode);
              // « dd » : la barre part du bord gauche, le nom s'écrit dedans ; « ac » : poste principal actuel
              const base = [gauche < 15 && 'dd', e.principal && 'ac'].filter(Boolean).join(' ');
              return (
                <li key={e.cle}>
                  <button type="button" className={base} style={variables({ '--a': `${gauche.toFixed(2)}%`, '--l': `${largeur.toFixed(2)}%` })}>
                    <span>{e.nom}</span><i />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Scene>
  );
}
