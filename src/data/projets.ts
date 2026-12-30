import type { Project } from '../lib/database.types';
import type { Lang } from '../lib/lang';
import tike229 from '../assets/refonte/tike229.webp';
import tike229S from '../assets/refonte/tike229-s.webp';
import brunch from '../assets/refonte/brunch.webp';
import brunchS from '../assets/refonte/brunch-s.webp';
import macademy from '../assets/refonte/macademy.webp';
import macademyS from '../assets/refonte/macademy-s.webp';
import bluepink from '../assets/refonte/bluepink.webp';
import bluepinkS from '../assets/refonte/bluepink-s.webp';
import kondo from '../assets/refonte/kondo.webp';
import kondoS from '../assets/refonte/kondo-s.webp';
import ghinel from '../assets/refonte/ghinel.webp';
import ghinelS from '../assets/refonte/ghinel-s.webp';
import azowa from '../assets/refonte/azowa.webp';
import azowaS from '../assets/refonte/azowa-s.webp';
import kodkit from '../assets/refonte/kodkit.webp';
import kodkitS from '../assets/refonte/kodkit-s.webp';
import reflet from '../assets/refonte/reflet.webp';
import refletS from '../assets/refonte/reflet-s.webp';
import cvadminer from '../assets/refonte/cvadminer.webp';
import cvadminerS from '../assets/refonte/cvadminer-s.webp';
import devlab from '../assets/refonte/devlab.webp';
import devlabS from '../assets/refonte/devlab-s.webp';
import foncier from '../assets/refonte/foncier.webp';
import foncierS from '../assets/refonte/foncier-s.webp';
import tototteS from '../assets/refonte/tototte-s.webp';
import monitoS from '../assets/refonte/monito-s.webp';
import spendinS from '../assets/refonte/spendin-s.webp';
import vaultflowS from '../assets/refonte/vaultflow-s.webp';
import budgetS from '../assets/refonte/budget-s.webp';
import tachesS from '../assets/refonte/taches-s.webp';
import fruitsS from '../assets/refonte/fruits-s.webp';
import elearningS from '../assets/refonte/elearning-s.webp';
import smithS from '../assets/refonte/smith-s.webp';
import constructionS from '../assets/refonte/construction-s.webp';

export type Famille = 'web' | 'mobile' | 'hackathon' | 'defi';

interface Fiche {
  nom: string;
  famille: Famille;
  image: string;
  vignette: string;
  lien: string;
  code?: boolean; // le lien mène au code, pas à un site
  fr: { phrase: string; texte: string };
  en: { phrase: string; texte: string };
}

export interface Projet {
  cle: string;
  slug: string | null;
  nom: string;
  famille: Famille;
  image: string | null;
  vignette: string | null;
  phrase: string;
  texte: string;
  lien: string | null;
  code: boolean;
}

/**
 * Nom, textes courts et capture recadrée des projets connus, par slug.
 * L'admin garde la main sur ce qui est visible, l'ordre et les études de cas ;
 * un projet ajouté dans l'admin sans fiche ici s'affiche avec ses propres textes.
 */
