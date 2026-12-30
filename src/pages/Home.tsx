import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/base.css';
import '../styles/accueil.css';
import face from '../assets/refonte/face.webp';
import SiteNav from '../components/SiteNav';
import HeroScene from '../components/home/HeroScene';
import AboutScene from '../components/home/AboutScene';
import ProjectsScene from '../components/home/ProjectsScene';
import MethodScene from '../components/home/MethodScene';
import JourneyScene from '../components/home/JourneyScene';
import SkillsScene from '../components/home/SkillsScene';
import ContactScene from '../components/home/ContactScene';
import { etapes, EXPERIENCES_SECOURS } from '../data/parcours';
import { PHARES, projets, projetsSecours } from '../data/projets';
import { useExperiences } from '../hooks/useExperiences';
import { useProjects } from '../hooks/useProjects';
import { getLang } from '../lib/lang';
import { prefersReducedMotion } from '../lib/motion';
import { onSection, type SectionDetail } from '../lib/navigation';
import { monterScenes, type Moteur } from '../lib/scenes';

const Home = () => {
  const { i18n } = useTranslation();
  const lang = getLang(i18n.language);
  const { projects } = useProjects();
  const { experiences } = useExperiences();
  const racine = useRef<HTMLDivElement>(null);
  const moteur = useRef<Moteur | null>(null);
  const intro = useRef<{ debut?: number }>({});
  const animee = useMemo(() => !prefersReducedMotion(), []);

  const liste = useMemo(() => (projects.length ? projets(projects, lang, true) : projetsSecours(lang)), [projects, lang]);
  const phares = useMemo(() => {
    const choisis = PHARES.flatMap((slug) => liste.find((p) => p.slug === slug) ?? []);
    return choisis.length ? choisis : liste.slice(0, 4);
  }, [liste]);
  const frise = useMemo(() => {
    const lues = etapes(experiences, lang);
    return lues.length ? lues : etapes(EXPERIENCES_SECOURS, lang);
  }, [experiences, lang]);

  // Le moteur mesure et anime le HTML affiché : on le relance quand le contenu change.
  useLayoutEffect(() => {
    if (!racine.current) return;
    const m = monterScenes(racine.current, face, intro.current);
    moteur.current = m;
    return () => m.detruire();
  }, [lang, phares, frise]);

  useEffect(() => onSection(({ id, behavior }: SectionDetail) => moteur.current?.aller(id, behavior)), []);

  return (
    <div ref={racine} className={`v2 js ${animee ? 'anime' : ''}`}>
      <div id="scenes">
        <i id="lame" aria-hidden="true" />
        <SiteNav />
        <HeroScene />
        <AboutScene total={liste.length} />
        <ProjectsScene phares={phares} total={liste.length} />
        <MethodScene />
        <JourneyScene etapes={frise} />
        <SkillsScene />
        <ContactScene />
      </div>
      <div id="piste" aria-hidden="true" />
    </div>
  );
};

export default Home;
