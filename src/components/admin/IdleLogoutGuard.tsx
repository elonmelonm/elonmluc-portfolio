import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useIdleLogout, IDLE_TIMEOUT_MS } from '../../hooks/useIdleLogout';

const minutes = Math.round(IDLE_TIMEOUT_MS / 60000);

function formatCountdown(ms: number) {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Surveille l'inactivité dans l'admin et déconnecte automatiquement.
export default function IdleLogoutGuard() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();

  const logout = useCallback(async (reason?: 'inactivite') => {
    await signOut();
    navigate(reason ? '/admin/login?raison=inactivite' : '/admin/login', { replace: true });
  }, [signOut, navigate]);

  const { showWarning, remainingMs, stayActive } = useIdleLogout({
    enabled: !!session,
    onTimeout: () => logout('inactivite'),
  });

  if (!showWarning) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4" role="alertdialog" aria-modal="true" aria-labelledby="idle-title">
      <div className="w-full max-w-sm p-6 bg-white dark:bg-dark-bg rounded-2xl border border-secondary/10 dark:border-white/10 shadow-xl">
        <div className="flex items-center gap-2 mb-2 text-primary">
          <Clock size={20} />
          <h2 id="idle-title" className="text-lg font-bold text-secondary dark:text-white">Toujours là ?</h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-5">
          Par sécurité, tu seras déconnecté après {minutes} minutes d'inactivité. Déconnexion dans{' '}
          <strong className="font-mono">{formatCountdown(remainingMs)}</strong>.
        </p>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => logout()}
            className="px-4 py-2 text-sm font-bold text-gray-600 dark:text-gray-300 hover:text-red-500"
          >
            Se déconnecter
          </button>
          <button
            type="button"
            onClick={stayActive}
            autoFocus
            className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90"
          >
            Rester connecté
          </button>
        </div>
      </div>
    </div>
  );
}
