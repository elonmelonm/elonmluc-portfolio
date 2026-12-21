import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from '../Icon';
import Scene from './Scene';

const OUTILS: [icone: string, nom: string][] = [
  ['react', 'site.skills.react'], ['nextdotjs', 'Next.js'], ['vuedotjs', 'Vue.js'], ['typescript', 'TypeScript'], ['nodedotjs', 'Node.js'],
  ['laravel', 'Laravel'], ['fastapi', 'FastAPI'], ['django', 'Django'], ['flutter', 'Flutter'], ['kotlin', 'Kotlin'],
  ['postgresql', 'PostgreSQL'], ['mongodb', 'MongoDB'], ['docker', 'Docker'], ['git', 'Git'], ['figma', 'Figma'],
];

export default function SkillsScene() {
  const { t } = useTranslation();
  const outils = OUTILS.map(([icone, nom]) => (
    <li key={icone}><Icon name={`t-${icone}`} /><span>{nom.startsWith('site.') ? t(nom) : nom}</span></li>
  ));

  return (
    <Scene id="competences" fond="nuit" titre="t4">
      <div id="these">
        <h2 id="t4">{t('site.skills.title')}</h2>
        <div>
          <p>{t('site.skills.text')}</p>
          <p className="suite"><Link to="/skills">{t('site.skills.more')}</Link></p>
        </div>
      </div>
      <ul id="gestes">
        {[1, 2, 3, 4].map((n) => <li key={n}><h3>{t(`site.skills.s${n}`)}</h3><p>{t(`site.skills.t${n}`)}</p></li>)}
      </ul>
      {/* La liste est doublée pour défiler sans couture */}
      <div id="bande"><div><ul aria-label={t('site.skills.tools')}>{outils}</ul><ul aria-hidden="true">{outils}</ul></div></div>
    </Scene>
  );
}
