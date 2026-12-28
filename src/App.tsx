import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

// Pages chargées à la demande, puis en avance dès que le navigateur est libre : le premier affichage reste léger.
const pages = {
  About: () => import('./pages/AboutPage'),
  Skills: () => import('./pages/SkillsPage'),
  Journey: () => import('./pages/JourneyPage'),
  Contact: () => import('./pages/ContactPage'),
  CaseStudy: () => import('./pages/ProjectCaseStudy'),
  Services: () => import('./pages/ServicesPage'),
};
const AboutPage = lazy(pages.About);
const SkillsPage = lazy(pages.Skills);
const JourneyPage = lazy(pages.Journey);
const ContactPage = lazy(pages.Contact);
const ProjectCaseStudy = lazy(pages.CaseStudy);
const ServicesPage = lazy(pages.Services);
window.addEventListener('load', () => setTimeout(() => Object.values(pages).forEach((charger) => charger().catch(() => {})), 2500), { once: true });

// L'admin est chargé à part : les visiteurs ne le téléchargent pas.
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:slug" element={<ProjectCaseStudy />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="skills" element={<SkillsPage />} />
              <Route path="journey" element={<JourneyPage />} />
              <Route path="contact" element={<ContactPage />} />
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
          </Suspense>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
