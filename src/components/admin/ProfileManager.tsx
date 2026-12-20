import { useEffect, useState } from 'react';
import { Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { useProfile } from '../../hooks/useProfile';
import { useExperiences } from '../../hooks/useExperiences';
import { setSetting } from '../../lib/content';
import {
  PROFILE_KEYS,
  DEFAULT_WHATSAPP,
  parseLanguages,
  normalizePhone,
  formatPhone,
  type LanguageEntry,
} from '../../lib/profile';
import { Field, inputClass } from './ui';
import { errorMessage } from '../../lib/errors';

const emptyLang: LanguageEntry = { name_fr: '', name_en: '', level_fr: '', level_en: '' };

const defaultLanguages: LanguageEntry[] = [
  { name_fr: 'Français', name_en: 'French', level_fr: 'Avancé', level_en: 'Advanced' },
  { name_fr: 'Anglais', name_en: 'English', level_fr: 'Débutant', level_en: 'Beginner' },
];

const card = 'p-5 bg-white dark:bg-white/5 rounded-xl border border-secondary/10 dark:border-white/10';

export default function ProfileManager() {
  const { raw, loading, refetch } = useProfile();
  const { experiences } = useExperiences();

  const [nowFr, setNowFr] = useState('');
  const [nowEn, setNowEn] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [languages, setLanguages] = useState<LanguageEntry[]>(defaultLanguages);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Remplit le formulaire avec les valeurs enregistrées.
  useEffect(() => {
    if (loading) return;
    setNowFr(raw[PROFILE_KEYS.nowFr] ?? '');
    setNowEn(raw[PROFILE_KEYS.nowEn] ?? '');
    setWhatsapp(formatPhone(normalizePhone(raw[PROFILE_KEYS.whatsapp]) || DEFAULT_WHATSAPP));
    setLanguages(parseLanguages(raw[PROFILE_KEYS.languages]) ?? defaultLanguages);
  }, [loading, raw]);

  const first = experiences[0];
  const fallbackNow = first ? `${first.title_fr}${first.company ? ` · ${first.company}` : ''}` : '—';

  const updateLang = (i: number, patch: Partial<LanguageEntry>) =>
    setLanguages((list) => list.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setDone(false);
    try {
      const digits = normalizePhone(whatsapp);
      if (digits && digits.length < 8) throw new Error('Numéro WhatsApp trop court.');
      const cleanLangs = languages.filter((l) => l.name_fr.trim() || l.name_en.trim());
      await Promise.all([
        setSetting(PROFILE_KEYS.nowFr, nowFr.trim()),
        setSetting(PROFILE_KEYS.nowEn, nowEn.trim()),
        setSetting(PROFILE_KEYS.whatsapp, digits),
        setSetting(PROFILE_KEYS.languages, JSON.stringify(cleanLangs)),
      ]);
      await refetch(true);
      setDone(true);
    } catch (err) {
      setError(errorMessage(err, "Échec de l'enregistrement"));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-gray-500">Chargement…</p>;

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-bold text-secondary dark:text-white mb-1">Profil</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Ces informations s'affichent sur le site public. Elles se mettent à jour dès l'enregistrement, sans toucher au code.
        </p>
      </div>

      <section className={card}>
        <h3 className="text-sm font-bold text-secondary dark:text-white mb-1">« En ce moment » (page d'accueil)</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
          Laisse vide pour afficher automatiquement la première expérience de la liste ({fallbackNow}).
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Texte (FR)">
            <input className={inputClass} value={nowFr} onChange={(e) => setNowFr(e.target.value)} placeholder="Développeur Full Stack · Inawo Solutions" />
          </Field>
          <Field label="Texte (EN)">
            <input className={inputClass} value={nowEn} onChange={(e) => setNowEn(e.target.value)} placeholder="Full Stack Developer · Inawo Solutions" />
          </Field>
        </div>
      </section>

      <section className={card}>
        <h3 className="text-sm font-bold text-secondary dark:text-white mb-1">Langues (page Parcours)</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Affichées dans le bloc « Communication », dans cet ordre.</p>
        <div className="space-y-3">
          {languages.map((l, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-end">
              <Field label="Langue (FR / EN)">
                <div className="grid grid-cols-2 gap-2">
                  <input className={inputClass} value={l.name_fr} onChange={(e) => updateLang(i, { name_fr: e.target.value })} placeholder="Anglais" />
                  <input className={inputClass} value={l.name_en} onChange={(e) => updateLang(i, { name_en: e.target.value })} placeholder="English" />
                </div>
              </Field>
              <Field label="Niveau (FR / EN)">
                <div className="grid grid-cols-2 gap-2">
                  <input className={inputClass} value={l.level_fr} onChange={(e) => updateLang(i, { level_fr: e.target.value })} placeholder="Intermédiaire" />
                  <input className={inputClass} value={l.level_en} onChange={(e) => updateLang(i, { level_en: e.target.value })} placeholder="Intermediate" />
                </div>
              </Field>
              <button
                type="button"
                onClick={() => setLanguages((list) => list.filter((_, idx) => idx !== i))}
                className="p-2 text-gray-400 hover:text-red-500"
                aria-label="Supprimer cette langue"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setLanguages((list) => [...list, { ...emptyLang }])}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
        >
          <Plus size={14} /> Ajouter une langue
        </button>
      </section>

      <section className={card}>
        <h3 className="text-sm font-bold text-secondary dark:text-white mb-1">WhatsApp</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
          Numéro au format international. Utilisé par le bouton flottant, la page Contact, l'accueil et le terminal.
        </p>
        <Field label="Numéro">
          <input className={inputClass} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+229 01 57 11 38 10" />
        </Field>
        {normalizePhone(whatsapp) && (
          <a
            href={`https://wa.me/${normalizePhone(whatsapp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-xs text-primary hover:underline"
          >
            Tester le lien : wa.me/{normalizePhone(whatsapp)}
          </a>
        )}
      </section>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 disabled:opacity-60"
        >
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
        {done && (
          <span className="inline-flex items-center gap-1.5 text-sm text-green-600 dark:text-green-400">
            <CheckCircle2 size={16} /> Profil mis à jour.
          </span>
        )}
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>
    </div>
  );
}
