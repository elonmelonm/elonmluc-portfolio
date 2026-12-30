import { useState } from 'react';
import { LogOut, FolderGit2, Briefcase, GraduationCap, Award, BarChart3, FileText, UserRound, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../../components/ThemeToggle';
import ProjectsManager from '../../components/admin/ProjectsManager';
import ExperiencesManager from '../../components/admin/ExperiencesManager';
import EducationsManager from '../../components/admin/EducationsManager';
import CertificationsManager from '../../components/admin/CertificationsManager';
import SettingsManager from '../../components/admin/SettingsManager';
import ProfileManager from '../../components/admin/ProfileManager';
import StatsView from '../../components/admin/StatsView';
import IdleLogoutGuard from '../../components/admin/IdleLogoutGuard';
import '../../styles/admin.css';

type Tab = 'projects' | 'experiences' | 'educations' | 'certifications' | 'cv' | 'profile' | 'stats';

const tabs: { id: Tab; label: string; icon: typeof FolderGit2 }[] = [
  { id: 'projects', label: 'Projets', icon: FolderGit2 },
  { id: 'experiences', label: 'Expériences', icon: Briefcase },
  { id: 'educations', label: 'Éducation', icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'cv', label: 'CV', icon: FileText },
  { id: 'profile', label: 'Profil', icon: UserRound },
  { id: 'stats', label: 'Statistiques', icon: BarChart3 },
];

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('projects');

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="admin min-h-screen bg-light-bg dark:bg-dark-bg lg:flex">
      <IdleLogoutGuard />

      {/* Barre latérale noire sur ordinateur, bandeau noir en haut sur téléphone */}
      <aside className="admin-cote lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 flex flex-col">
        <div className="flex items-center justify-between gap-4 px-5 pt-5 pb-4 lg:block lg:px-6 lg:pt-8 lg:pb-8">
          <div>
            <div className="admin-logo">ELONM</div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/60">Espace admin</p>
          </div>
          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <button onClick={handleSignOut} className="p-2.5 rounded-lg hover:bg-white/10" aria-label="Déconnexion" title="Déconnexion">
              <LogOut size={18} />
            </button>
          </div>
        </div>

        <nav className="admin-onglets px-3 pb-3 lg:flex lg:flex-col lg:gap-1 lg:pb-0" aria-label="Sections de l'admin">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
              className="admin-onglet"
            >
              <t.icon size={18} /> {t.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex lg:flex-col lg:gap-1 mt-auto px-3 pb-6">
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-onglet">
            <ExternalLink size={18} /> Voir le site
          </a>
          <button onClick={handleSignOut} className="admin-onglet">
            <LogOut size={18} /> Déconnexion
          </button>
          <div className="flex items-center justify-between gap-2 mt-4 pt-4 px-3 border-t border-white/10">
            <p className="text-xs text-white/55 truncate" title={user?.email ?? ''}>{user?.email}</p>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <main className="admin-contenu flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
          {tab === 'projects' && <ProjectsManager />}
          {tab === 'experiences' && <ExperiencesManager />}
          {tab === 'educations' && <EducationsManager />}
          {tab === 'certifications' && <CertificationsManager />}
          {tab === 'cv' && <SettingsManager />}
          {tab === 'profile' && <ProfileManager />}
          {tab === 'stats' && <StatsView />}
        </div>
      </main>
    </div>
  );
}
