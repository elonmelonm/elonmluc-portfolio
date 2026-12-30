import React, { useState } from 'react';
import { useNavigate, Navigate, useSearchParams } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/admin.css';
import ThemeToggle from '../../components/ThemeToggle';

const AdminLogin = () => {
  const { signIn, session } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const idleLogout = searchParams.get('raison') === 'inactivite';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Déjà connecté → vers le dashboard.
  if (session) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      navigate('/admin', { replace: true });
    }
  };

  const champ =
    'w-full mb-4 px-4 py-3 bg-white dark:bg-white/5 border border-secondary/15 dark:border-white/15 text-secondary dark:text-white outline-none';

  return (
    <div className="admin min-h-screen grid lg:grid-cols-2 bg-light-bg dark:bg-dark-bg">
      {/* Côté identité : le nom en rouge sur noir, comme l'accueil du site */}
      <div className="admin-cote relative overflow-hidden flex flex-col justify-between p-6 sm:p-10 min-h-[220px] lg:min-h-screen">
        <a href="/" className="text-sm font-semibold text-white/70 hover:text-white w-fit">elonm.luc</a>
        <div>
          <div className="admin-logo !text-[clamp(88px,14vw,220px)] !leading-[0.82]">ELONM</div>
          <p className="mt-4 max-w-[34ch] text-white/70">Espace de gestion du portfolio : projets, parcours, CV et statistiques.</p>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <h1 className="titre text-[clamp(44px,6vw,64px)] text-secondary dark:text-white">Connexion</h1>
          <p className="mt-3 mb-8 text-gray-600 dark:text-gray-400">Accès réservé à l'administrateur du site.</p>

          {idleLogout && (
            <p role="status" className="mb-6 px-4 py-3 rounded-lg text-sm bg-amber-500/10 text-amber-800 dark:text-amber-300">
              Tu as été déconnecté après une période d'inactivité. Reconnecte-toi pour continuer.
            </p>
          )}

          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
          <input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required className={champ} placeholder="you@email.com" />

          <label htmlFor="mdp" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Mot de passe</label>
          <input id="mdp" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required className={champ} placeholder="••••••••" />

          {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400 mb-4">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 flex items-center justify-center gap-2 min-h-[52px] px-4 bg-primary text-white font-bold disabled:opacity-60"
          >
            <LogIn size={18} />
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
