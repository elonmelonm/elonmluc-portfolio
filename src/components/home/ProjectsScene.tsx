import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Projet } from '../../data/projets';
import Icon from '../Icon';
import Scene from './Scene';

export default function ProjectsScene({ phares, total }: { phares: Projet[]; total: number }) {
  const { t } = useTranslation();
  return (
    <Scene id="projets" fond="jour" titre="t2">
      <div id="tete">
        <h2 id="t2">{t('site.projects.title')}</h2>
        <div id="onglets" role="group" aria-label={t('site.projects.choose')}>
          {phares.map((p) => <button key={p.cle} type="button">{p.nom}</button>)}
        </div>
      </div>
      <div id="pj">
        {phares.map((p) => (
          <article key={p.cle}>
            {p.image && <img src={p.image} width={1280} height={640} alt={t('site.projects.screen', { name: p.nom })} />}
            <div>
              <h3>{p.nom}</h3>
              <p>{p.phrase && `${p.phrase}. `}{p.texte}</p>
              <div className="l">
                {p.lien && <a className="b" href={p.lien} target="_blank" rel="noopener noreferrer">{t('site.projects.site')}</a>}
                {p.slug && <Link className="b" to={`/projects/${p.slug}`}>{t('site.projects.case')}</Link>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p id="tous">
        <Link className="b noir" to="/projects">{t('site.projects.all')} ({total}) <Icon name="i-arrow-right" className="ic fl" /></Link>
      </p>
    </Scene>
  );
}
