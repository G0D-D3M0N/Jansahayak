import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight, 
  Shield, CheckCircle, Loader2, MapPin, Calendar,
  Fingerprint, CreditCard, AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

type Step = 'login' | 'register' | 'verify-aadhaar' | 'verify-otp' | 'profile-complete';

interface AadhaarData {
  aadhaarNumber: string;
  name: string;
  dob: string;
  gender: string;
  address: string;
  state: string;
  pincode: string;
  photo: string;
}

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { language } = useLanguage();
  
  const [step, setStep] = useState<Step>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Login form
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  
  // Register form
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  // Aadhaar verification
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [aadhaarData, setAadhaarData] = useState<AadhaarData | null>(null);
  const [consentGiven, setConsentGiven] = useState(false);
  
  // Temporary user data after login/register
  const [tempUser, setTempUser] = useState<any>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check for admin
      if (loginData.email === 'admin@jansahayak.in' && loginData.password === 'admin123') {
        login({
          id: 'admin-1',
          name: 'Administrator',
          email: 'admin@jansahayak.in',
          role: 'admin',
          isVerified: true
        });
        navigate('/admin');
        return;
      }
      
      // Regular user - need Aadhaar verification
      setTempUser({
        email: loginData.email,
        role: 'user'
      });
      setStep('verify-aadhaar');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setTempUser({
        name: registerData.name,
        email: registerData.email,
        phone: registerData.phone,
        role: 'user'
      });
      setStep('verify-aadhaar');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAadhaarSubmit = async () => {
    if (!consentGiven) {
      setError('Please provide consent to fetch your Aadhaar details');
      return;
    }
    
    if (aadhaarNumber.replace(/\s/g, '').length !== 12) {
      setError('Please enter a valid 12-digit Aadhaar number');
      return;
    }
    
    setError('');
    setIsLoading(true);
    
    try {
      // Simulate DigiLocker API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate OTP sent
      setStep('verify-otp');
    } catch (err) {
      setError('Failed to connect to DigiLocker. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpSubmit = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }
    
    setError('');
    setIsLoading(true);
    
    try {
      // Simulate OTP verification and fetch Aadhaar data
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulated Aadhaar data (In real app, this comes from DigiLocker)
      const mockAadhaarData: AadhaarData = {
        aadhaarNumber: aadhaarNumber.replace(/\s/g, ''),
        name: tempUser?.name || 'Rahul Kumar',
        dob: '1995-05-15',
        gender: 'Male',
        address: '123, Gandhi Nagar, Sector 5',
        state: 'Delhi',
        pincode: '110001',
        photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + aadhaarNumber
      };
      
      setAadhaarData(mockAadhaarData);
      setStep('profile-complete');
    } catch (err) {
      setError('OTP verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteProfile = () => {
    if (!aadhaarData) return;
    
    // Complete login with verified Aadhaar data
    login({
      id: 'user-' + Date.now(),
      name: aadhaarData.name,
      email: tempUser?.email || '',
      phone: tempUser?.phone || '',
      role: 'user',
      isVerified: true,
      aadhaarVerified: true,
      aadhaarData: {
        maskedNumber: `XXXX-XXXX-${aadhaarData.aadhaarNumber.slice(-4)}`,
        dob: aadhaarData.dob,
        gender: aadhaarData.gender,
        state: aadhaarData.state,
        pincode: aadhaarData.pincode
      }
    });
    
    navigate('/eligibility');
  };

  const formatAadhaar = (value: string) => {
    const numbers = value.replace(/\D/g, '').slice(0, 12);
    const parts = numbers.match(/.{1,4}/g);
    return parts ? parts.join(' ') : numbers;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FF9933]/5 via-white to-[#138808]/5 py-8 px-4">
      <div className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {/* Login Form */}
          {step === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
                <div className="bg-[#000080] p-6 text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#FF9933] via-white to-[#138808] rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-[#000080]">जन</span>
                  </div>
                  <h1 className="text-2xl font-bold text-white">JANSAHAYAK</h1>
                  <p className="text-white/70 text-sm mt-1">
                    {language === 'hi' ? 'अपने खाते में लॉगिन करें' : 'Login to your account'}
                  </p>
                </div>
              </div>
              
              <form onSubmit={handleLogin} className="p-6 space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700 text-sm">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'ईमेल' : 'Email'} *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9933] focus:border-transparent"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'पासवर्ड' : 'Password'} *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9933] focus:border-transparent"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-[#FF9933] to-[#FF6600] text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <>
                      {language === 'hi' ? 'लॉगिन करें' : 'Login'}
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
                
                <div className="text-center text-sm text-gray-600">
                  {language === 'hi' ? 'खाता नहीं है?' : "Don't have an account?"}{' '}
                  <button
                    type="button"
                    onClick={() => setStep('register')}
                    className="text-[#138808] font-semibold hover:underline"
                  >
                    {language === 'hi' ? 'रजिस्टर करें' : 'Register'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Register Form */}
          {step === 'register' && (
            <motion.div
              key="register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
                <div className="bg-[#000080] p-6 text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#FF9933] via-white to-[#138808] rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-[#000080]">जन</span>
                  </div>
                  <h1 className="text-2xl font-bold text-white">JANSAHAYAK</h1>
                  <p className="text-white/70 text-sm mt-1">
                    {language === 'hi' ? 'नया खाता बनाएं' : 'Create a new account'}
                  </p>
                </div>
              </div>
              
              <form onSubmit={handleRegister} className="p-6 space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700 text-sm">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'पूरा नाम' : 'Full Name'} *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#138808] focus:border-transparent"
                      placeholder={language === 'hi' ? 'अपना नाम लिखें' : 'Enter your name'}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'ईमेल' : 'Email'} *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#138808] focus:border-transparent"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'मोबाइल नंबर' : 'Mobile Number'} *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="tel"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData({...registerData, phone: e.target.value.replace(/\D/g, '').slice(0, 10)})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#138808] focus:border-transparent"
                      placeholder="9876543210"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'पासवर्ड' : 'Password'} *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={registerData.password}
                      onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                      className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#138808] focus:border-transparent"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'पासवर्ड की पुष्टि करें' : 'Confirm Password'} *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#138808] focus:border-transparent"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-[#138808] to-[#0d5c06] text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <>
                      {language === 'hi' ? 'आगे बढ़ें' : 'Continue'}
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
                
                <div className="text-center text-sm text-gray-600">
                  {language === 'hi' ? 'पहले से खाता है?' : 'Already have an account?'}{' '}
                  <button
                    type="button"
                    onClick={() => setStep('login')}
                    className="text-[#FF9933] font-semibold hover:underline"
                  >
                    {language === 'hi' ? 'लॉगिन करें' : 'Login'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Aadhaar Verification */}
          {step === 'verify-aadhaar' && (
            <motion.div
              key="aadhaar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
                <div className="bg-[#000080] p-6 text-center">
                  <div className="w-16 h-16 mx-auto bg-white rounded-xl flex items-center justify-center mb-4">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/Aadhaar_Logo.svg/1200px-Aadhaar_Logo.svg.png" 
                      alt="Aadhaar" 
                      className="h-10"
                    />
                  </div>
                  <h1 className="text-xl font-bold text-white">
                    {language === 'hi' ? 'आधार सत्यापन' : 'Aadhaar Verification'}
                  </h1>
                  <p className="text-white/70 text-sm mt-1">
                    {language === 'hi' 
                      ? 'DigiLocker के माध्यम से अपना आधार सत्यापित करें' 
                      : 'Verify your Aadhaar via DigiLocker'}
                  </p>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                {/* DigiLocker Badge */}
                <div className="flex items-center justify-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <img 
                    src="https://www.digilocker.gov.in/assets/img/digilocker_logo.png" 
                    alt="DigiLocker" 
                    className="h-8"
                  />
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-800">Powered by DigiLocker</p>
                    <p className="text-xs text-gray-500">Government of India</p>
                  </div>
                </div>
                
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700 text-sm">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'hi' ? 'आधार नंबर' : 'Aadhaar Number'} *
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={aadhaarNumber}
                      onChange={(e) => setAadhaarNumber(formatAadhaar(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9933] focus:border-transparent text-lg tracking-widest"
                      placeholder="XXXX XXXX XXXX"
                      maxLength={14}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {language === 'hi' 
                      ? 'अपना 12 अंकों का आधार नंबर दर्ज करें' 
                      : 'Enter your 12-digit Aadhaar number'}
                  </p>
                </div>
                
                {/* Consent Checkbox */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="mt-1 w-5 h-5 text-[#138808] rounded focus:ring-[#138808]"
                    />
                    <span className="text-sm text-gray-600">
                      {language === 'hi' 
                        ? 'मैं JANSAHAYAK को DigiLocker के माध्यम से मेरा आधार विवरण प्राप्त करने की अनुमति देता/देती हूं। यह जानकारी केवल योजना पात्रता जांच के लिए उपयोग की जाएगी।'
                        : 'I authorize JANSAHAYAK to fetch my Aadhaar details via DigiLocker. This information will be used only for scheme eligibility verification.'}
                    </span>
                  </label>
                </div>
                
                <button
                  onClick={handleAadhaarSubmit}
                  disabled={isLoading || !consentGiven || aadhaarNumber.replace(/\s/g, '').length !== 12}
                  className="w-full py-3 bg-gradient-to-r from-[#FF9933] to-[#FF6600] text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      {language === 'hi' ? 'कनेक्ट हो रहा है...' : 'Connecting...'}
                    </>
                  ) : (
                    <>
                      <Fingerprint size={20} />
                      {language === 'hi' ? 'OTP भेजें' : 'Send OTP'}
                    </>
                  )}
                </button>
                
                <p className="text-center text-xs text-gray-500">
                  {language === 'hi' 
                    ? 'आपके आधार से जुड़े मोबाइल पर OTP भेजा जाएगा'
                    : 'OTP will be sent to your Aadhaar-linked mobile'}
                </p>
              </div>
            </motion.div>
          )}

          {/* OTP Verification */}
          {step === 'verify-otp' && (
            <motion.div
              key="otp"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
                <div className="bg-[#000080] p-6 text-center">
                  <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-4">
                    <Shield className="text-[#138808]" size={32} />
                  </div>
                  <h1 className="text-xl font-bold text-white">
                    {language === 'hi' ? 'OTP सत्यापन' : 'OTP Verification'}
                  </h1>
                  <p className="text-white/70 text-sm mt-1">
                    {language === 'hi' 
                      ? `XXXXXX${aadhaarNumber.slice(-4)} पर OTP भेजा गया`
                      : `OTP sent to XXXXXX${aadhaarNumber.slice(-4)}`}
                  </p>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700 text-sm">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
                    {language === 'hi' ? '6 अंकों का OTP दर्ज करें' : 'Enter 6-digit OTP'}
                  </label>
                  <div className="flex justify-center gap-2">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value.replace(/\D/g, ''))}
                        className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933]"
                      />
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={handleOtpSubmit}
                  disabled={isLoading || otp.join('').length !== 6}
                  className="w-full py-3 bg-gradient-to-r from-[#138808] to-[#0d5c06] text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      {language === 'hi' ? 'सत्यापित हो रहा है...' : 'Verifying...'}
                    </>
                  ) : (
                    <>
                      <CheckCircle size={20} />
                      {language === 'hi' ? 'सत्यापित करें' : 'Verify OTP'}
                    </>
                  )}
                </button>
                
                <div className="text-center">
                  <button className="text-sm text-[#FF9933] hover:underline">
                    {language === 'hi' ? 'OTP दोबारा भेजें' : 'Resend OTP'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Profile Complete */}
          {step === 'profile-complete' && aadhaarData && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
                <div className="bg-[#138808] p-6 text-center">
                  <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center mb-4 border-4 border-white/30">
                    <CheckCircle className="text-[#138808]" size={40} />
                  </div>
                  <h1 className="text-xl font-bold text-white">
                    {language === 'hi' ? 'सत्यापन सफल!' : 'Verification Successful!'}
                  </h1>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                {/* User Profile Card */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={aadhaarData.photo}
                      alt="Profile"
                      className="w-16 h-16 rounded-full border-2 border-[#FF9933]"
                    />
                    <div>
                      <h3 className="font-bold text-gray-800">{aadhaarData.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Shield size={12} className="text-[#138808]" />
                        {language === 'hi' ? 'आधार सत्यापित' : 'Aadhaar Verified'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar size={14} className="text-[#FF9933]" />
                      <span>{aadhaarData.dob}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <User size={14} className="text-[#FF9933]" />
                      <span>{aadhaarData.gender}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 col-span-2">
                      <MapPin size={14} className="text-[#FF9933]" />
                      <span>{aadhaarData.state} - {aadhaarData.pincode}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-blue-800">
                    <strong>{language === 'hi' ? '🎯 अगला कदम:' : '🎯 Next Step:'}</strong>{' '}
                    {language === 'hi' 
                      ? 'आपके विवरण के आधार पर हम आपके लिए उपयुक्त योजनाएं खोजेंगे।'
                      : 'Based on your details, we will find suitable schemes for you.'}
                  </p>
                </div>
                
                <button
                  onClick={handleCompleteProfile}
                  className="w-full py-3 bg-gradient-to-r from-[#138808] to-[#0d5c06] text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  {language === 'hi' ? 'योजनाएं खोजें' : 'Find Schemes'}
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
