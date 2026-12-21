import type { Lang } from './lang';

// Les périodes sont saisies en texte libre dans l'admin (« Mai 2025 - Juin 2026 », « Février - Avril 2025 »,
// « Juillet 2026 - Aujourd'hui »). La frise a besoin de vraies dates : on les lit ici.

export interface Periode {
  debut: number; // mois absolu : année × 12 + mois (0 à 11)
  fin: number; // mois absolu, inclus
  enCours: boolean;
}

const MOIS = ['jan', 'fev', 'mar', 'avr', 'mai', 'juin', 'juil', 'aou', 'sep', 'oct', 'nov', 'dec'];
const MOTS_EN_COURS = /aujourd|present|en cours|today|now/;

const normalise = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const moisActuel = (d = new Date()) => d.getFullYear() * 12 + d.getMonth();

export function lirePeriode(texteFr: string, maintenant = moisActuel()): Periode | null {
  const texte = normalise(texteFr);
  const enCours = MOTS_EN_COURS.test(texte) || /^depuis/.test(texte);
  const mois = [...texte.matchAll(/[a-z]+/g)].map((m) => MOIS.findIndex((k) => m[0].startsWith(k))).filter((i) => i >= 0);
  const annees = [...texte.matchAll(/\b(19|20)\d{2}\b/g)].map((m) => Number(m[0]));
  if (!annees.length || !mois.length) return null;
  const debut = annees[0] * 12 + mois[0];
  const fin = enCours ? Math.max(debut, maintenant) : annees[annees.length - 1] * 12 + (mois[1] ?? mois[0]);
  return fin >= debut ? { debut, fin, enCours } : null;
}

const nomMois = (m: number, lang: Lang) => new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' }).format(Date.UTC(2020, m % 12, 1));

export function ecrirePeriode({ debut, fin, enCours }: Periode, lang: Lang): string {
  const a = `${nomMois(debut, lang)} ${Math.floor(debut / 12)}`;
  const b = `${nomMois(fin, lang)} ${Math.floor(fin / 12)}`;
  const majuscule = (t: string) => t[0].toUpperCase() + t.slice(1);
  if (enCours) return `${lang === 'fr' ? 'Depuis' : 'Since'} ${a}`;
  if (debut === fin) return majuscule(a);
  const memeAnnee = Math.floor(debut / 12) === Math.floor(fin / 12);
  return majuscule(`${memeAnnee ? nomMois(debut, lang) : a} ${lang === 'fr' ? 'à' : 'to'} ${b}`);
}
