import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, User, ChevronDown, Shield, LogOut, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { language, setLanguage, t, languages, currentLanguage } = useLanguage();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode);
    setIsLangOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0 border-t-4 border-[#FF9933]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              {/* New Simple Logo - Hand + Heart */}
              <div className="relative w-11 h-11">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {/* Circular background with tricolor */}
                  <circle cx="50" cy="50" r="48" fill="#000080" />
                  <circle cx="50" cy="50" r="44" fill="white" />
                  {/* Tricolor arc at top */}
                  <path d="M 15 50 A 35 35 0 0 1 85 50" fill="none" stroke="#FF9933" strokeWidth="6" />
                  {/* Green arc at bottom */}
                  <path d="M 15 50 A 35 35 0 0 0 85 50" fill="none" stroke="#138808" strokeWidth="6" />
                  {/* Helping hand icon */}
                  <g transform="translate(30, 28) scale(0.4)">
                    <path d="M50 20 C30 20 20 40 20 60 C20 80 35 95 50 95 C65 95 80 80 80 60 C80 40 70 20 50 20" fill="#FF9933" />
                    <path d="M45 35 L55 35 L55 55 L70 55 L50 80 L30 55 L45 55 Z" fill="#000080" />
                  </g>
                  {/* JS letters */}
                  <text x="50" y="62" textAnchor="middle" fill="#000080" fontSize="22" fontWeight="bold" fontFamily="Arial">JS</text>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-xl text-[#000080] tracking-tight">JANSAHAYAK</span>
                <span className="text-[10px] text-gray-500 tracking-widest">{t('siteNameHindi')}</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-[#FF9933] font-medium transition-colors">{t('nav.home')}</Link>
            <Link to="/schemes" className="text-gray-600 hover:text-[#FF9933] font-medium transition-colors">{t('nav.schemes')}</Link>
            <Link to="/eligibility" className="text-gray-600 hover:text-[#FF9933] font-medium transition-colors">{t('nav.eligibility')}</Link>
            <Link to="/feedback" className="text-gray-600 hover:text-[#FF9933] font-medium transition-colors">{t('nav.feedback')}</Link>
            
            <div className="flex items-center space-x-4 ml-4">
              {/* Language Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-1 text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <Globe size={16} />
                  <span>{currentLanguage.nativeName}</span>
                  <ChevronDown size={14} className={`transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isLangOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setIsLangOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-20 max-h-80 overflow-y-auto">
                      <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b">
                        Select Language
                      </div>
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => handleLanguageChange(lang.code)}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${
                            language === lang.code ? 'bg-orange-50 text-[#FF9933]' : 'text-gray-700'
                          }`}
                        >
                          <span className="font-medium">{lang.nativeName}</span>
                          <span className="text-xs text-gray-400">{lang.name}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              
              {/* User Menu */}
              {isAuthenticated ? (
                <div className="relative">
                  <button 
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 text-[#000080] font-medium hover:text-[#FF9933] transition-colors"
                  >
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold ${
                      isAdmin 
                        ? 'bg-gradient-to-br from-[#FF9933] to-red-500' 
                        : 'bg-gradient-to-br from-[#FF9933] to-[#138808]'
                    }`}>
                      {isAdmin ? <Shield size={18} /> : user?.name.charAt(0)}
                    </div>
                    <span className="hidden lg:block">{user?.name.split(' ')[0]}</span>
                    <ChevronDown size={14} className={`transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isUserMenuOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setIsUserMenuOpen(false)}
                      />
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-20">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="font-semibold text-gray-800">{user?.name}</p>
                          <p className="text-sm text-gray-500">{user?.email}</p>
                          {isAdmin && (
                            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-orange-100 text-[#FF9933] text-xs font-semibold rounded-full">
                              <Shield size={12} /> Admin
                            </span>
                          )}
                        </div>
                        
                        <Link
                          to="/dashboard"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <LayoutDashboard size={18} />
                          {language === 'hi' ? 'मेरा डैशबोर्ड' : 'My Dashboard'}
                        </Link>

                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 text-[#FF9933] hover:bg-orange-50 transition-colors"
                          >
                            <Shield size={18} />
                            {language === 'hi' ? 'एडमिन पैनल' : 'Admin Panel'}
                          </Link>
                        )}

                        <hr className="my-2" />

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={18} />
                          {language === 'hi' ? 'लॉग आउट' : 'Logout'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link 
                  to="/login"
                  className="flex items-center gap-1 text-sm font-semibold text-white bg-[#000080] px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors"
                >
                  <User size={16} /> {t('nav.login')}
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-800 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#FF9933] hover:bg-gray-50" onClick={() => setIsOpen(false)}>{t('nav.home')}</Link>
            <Link to="/schemes" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#FF9933] hover:bg-gray-50" onClick={() => setIsOpen(false)}>{t('nav.schemes')}</Link>
            <Link to="/eligibility" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#FF9933] hover:bg-gray-50" onClick={() => setIsOpen(false)}>{t('nav.eligibility')}</Link>
            <Link to="/feedback" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#FF9933] hover:bg-gray-50" onClick={() => setIsOpen(false)}>{t('nav.feedback')}</Link>
            
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-[#000080] hover:text-[#FF9933] hover:bg-gray-50" onClick={() => setIsOpen(false)}>
                  {language === 'hi' ? 'मेरा डैशबोर्ड' : 'My Dashboard'}
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-[#FF9933] hover:bg-orange-50 flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <Shield size={16} />
                    {language === 'hi' ? 'एडमिन पैनल' : 'Admin Panel'}
                  </Link>
                )}
              </>
            )}
            
            {/* Mobile Language Selector */}
            <div className="px-3 py-2">
              <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Select Language</p>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { handleLanguageChange(lang.code); setIsOpen(false); }}
                    className={`px-3 py-2 text-sm rounded-lg text-left ${
                      language === lang.code 
                        ? 'bg-[#FF9933] text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {lang.nativeName}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Login/Logout */}
            {isAuthenticated ? (
              <div className="px-3 py-2 border-t border-gray-200 mt-2">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    isAdmin 
                      ? 'bg-gradient-to-br from-[#FF9933] to-red-500' 
                      : 'bg-gradient-to-br from-[#FF9933] to-[#138808]'
                  }`}>
                    {isAdmin ? <Shield size={20} /> : user?.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                </div>
                <button 
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md text-base font-medium text-white bg-red-500 hover:bg-red-600"
                >
                  <LogOut size={16} /> {language === 'hi' ? 'लॉग आउट' : 'Logout'}
                </button>
              </div>
            ) : (
              <Link 
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 mx-3 mt-2 rounded-md text-base font-medium text-white bg-[#000080] hover:bg-blue-900 text-center"
              >
                <User size={16} className="inline mr-2" /> {t('nav.login')}
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
