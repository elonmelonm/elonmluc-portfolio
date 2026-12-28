import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../styles/tabbar.css';

// Barre de navigation en bas de l'écran sur téléphone, comme dans une application.
type Onglet = 'accueil' | 'projets' | 'services' | 'parcours' | 'contact';

const ICONES: Record<Onglet, string> = {
  accueil: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  projets: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  services: 'M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM8 8h.01',
  parcours: 'M5 21V5M5 5h11l-2 4 2 4H5',
  contact: 'M4 5h16v11H9l-5 4z',
};

// Section de l'accueil → onglet allumé
const SECTION: Record<string, Onglet> = {
  accueil: 'accueil', apropos: 'accueil', projets: 'projets', methode: 'services',
  parcours: 'parcours', competences: 'parcours', contact: 'contact',
};

export default function TabBar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const accueil = pathname === '/';
  const [section, setSection] = useState<Onglet>('accueil');

  useEffect(() => {
    if (!accueil) return;
    const suivre = (e: Event) => setSection(SECTION[(e as CustomEvent<string>).detail] ?? 'accueil');
    window.addEventListener('scene-active', suivre);
    return () => window.removeEventListener('scene-active', suivre);
  }, [accueil]);

  const actif: Onglet | null = accueil ? section
    : pathname.startsWith('/projects') ? 'projets'
    : pathname === '/services' ? 'services'
    : pathname === '/journey' ? 'parcours'
    : pathname === '/contact' ? 'contact'
    : null;

  const liens: [Onglet, string, string][] = [
    ['accueil', accueil ? '/#accueil' : '/', t('site.nav.home')],
    ['projets', accueil ? '/#projets' : '/projects', t('site.nav.projects')],
    ['services', '/services', t('site.nav.services')],
    ['parcours', '/#parcours', t('site.nav.journey')],
    ['contact', '/#contact', t('site.nav.contact')],
  ];

  return (
    <nav className="tabbar" aria-label={t('site.nav.tabs')}>
      {liens.map(([cle, vers, nom]) => (
        <Link key={cle} to={vers} aria-current={actif === cle ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONES[cle]} /></svg>
          <span>{nom}</span>
        </Link>
      ))}
    </nav>
  );
}
