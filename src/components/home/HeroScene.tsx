import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function HeroScene() {
  const { t } = useTranslation();
  return (
    <header className="scene" id="accueil">
      <canvas id="c" role="img" aria-label={t('site.hero.portrait')} />
      <div className="txt">
        <h1>Elonm Luc Akakpo</h1>
        <p>{t('site.hero.role')}</p>
      </div>
      <div className="act">
        <Link className="b" to="/#projets">{t('site.hero.projects')}</Link>
        <Link className="b" to="/#contact">{t('site.hero.contact')}</Link>
      </div>
    </header>
  );
}
