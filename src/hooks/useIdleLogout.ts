import { useCallback, useEffect, useRef, useState } from 'react';

// Déconnexion automatique de l'admin après une période d'inactivité.
// La dernière activité est stockée dans le localStorage : elle est partagée
// entre les onglets et survit à la fermeture du navigateur (si tu reviens
// après le délai, la session est fermée dès l'ouverture de l'admin).

export const IDLE_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes sans activité
export const IDLE_WARNING_MS = 60 * 1000; // avertissement 1 minute avant
export const LAST_ACTIVITY_KEY = 'admin_last_activity';

const ACTIVITY_EVENTS = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'wheel'] as const;
const WRITE_THROTTLE_MS = 5000;

function readLastActivity(): number | null {
  try {
    const v = Number(localStorage.getItem(LAST_ACTIVITY_KEY));
    return Number.isFinite(v) && v > 0 ? v : null;
  } catch {
    return null;
  }
}

export function markActivity(at = Date.now()) {
  try {
    localStorage.setItem(LAST_ACTIVITY_KEY, String(at));
  } catch {
    /* stockage indisponible : on garde la valeur en mémoire */
  }
}

export function clearActivity() {
  try {
    localStorage.removeItem(LAST_ACTIVITY_KEY);
  } catch {
    /* rien à faire */
  }
}

interface Options {
  enabled: boolean;
  onTimeout: () => void;
  timeoutMs?: number;
  warningMs?: number;
}

export function useIdleLogout({ enabled, onTimeout, timeoutMs = IDLE_TIMEOUT_MS, warningMs = IDLE_WARNING_MS }: Options) {
  const lastActivity = useRef<number>(Date.now());
  const lastWrite = useRef<number>(0);
  const fired = useRef(false);
  const onTimeoutRef = useRef(onTimeout);
  onTimeoutRef.current = onTimeout;
  const [remainingMs, setRemainingMs] = useState(timeoutMs);

  const touch = useCallback((force = false) => {
    const now = Date.now();
    lastActivity.current = now;
    if (force || now - lastWrite.current > WRITE_THROTTLE_MS) {
      lastWrite.current = now;
      markActivity(now);
    }
    setRemainingMs(timeoutMs);
  }, [timeoutMs]);

  useEffect(() => {
    if (!enabled) return;
    fired.current = false;

    // Reprise : dernière activité connue (autre onglet ou visite précédente).
    const stored = readLastActivity();
    if (stored && Date.now() - stored >= timeoutMs) {
      fired.current = true;
      onTimeoutRef.current();
      return;
    }
    lastActivity.current = stored ?? Date.now();
    if (!stored) markActivity(lastActivity.current);

    const onActivity = () => touch();
    ACTIVITY_EVENTS.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));

    // Activité dans un autre onglet de l'admin.
    const onStorage = (e: StorageEvent) => {
      if (e.key === LAST_ACTIVITY_KEY && e.newValue) {
        const v = Number(e.newValue);
        if (v > lastActivity.current) lastActivity.current = v;
      }
    };
    window.addEventListener('storage', onStorage);

    const tick = () => {
      const shared = readLastActivity();
      if (shared && shared > lastActivity.current) lastActivity.current = shared;
      const left = timeoutMs - (Date.now() - lastActivity.current);
      setRemainingMs(Math.max(0, left));
      if (left <= 0 && !fired.current) {
        fired.current = true;
        onTimeoutRef.current();
      }
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    // Au retour sur l'onglet (ordinateur en veille, onglet en arrière-plan), on vérifie tout de suite.
    document.addEventListener('visibilitychange', tick);

    return () => {
      ACTIVITY_EVENTS.forEach((e) => window.removeEventListener(e, onActivity));
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', tick);
      window.clearInterval(interval);
    };
  }, [enabled, timeoutMs, touch]);

  return {
    remainingMs,
    showWarning: enabled && remainingMs > 0 && remainingMs <= warningMs,
    stayActive: () => touch(true),
  };
}
