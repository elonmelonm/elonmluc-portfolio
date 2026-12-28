import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getLang } from '../lib/lang';

// Menu commun à toutes les pages publiques. Parcours et Contact sont des sections de l'accueil.
export default function SiteNav({ className }: { className?: string }) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const accueil = pathname === '/';
  const autre = getLang(i18n.language) === 'fr' ? 'en' : 'fr';

  return (
    <nav aria-label={t('site.nav.label')} className={className}>
      <Link to={accueil ? '/#accueil' : '/'}>elonm.luc</Link>
      <Link className="nav-lien" to={accueil ? '/#projets' : '/projects'} aria-current={pathname === '/projects' ? 'page' : undefined}>{t('site.nav.projects')}</Link>
      <Link className="nav-lien" to="/services" aria-current={pathname === '/services' ? 'page' : undefined}>{t('site.nav.services')}</Link>
      <Link className="nav-lien" to="/#parcours">{t('site.nav.journey')}</Link>
      <Link className="nav-lien" to="/#contact">{t('site.nav.contact')}</Link>
      <button type="button" lang={autre} onClick={() => i18n.changeLanguage(autre)} aria-label={t('site.nav.lang')}>
        {autre.toUpperCase()}
      </button>
    </nav>
  );
}
