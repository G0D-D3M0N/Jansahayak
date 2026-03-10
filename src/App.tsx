import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import VoiceAssistant from './components/VoiceAssistant';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Schemes from './pages/Schemes';
import SchemeDetails from './pages/SchemeDetails';
import Eligibility from './pages/Eligibility';
import Feedback from './pages/Feedback';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';

function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isLogin = location.pathname === '/login';
  const isAdmin = location.pathname === '/admin';

  // Hide navbar/footer on login and admin pages
  const hideNavFooter = isLogin || isAdmin;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Scroll to top on route change */}
      <ScrollToTop />
      
      {/* Floating scroll to top button */}
      {!hideNavFooter && <ScrollToTopButton />}
      
      {/* Voice Assistant for accessibility */}
      {!hideNavFooter && <VoiceAssistant />}
      
      {/* AI Chatbot */}
      {!hideNavFooter && <Chatbot />}
      
      {/* Navigation */}
      {!hideNavFooter && <Navbar />}
      
      {/* Main Content */}
      <main className={`flex-grow ${isHome || hideNavFooter ? '' : 'pt-16'}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/schemes/:id" element={<SchemeDetails />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
              <p className="text-gray-600 mb-6">Page not found</p>
              <a href="/" className="bg-[#FF9933] text-white px-6 py-2 rounded-lg font-bold">Go Home</a>
            </div>
          } />
        </Routes>
      </main>
      
      {/* Footer - Hide on Home, Login, Admin pages */}
      {!isHome && !hideNavFooter && <Footer />}
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <Layout />
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}
