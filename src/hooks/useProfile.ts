import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  PROFILE_KEYS,
  DEFAULT_WHATSAPP,
  parseLanguages,
  normalizePhone,
  formatPhone,
  whatsappLink,
  type LanguageEntry,
} from '../lib/profile';

type Raw = Record<string, string | null>;

// Une seule requête partagée par tous les composants de la page.
let cache: Promise<Raw> | null = null;

function loadProfile(force = false): Promise<Raw> {
  if (!cache || force) {
    cache = (async () => {
      const { data } = await supabase
        .from('settings')
        .select('key, value')
        .in('key', Object.values(PROFILE_KEYS));
      const raw: Raw = {};
      for (const row of data ?? []) raw[row.key] = row.value;
      return raw;
    })();
  }
  return cache;
}

export interface Profile {
  nowFr: string | null;
  nowEn: string | null;
  languages: LanguageEntry[] | null;
  whatsapp: { digits: string; display: string; href: string };
}

function toProfile(raw: Raw): Profile {
  const digits = normalizePhone(raw[PROFILE_KEYS.whatsapp]) || DEFAULT_WHATSAPP;
  return {
    nowFr: raw[PROFILE_KEYS.nowFr]?.trim() || null,
    nowEn: raw[PROFILE_KEYS.nowEn]?.trim() || null,
    languages: parseLanguages(raw[PROFILE_KEYS.languages]),
    whatsapp: { digits, display: formatPhone(digits), href: whatsappLink(digits) },
  };
}

export function useProfile() {
  const [raw, setRaw] = useState<Raw>({});
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(async (force = true) => {
    setLoading(true);
    setRaw(await loadProfile(force));
    setLoading(false);
  }, []);

  useEffect(() => {
    refetch(false);
  }, [refetch]);

  return { profile: toProfile(raw), raw, loading, refetch };
}