const FICHES: Record<string, Fiche> = {
  "tike229-plateforme-de-billetterie-evenementielle": {
    nom: "Tiké229", famille: 'web', image: tike229, vignette: tike229S,
    lien: "https://tike229.com",
    fr: { phrase: "La billetterie en ligne pensée pour le Bénin", texte: "Les acheteurs paient par Mobile Money et reçoivent un billet PDF avec QR code. Les organisateurs suivent leurs ventes en temps réel et leurs contrôleurs scannent les billets à l'entrée." },
    en: { phrase: "Online ticketing built for Benin", texte: "Buyers pay with Mobile Money and receive a PDF ticket with a QR code. Organizers follow their sales in real time and their staff scan tickets at the door." },
  },
  "brunch-ivoire-billetterie-controle-d-acces": {
    nom: "Brunch Ivoire", famille: 'web', image: brunch, vignette: brunchS,
    lien: "https://brunchivoire.com/",
    fr: { phrase: "Le site et la billetterie d'un grand événement", texte: "Vente de billets par Mobile Money, scan à l'entrée en temps réel et tableau de bord pour gérer participants, commandes et partenaires." },
    en: { phrase: "The website and ticketing of a major event", texte: "Ticket sales with Mobile Money, real-time scanning at the door and a dashboard to manage guests, orders and partners." },
  },
  "m-academy-plateforme-de-produits-digitaux": {
    nom: "M Academy", famille: 'web', image: macademy, vignette: macademyS,
    lien: "https://www.m-academy.pro/",
    fr: { phrase: "Une boutique de produits numériques", texte: "Guides et kits pour l'Afrique francophone, en français et en anglais, avec un espace d'administration complet et un tunnel d'achat." },
    en: { phrase: "A store for digital products", texte: "Guides and kits for French-speaking Africa, in French and English, with a complete back office and checkout flow." },
  },
  "bluepink-prevention-cancers-sein-prostate-ia": {
    nom: "BluePink", famille: 'web', image: bluepink, vignette: bluepinkS,
    lien: "https://bluepink-app.vercel.app",
    fr: { phrase: "Comprendre les cancers du sein et de la prostate, avant d'avoir peur", texte: "Un assistant IA de prévention qui répond aux questions à partir d'informations vérifiées, avec des parcours courts pour comprendre, repérer un signe ou aider un proche. Conçu et développé seul, de la collecte des données jusqu'à la mise en ligne." },
    en: { phrase: "Understand breast and prostate cancer, before fear sets in", texte: "An AI prevention assistant that answers questions from verified information, with short guides to understand, spot a sign or support a loved one. Designed and built on my own, from data collection to launch." },
  },
  "kondo-dialoguer-avec-l-histoire-africaine-ia": {
    nom: "Kondo", famille: 'web', image: kondo, vignette: kondoS,
    lien: "https://kondo.ghinel.com",
    fr: { phrase: "Dialoguer avec les figures de l'histoire africaine", texte: "Une bibliothèque vivante où l'on converse avec des rois, des reines, des résistants et des intellectuels. Je pilote le développement et la mise en production. Mention honorable au Deep Learning Indaba 2025." },
    en: { phrase: "Talk with the great figures of African history", texte: "A living library where you converse with kings, queens, resistance fighters and thinkers. I lead development and production. Honorable mention at Deep Learning Indaba 2025." },
  },
  "ghinel-la-memoire-numerique-de-l-afrique": {
    nom: "GHINEL", famille: 'web', image: ghinel, vignette: ghinelS,
    lien: "https://ghinel.com",
    fr: { phrase: "La mémoire numérique de l'Afrique", texte: "La plateforme qui préserve et met en valeur l'histoire, la culture et les savoirs africains. J'en pilote la conception et le développement." },
    en: { phrase: "The digital memory of Africa", texte: "The platform that preserves and showcases African history, culture and knowledge. I lead its design and development." },
  },
  "azowa-plateforme-de-recrutement-par-ia": {
    nom: "Azowa", famille: 'web', image: azowa, vignette: azowaS,
    lien: "https://azowa.net",
    fr: { phrase: "Les stages et emplois, avec l'aide de l'IA", texte: "Refonte complète du site et de l'administration, envoi d'e-mails aux candidats et statistiques, pour une plateforme qui rapproche talents et entreprises." },
    en: { phrase: "Internships and jobs, with help from AI", texte: "Complete rebuild of the site and back office, candidate emailing and statistics, for a platform that connects talent and companies." },
  },
  "kodkit": {
    nom: "KodKit", famille: 'mobile', image: kodkit, vignette: kodkitS,
    lien: "https://elonmelonm.github.io/kodkit-web/",
    fr: { phrase: "Des QR codes sans limite de scans", texte: "Une application Android sans abonnement ni serveur. On choisit les couleurs, le fond et le logo, puis on exporte l'image. Elle scanne aussi les codes des autres." },
    en: { phrase: "QR codes with no scan limit", texte: "An Android app with no subscription and no server. Pick the colors, background and logo, then export the image. It also scans other people's codes." },
  },
  "reflet": {
    nom: "Reflet", famille: 'mobile', image: reflet, vignette: refletS,
    lien: "https://elonmelonm.github.io/reflet-web/telecharger/",
    fr: { phrase: "L'écran du téléphone sur l'ordinateur, sans câble", texte: "On ouvre une page web, on scanne un QR code et l'image arrive avec le son. Rien à installer sur l'ordinateur, tout reste sur le Wi-Fi local." },
    en: { phrase: "Your phone screen on your computer, no cable", texte: "Open a web page, scan a QR code, and the picture arrives with sound. Nothing to install on the computer, everything stays on the local Wi-Fi." },
  },
  "cvadminer-pro-generateur-de-cv-moderne": {
    nom: "cvAdminer Pro", famille: 'web', image: cvadminer, vignette: cvadminerS,
    lien: "https://cvadminerpro.vercel.app",
    fr: { phrase: "Créer un CV professionnel en ligne", texte: "Des modèles à personnaliser, un aperçu qui se met à jour pendant la saisie et un export prêt à envoyer." },
    en: { phrase: "Create a professional resume online", texte: "Customizable templates, a preview that updates as you type and an export ready to send." },
  },
  "devlab-2025": {
    nom: "OpenPay", famille: 'hackathon', image: devlab, vignette: devlabS, code: true,
    lien: "https://github.com/elonmelonm/devlab-2025-result",
    fr: { phrase: "DEVLAB 2025", texte: "Une solution open source pour payer en masse les pensions de retraite." },
    en: { phrase: "DEVLAB 2025", texte: "An open source solution for the bulk payment of retirement pensions." },
  },
  "hackathon-ia-2025": {
    nom: "Cadastre en ligne", famille: 'hackathon', image: foncier, vignette: foncierS,
    lien: "https://les-mentats-luxdev-hackaton-ia-2025.vercel.app/",
    fr: { phrase: "Hackathon IA 2025", texte: "Les démarches foncières en ligne, avec un assistant IA qui répond aux questions des citoyens." },
    en: { phrase: "AI Hackathon 2025", texte: "Land registry procedures online, with an AI assistant that answers citizens' questions." },
  },
  "application-the-french-tototte": {
    nom: "The French Tototte", famille: 'defi', image: tototteS, vignette: tototteS,
    lien: "https://ftc-w4-elonm.vercel.app/",
    fr: { phrase: "Défi Figma To Code", texte: "" },
    en: { phrase: "Figma To Code challenge", texte: "" },
  },
  "application-monito": {
    nom: "Monito", famille: 'defi', image: monitoS, vignette: monitoS,
    lien: "https://ftc-w3-elonm.vercel.app/",
    fr: { phrase: "Défi Figma To Code, une animalerie en ligne", texte: "" },
    en: { phrase: "Figma To Code challenge, an online pet store", texte: "" },
  },
  "page-de-destination-gestion-des-depenses": {
    nom: "Spend.In", famille: 'defi', image: spendinS, vignette: spendinS,
    lien: "https://ftc-w2-elonm.vercel.app/",
    fr: { phrase: "Défi Figma To Code, une page sur la gestion des dépenses", texte: "" },
    en: { phrase: "Figma To Code challenge, a page about expense management", texte: "" },
  },
  "application-saas-futuriste": {
    nom: "Vaultflow", famille: 'defi', image: vaultflowS, vignette: vaultflowS,
    lien: "https://ftc-w1-elonm.vercel.app/",
    fr: { phrase: "Défi Figma To Code, une page pour un logiciel en ligne", texte: "" },
    en: { phrase: "Figma To Code challenge, a page for an online software", texte: "" },
  },
  "application-de-gestion-de-budget": {
    nom: "Budget Master", famille: 'defi', image: budgetS, vignette: budgetS,
    lien: "https://budget-management-liard.vercel.app/",
    fr: { phrase: "Application de gestion de budget", texte: "" },
    en: { phrase: "Budget management app", texte: "" },
  },
  "application-de-gestion-de-taches": {
    nom: "TaskMaster", famille: 'defi', image: tachesS, vignette: tachesS,
    lien: "https://elonm-todo-app.vercel.app/",
    fr: { phrase: "Application de gestion de tâches", texte: "" },
    en: { phrase: "Task management app", texte: "" },
  },
  "fresh-fruits": {
    nom: "Fresh Fruits", famille: 'defi', image: fruitsS, vignette: fruitsS,
    lien: "https://fruits-selling-elm.netlify.app/",
    fr: { phrase: "Page de vente de fruits frais", texte: "" },
    en: { phrase: "Page selling fresh fruit", texte: "" },
  },
  "site-de-e-learning": {
    nom: "The Coding Journey", famille: 'defi', image: elearningS, vignette: elearningS,
    lien: "https://thecodingjourney-elm.netlify.app/",
    fr: { phrase: "Page d'un site de formation en ligne", texte: "" },
    en: { phrase: "Page for an online learning site", texte: "" },
  },
  "portfolio-smith": {
    nom: "Portfolio Smith", famille: 'defi', image: smithS, vignette: smithS,
    lien: "https://smith-portfolio-elm.netlify.app/",
    fr: { phrase: "Portfolio d'un designer", texte: "" },
    en: { phrase: "A designer's portfolio", texte: "" },
  },
  "site-de-construction": {
    nom: "PrimeStructures", famille: 'defi', image: constructionS, vignette: constructionS,
    lien: "https://construction-site-elm.netlify.app/",
    fr: { phrase: "Site d'une entreprise de construction", texte: "" },
    en: { phrase: "Website of a construction company", texte: "" },
  },
};

