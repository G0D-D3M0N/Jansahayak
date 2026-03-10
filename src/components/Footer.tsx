import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleFeedbackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    setStatus('sending');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Feedback submitted:', { email, feedback });
      setStatus('sent');
      setFeedback('');
      setEmail('');
      
      setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="bg-gray-900 text-white mt-auto border-b-4 border-[#138808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Description */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="48" fill="#000080" />
                  <circle cx="50" cy="50" r="44" fill="white" />
                  <path d="M 15 50 A 35 35 0 0 1 85 50" fill="none" stroke="#FF9933" strokeWidth="6" />
                  <path d="M 15 50 A 35 35 0 0 0 85 50" fill="none" stroke="#138808" strokeWidth="6" />
                  <text x="50" y="62" textAnchor="middle" fill="#000080" fontSize="22" fontWeight="bold" fontFamily="Arial">JS</text>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-xl text-white tracking-tight">JANSAHAYAK</span>
                <span className="text-[10px] text-gray-400 tracking-widest">{t('siteNameHindi')}</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              {t('footerComponent.description')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#FF9933] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-[#FF9933] transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-[#FF9933] transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#FF9933]">{t('footerComponent.quickLinks')}</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">{t('footerComponent.home')}</Link></li>
              <li><Link to="/schemes" className="hover:text-white transition-colors">{t('footerComponent.browseSchemes')}</Link></li>
              <li><Link to="/eligibility" className="hover:text-white transition-colors">{t('footerComponent.checkEligibility')}</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('footerComponent.contactUs')}</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#138808]">{t('footerComponent.contactSupport')}</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2"><Phone size={16} /> 1800-XXX-XXXX</li>
              <li className="flex items-center gap-2"><Mail size={16} /> help@jansahayak.in</li>
            </ul>
          </div>

          {/* Feedback Form */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">{t('footerComponent.feedback')}</h3>
            <form onSubmit={handleFeedbackSubmit} className="space-y-2">
              <input 
                type="email" 
                placeholder={t('footerComponent.emailPlaceholder')}
                className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF9933]"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder={t('footerComponent.suggestionPlaceholder')}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF9933]"
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  required
                />
                <button 
                  type="submit" 
                  disabled={status === 'sending'}
                  className="bg-[#000080] hover:bg-blue-900 text-white p-2 rounded transition-colors"
                >
                  {status === 'sending' ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : status === 'sent' ? (
                    <span className="text-green-400 text-xs">✓</span>
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </div>
              {status === 'sent' && <p className="text-green-400 text-xs">{t('footerComponent.thanksFeedback')}</p>}
            </form>
          </div>

        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>© 2025 JANSAHAYAK. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
