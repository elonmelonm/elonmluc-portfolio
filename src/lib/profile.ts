// Réglages de profil éditables depuis l'admin (onglet « Profil »).
// Stockés dans la table `settings` (clé/valeur) : aucune migration nécessaire.

export const PROFILE_KEYS = {
  nowFr: 'hero_now_fr',
  nowEn: 'hero_now_en',
  languages: 'languages',
  whatsapp: 'whatsapp_number',
} as const;

export interface LanguageEntry {
  name_fr: string;
  name_en: string;
  level_fr: string;
  level_en: string;
}

// Numéro par défaut (format international, chiffres uniquement).
export const DEFAULT_WHATSAPP = '2290157113810';

export function parseLanguages(raw: string | null | undefined): LanguageEntry[] | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return null;
    const list = data
      .filter((l) => l && typeof l === 'object')
      .map((l) => ({
        name_fr: String(l.name_fr ?? '').trim(),
        name_en: String(l.name_en ?? '').trim(),
        level_fr: String(l.level_fr ?? '').trim(),
        level_en: String(l.level_en ?? '').trim(),
      }))
      .filter((l) => l.name_fr || l.name_en);
    return list.length ? list : null;
  } catch {
    return null;
  }
}

// Garde uniquement les chiffres ("+229 01 57 11 38 10" -> "2290157113810").
export function normalizePhone(raw: string | null | undefined): string {
  return (raw ?? '').replace(/\D/g, '');
}

// "2290157113810" -> "+229 01 57 11 38 10"
export function formatPhone(digits: string): string {
  if (!digits) return '';
  if (digits.startsWith('229')) {
    const rest = digits.slice(3).match(/.{1,2}/g)?.join(' ') ?? '';
    return `+229 ${rest}`.trim();
  }
  return `+${digits}`;
}

export function whatsappLink(digits: string): string {
  return `https://wa.me/${digits}`;
}
