import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigationType, useOutlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import ScrollUp from './ScrollUp';
import Seo from './Seo';
import TabBar from './TabBar';
import Terminal from './Terminal';
import { usePageView } from '../hooks/usePageView';
import { prefersReducedMotion } from '../lib/motion';
import { demanderSection } from '../lib/navigation';

// Pages dessinées bord à bord, avec leur propre menu.
const PLEINE_LARGEUR = new Set(['/', '/projects', '/services']);

const Layout = () => {
    const location = useLocation();
    const navigation = useNavigationType();
    const outlet = useOutlet();
    usePageView();

    // La page affichée ne change qu'une fois l'écran couvert par le voile rouge.
    const page = { chemin: location.pathname, contenu: outlet };
    const demandee = useRef(page);
    demandee.current = page;
    const [affichee, setAffichee] = useState(page);
    const chemin = useRef(location.pathname);
    const voile = useRef<HTMLDivElement>(null);
    const passage = useRef<Animation | null>(null);

    // Position de défilement de chaque étape de l'historique, pour le bouton « retour ».
    const cle = useRef(location.key);
    const positions = useRef(new Map<string, number>());
    useEffect(() => {
        const avant = history.scrollRestoration;
        history.scrollRestoration = 'manual';
        return () => { history.scrollRestoration = avant; };
    }, []);

    useLayoutEffect(() => {
        if (location.key === cle.current) return;
        positions.current.set(cle.current, window.scrollY);
        cle.current = location.key;
    }, [location.key]);

    useEffect(() => {
        const section = location.hash.slice(1);

        // Même page : on défile jusqu'à la section demandée.
        if (location.pathname === chemin.current) {
            if (section) demanderSection(section, 'smooth');
            return;
        }
        chemin.current = location.pathname;
        const retour = navigation === 'POP' ? positions.current.get(location.key) : undefined;

        const changer = () => {
            flushSync(() => setAffichee(demandee.current));
            if (retour === undefined && section) demanderSection(section, 'instant');
            else window.scrollTo({ top: retour ?? 0, behavior: 'instant' });
        };

        // Pas d'animation demandée, ou transition déjà en cours : on remplace directement la page.
        if (!voile.current?.animate || prefersReducedMotion() || passage.current) {
            changer();
            return;
        }

        const courbe = 'cubic-bezier(.7,0,.25,1)';
        const entree = voile.current.animate([{ transform: 'translateX(-101%)' }, { transform: 'none' }], { duration: 380, easing: courbe, fill: 'forwards' });
        passage.current = entree;
        entree.onfinish = () => {
            changer();
            const sortie = voile.current?.animate([{ transform: 'none' }, { transform: 'translateX(101%)' }], { duration: 520, delay: 60, easing: courbe, fill: 'both' });
            entree.cancel();
            passage.current = sortie ?? null;
            if (sortie) sortie.onfinish = () => { sortie.cancel(); passage.current = null; };
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une seule fois par étape de navigation
    }, [location.key]);

    // Arrivée directe sur /#parcours
    useEffect(() => {
        const section = window.location.hash.slice(1);
        if (section) demanderSection(section, 'instant');
    }, []);

    // Le contenu suit les mises à jour de la route tant que la page affichée est la bonne.
    const contenu = affichee.chemin === location.pathname ? outlet : affichee.contenu;

    return (
        <>
            <Seo />
            {PLEINE_LARGEUR.has(affichee.chemin) ? (
                <main>{contenu}</main>
            ) : (
                <div className="site min-h-screen">
                    <div className="mx-auto max-w-[1440px] px-5 md:px-[5vw] xl:px-[72px]">
                        <Header />
                        <main className="min-h-[80vh]"><Suspense fallback={null}>{contenu}</Suspense></main>
                    </div>
                </div>
            )}
            {affichee.chemin !== '/' && <><Footer /><ScrollUp /></>}
            <TabBar />
            <Terminal />
            <div ref={voile} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] -translate-x-[101%] bg-[#c01119]" />
        </>
    );
};

export default Layout;