// Projets montrés sur l'accueil, dans cet ordre.
export const PHARES = [
  'tike229-plateforme-de-billetterie-evenementielle',
  'brunch-ivoire-billetterie-controle-d-acces',
  'm-academy-plateforme-de-produits-digitaux',
  'kodkit',
];

const depuisFiche = (slug: string, f: Fiche, lang: Lang): Projet => ({
  cle: slug, slug, nom: f.nom, famille: f.famille, image: f.image, vignette: f.vignette,
  phrase: f[lang].phrase, texte: f[lang].texte, lien: f.lien, code: !!f.code,
});

// Projets ajoutés directement dans le code : ils s'affichent en tête même s'ils ne sont pas encore dans l'admin.
const AJOUTS = ['bluepink-prevention-cancers-sein-prostate-ia'];

// Pas d'étude de cas pour un ajout tant qu'il n'existe pas dans l'admin : slug à null.
export function projets(liste: Project[], lang: Lang, avecAjouts = false): Projet[] {
  const ajouts = !avecAjouts ? [] : AJOUTS.filter((slug) => !liste.some((p) => p.slug === slug))
    .map((slug) => ({ ...depuisFiche(slug, FICHES[slug], lang), slug: null }));
  return [...ajouts, ...liste.map((p) => {
    const fiche = p.slug ? FICHES[p.slug] : undefined;
    if (p.slug && fiche) return depuisFiche(p.slug, fiche, lang);
    // « Nom - Ce que c'est » : le titre de l'admin donne le nom et la phrase.
    const [nom, ...reste] = (lang === 'fr' ? p.title_fr : p.title_en).trim().split(/\s+[-–—]\s+/);
    return {
      cle: p.id, slug: p.slug, nom, famille: p.category === 'Mobile' ? 'mobile' : 'web',
      image: p.images[0] ?? null, vignette: p.images[0] ?? null,
      phrase: reste.join(' - '), texte: (lang === 'fr' ? p.pitch_fr || p.desc_fr : p.pitch_en || p.desc_en),
      lien: p.live_link ?? p.github_link, code: !p.live_link && !!p.github_link,
    };
  })];
}

// Tous les projets connus, si Supabase ne répond pas.
export const projetsSecours = (lang: Lang): Projet[] => Object.entries(FICHES)
  .map(([slug, f]) => ({ ...depuisFiche(slug, f, lang), slug: AJOUTS.includes(slug) ? null : slug }));
