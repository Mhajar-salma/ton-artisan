import { Route, Routes } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import SearchResultsPage from './pages/SearchResultsPage';
import ArtisanDetailPage from './pages/ArtisanDetailPage';
import LegalPage from './pages/LegalPage';
import PrivacyPage from './pages/PrivacyPage';
import AccessibilityPage from './pages/AccessibilityPage';
import CookiesPage from './pages/CookiesPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <div className="app-shell d-flex flex-column min-vh-100">
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <Header />

      <main id="main-content" className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/artisans/:category" element={<CategoryPage />} />
          <Route path="/recherche" element={<SearchResultsPage />} />
          <Route path="/artisan/:id" element={<ArtisanDetailPage />} />
          <Route path="/mentions-legales" element={<LegalPage />} />
          <Route path="/donnees-personnelles" element={<PrivacyPage />} />
          <Route path="/accessibilite" element={<AccessibilityPage />} />
          <Route path="/cookies" element={<CookiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;