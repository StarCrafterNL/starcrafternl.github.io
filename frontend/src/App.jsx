import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/useAuth';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import OverMijPage from './pages/OverMijPage';
import ContactPage from './pages/ContactPage';
import AdminContactPage from './pages/AdminContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import './styling/style.css';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header>
      <nav className="topnav" id="topnav" aria-label="Hoofdnavigatie">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/overmij">Over mij</Link></li>
          <li><Link to="/projects">Portfolio</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          {user?.rol === 'Admin' && (
            <li><Link to="/admin/contact">Berichten</Link></li>
          )}
        </ul>
        <ul>
          {user ? (
            <>
              <li><span className="nav-user">{user.email} ({user.rol})</span></li>
              <li><button type="button" className="nav-logout-btn" onClick={logout}>Uitloggen</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Inloggen</Link></li>
              <li><Link to="/register">Registreren</Link></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Vigo Wentink. Alle rechten voorbehouden.</p>

      <h2>contactformulier</h2>
      <Link to="/contact">
        <img src="/images/email-envelope-white-icon.webp" width="40" alt="Contactformulier" />
      </Link>

      <h2>Sociale media</h2>
      <a href="https://www.linkedin.com/in/vigowentink/" className="fa fa-linkedin" aria-label="LinkedIn"></a>
      <a href="https://www.facebook.com/VigoWentink/" className="fa fa-facebook" aria-label="Facebook"></a>
      <a href="https://www.instagram.com/vigo_wentink/" className="fa fa-instagram" aria-label="Instagram"></a>
      <a href="https://x.com/vigowentink?s=11&t=1pwHImI7WQeTVepbs_tzJQ" className="fa fa-twitter" aria-label="X"></a>
    </footer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/overmij" element={<OverMijPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/contact" element={<AdminContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}