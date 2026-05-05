import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Splash from './pages/Splash';
import Home from './pages/Home';
import Archive from './pages/Archive';
import Settings from './pages/Settings';
import Notice from './pages/Notice';
import NoticeDetail from './pages/NoticeDetail';
import Inquiry from './pages/Inquiry';
import Help from './pages/Help';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import VerseDetail from './pages/VerseDetail';
import Admin from './pages/Admin';
import Login from './pages/Login';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Splash />} />
              <Route path="/home" element={<Home />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/favorites" element={<Archive />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/notice" element={<Notice />} />
              <Route path="/notice/:id" element={<NoticeDetail />} />
              <Route path="/inquiry" element={<Inquiry />} />
              <Route path="/help" element={<Help />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/verse/:id" element={<VerseDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </Layout>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}
