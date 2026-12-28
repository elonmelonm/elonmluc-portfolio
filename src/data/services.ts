// Services et tarifs : prix de départ, en FCFA et en euros (taux fixe d'environ 656 FCFA pour 1 €, arrondi).
// Les textes vivent ici, pas dans l'admin.
export type Devise = 'xof' | 'eur';
type Texte = { nom: string; texte: string; inclus: string[]; delai: string };
export type Service = {
  cle: string;
  groupe: 'creer' | 'ameliorer' | 'durer';
  xof: number;
  eur: number;
  mensuel?: boolean;
  phare?: boolean;
  fr: Texte;
  en: Texte;
};

export const SERVICES: Service[] = [
  {
    cle: 'vitrine', groupe: 'creer', xof: 100000, eur: 150, phare: true,
    fr: { nom: 'Site vitrine ou landing page', texte: 'Une présence en ligne qui explique vite ce que vous faites et donne envie de vous contacter.', inclus: ['Design sur mesure', 'Adapté au téléphone', 'Bouton WhatsApp et formulaire', 'Mise en ligne et nom de domaine'], delai: '3 à 5 jours' },
    en: { nom: 'Website or landing page', texte: 'An online presence that quickly explains what you do and makes people want to reach out.', inclus: ['Custom design', 'Mobile friendly', 'WhatsApp button and contact form', 'Launch and domain name'], delai: '3 to 5 days' },
  },
  {
    cle: 'application', groupe: 'creer', xof: 985000, eur: 1500,
    fr: { nom: 'Application web ou mobile', texte: "Une plateforme ou une appli sur mesure, du premier écran jusqu'au serveur.", inclus: ['Cadrage et maquettes', 'Comptes, rôles et tableau de bord', 'Paiement Mobile Money ou carte', 'Mise en ligne ou publication sur les stores'], delai: 'à partir de 1 à 3 semaines' },
    en: { nom: 'Web or mobile app', texte: 'A custom platform or app, from the first screen to the server.', inclus: ['Scoping and mockups', 'Accounts, roles and dashboard', 'Mobile Money or card payments', 'Launch or app store release'], delai: 'from 1 to 3 weeks' },
  },
  {
    cle: 'refonte', groupe: 'ameliorer', xof: 200000, eur: 305,
    fr: { nom: 'Refonte de site', texte: 'Un nouveau visage pour un site qui a vieilli, sans perdre ce qui marche déjà.', inclus: ['Nouveau design', 'Vitesse et référencement de base', 'Reprise de vos contenus'], delai: '1 à 2 semaines' },
    en: { nom: 'Website redesign', texte: 'A fresh look for a site that has aged, without losing what already works.', inclus: ['New design', 'Speed and basic SEO', 'Your content carried over'], delai: '1 to 2 weeks' },
  },
  {
    cle: 'audit', groupe: 'ameliorer', xof: 75000, eur: 115,
    fr: { nom: 'Audit technique ou design', texte: 'Un regard extérieur sur votre site ou votre appli, avec des priorités claires.', inclus: ["Analyse du code ou de l'interface", 'Problèmes classés par urgence', 'Rapport clair et appel de restitution'], delai: '3 jours' },
    en: { nom: 'Technical or design audit', texte: 'An outside look at your site or app, with clear priorities.', inclus: ['Code or interface review', 'Issues ranked by urgency', 'Clear report and debrief call'], delai: '3 days' },
  },
  {
    cle: 'maintenance', groupe: 'durer', xof: 35000, eur: 55, mensuel: true,
    fr: { nom: 'Maintenance mensuelle', texte: 'Je garde votre site à jour, sauvegardé et en bonne santé, chaque mois.', inclus: ['Mises à jour et sauvegardes', 'Corrections rapides', 'Petites évolutions'], delai: 'sans engagement long' },
    en: { nom: 'Monthly maintenance', texte: 'I keep your site updated, backed up and healthy, every month.', inclus: ['Updates and backups', 'Quick fixes', 'Small improvements'], delai: 'no long commitment' },
  },
  {
    cle: 'ia', groupe: 'durer', xof: 250000, eur: 380,
    fr: { nom: 'Intégration IA ou chatbot', texte: 'Un assistant qui répond à vos clients ou automatise une tâche répétitive.', inclus: ['Étude du besoin', 'Assistant branché à vos données', 'Mise en place et réglages'], delai: '1 à 3 semaines' },
    en: { nom: 'AI or chatbot integration', texte: 'An assistant that answers your customers or automates a repetitive task.', inclus: ['Needs review', 'Assistant connected to your data', 'Setup and tuning'], delai: '1 to 3 weeks' },
  },
];

const espace = '\u202f';
export function prix(s: Service, devise: Devise, lang: 'fr' | 'en'): string {
  const n = devise === 'xof' ? s.xof : s.eur;
  const chiffre = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(n).replace(/\s/g, espace);
  const montant = devise === 'xof' ? `${chiffre}\u00a0FCFA` : lang === 'fr' ? `${chiffre}\u00a0€` : `€${chiffre}`;
  return s.mensuel ? `${montant}${lang === 'fr' ? ' / mois' : ' / month'}` : montant;
}
