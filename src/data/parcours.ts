import type { Experience } from '../lib/database.types';
import type { Lang } from '../lib/lang';
import { lirePeriode, moisActuel, type Periode } from '../lib/period';

export interface Etape {
  cle: string;
  nom: string;
  role: string;
  texte: string;
  periode: Periode;
  principal: boolean; // poste actuel à temps plein : en bleu sur la frise
}

// Noms et textes courts de la frise. Un poste ajouté dans l'admin sans entrée ici s'affiche avec ses propres textes.
const COURTS: { motif: RegExp; nom: string; fr: string; en: string }[] = [
  { motif: /inawo/i, nom: 'Inawo Solutions', fr: 'Des logiciels de vente, de comptabilité et de finances, et des solutions sur mesure pour les clients.', en: 'Sales, accounting and finance software, plus custom solutions for clients.' },
  { motif: /ghinel/i, nom: 'GHINEL', fr: "Direction technique de Tiké229 et de Kondo, une IA conversationnelle récompensée d'une mention honorable au Deep Learning Indaba 2025.", en: 'Technical lead of Tiké229 and Kondo, a conversational AI that received an honorable mention at Deep Learning Indaba 2025.' },
  { motif: /marktech/i, nom: 'Marktech', fr: 'Une application de réservation de courses et plusieurs plateformes web pour le groupe et ses clients.', en: 'A ride-booking app and several web platforms for the group and its clients.' },
  { motif: /azowa/i, nom: 'Azowa.net', fr: "La refonte d'une plateforme de recrutement, du site public à l'administration.", en: 'The rebuild of a recruitment platform, from the public site to the back office.' },
  { motif: /10-20/i, nom: '10-20 Technologies', fr: 'Une solution complète de gestion des ressources humaines.', en: 'A complete human resources management solution.' },
  { motif: /bourjon|techseed/i, nom: 'TechSeed Academy', fr: 'Une formation financée par la Fondation Labourd.', en: 'A training program funded by the Labourd Foundation.' },
  { motif: /3d tech/i, nom: '3D Tech Africa', fr: 'Un stage côté interface.', en: 'A front-end internship.' },
  { motif: /tpapy/i, nom: 'TPAPY', fr: 'Mes premiers pas en entreprise, pendant mes études.', en: 'My first steps in a company, while studying.' },
];

const TEMPS_PARTIEL = /temps partiel|part[- ]time/i;

export function etapes(experiences: Experience[], lang: Lang): Etape[] {
  const liste = experiences.flatMap((e): Etape[] => {
    const periode = lirePeriode(e.period_fr);
    if (!periode) return [];
    const court = COURTS.find((c) => c.motif.test(e.company));
    return [{
      cle: e.id,
      nom: court?.nom ?? e.company,
      role: lang === 'fr' ? e.title_fr : e.title_en,
      texte: court?.[lang] ?? (lang === 'fr' ? e.desc_fr : e.desc_en),
      periode,
      principal: false,
    }];
  });
  const principal = liste.find((e) => e.periode.enCours && !TEMPS_PARTIEL.test(e.role));
  if (principal) principal.principal = true;
  return liste.sort((a, b) => a.periode.debut - b.periode.debut);
}

// Années affichées et position de chaque barre, en pourcentage de la frise.
export function echelle(liste: Etape[]) {
  const premiere = Math.min(...liste.map((e) => Math.floor(e.periode.debut / 12)));
  const derniere = Math.max(Math.floor(moisActuel() / 12), ...liste.map((e) => Math.floor(e.periode.fin / 12)));
  const annees = Array.from({ length: derniere - premiere + 1 }, (_, i) => premiere + i);
  const total = annees.length * 12;
  const place = ({ debut, fin }: Periode) => ({ gauche: ((debut - premiere * 12) / total) * 100, largeur: ((fin - debut + 1) / total) * 100 });
  return { annees, place };
}

// Affiché tant que Supabase n'a pas répondu, ou s'il ne répond pas : la frise n'est jamais vide.
const secours = (id: string, company: string, period_fr: string, title_fr: string, title_en: string) =>
  ({ id, company, period_fr, title_fr, title_en, desc_fr: '', desc_en: '' }) as Experience;

export const EXPERIENCES_SECOURS: Experience[] = [
  secours('inawo', 'Inawo Solutions', "Juillet 2026 - Aujourd'hui", 'Développeur Full Stack', 'Full Stack Developer'),
  secours('ghinel', 'GHINEL', "Janvier 2022 - Aujourd'hui", 'CTO (temps partiel)', 'CTO (part-time)'),
  secours('marktech', 'Marktech', 'Mai 2025 - Juin 2026', 'Développeur Mobile Full Stack', 'Full Stack Mobile Developer'),
  secours('azowa', 'Azowa.net', 'Mai 2025 - Janvier 2026', 'Développeur Full Stack Freelance', 'Freelance Full Stack Developer'),
  secours('10-20', '10-20 Technologies', 'Février - Avril 2025', 'Développeur Web Full Stack', 'Full Stack Web Developer'),
  secours('techseed', 'TechSeed Academy', 'Septembre - Décembre 2024', 'Formation Développeur Full Stack', 'Full Stack Developer Training'),
  secours('3dtech', '3d tech africa', 'Août 2024', 'Stagiaire en développement web', 'Web development intern'),
  secours('tpapy', 'TPAPY', 'Février - Mai 2023', 'Stagiaire en développement web', 'Web development intern'),
];
