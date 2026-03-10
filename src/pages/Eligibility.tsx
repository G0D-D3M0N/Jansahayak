import { useState, FormEvent, ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertCircle, 
  CheckCircle, 
  User, 
  Wallet, 
  Briefcase, 
  MapPin,
  ArrowRight,
  Star,
  FileText,
  RefreshCw,
  Sparkles,
  Shield,
  Heart,
  GraduationCap,
  Home,
  Tractor,
  Baby,
  Banknote
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { schemes, getSchemeInLanguage, getCategoryInLanguage } from '../data/schemes';

interface FormData {
  age: string;
  gender: string;
  category: string;
  income: string;
  occupation: string;
  state: string;
  isMarried: string;
  hasChildren: string;
  isDisabled: string;
  education: string;
}

// Validation function for each step
const isStep1Valid = (data: FormData): boolean => {
  return data.age !== '' && data.gender !== '' && data.state !== '' && data.education !== '';
};

const isStep2Valid = (data: FormData): boolean => {
  return data.income !== '' && data.category !== '';
};

const isStep3Valid = (data: FormData): boolean => {
  return data.occupation !== '';
};

const isStep4Valid = (data: FormData): boolean => {
  return data.isMarried !== '' && data.hasChildren !== '' && data.isDisabled !== '';
};

interface MatchedScheme {
  scheme: typeof schemes[0];
  matchScore: number;
  matchReasons: string[];
}

export default function Eligibility() {
  const { t, language } = useLanguage();
  const [step, setStep] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [matchedSchemes, setMatchedSchemes] = useState<MatchedScheme[]>([]);
  const [formData, setFormData] = useState<FormData>({
    age: '',
    gender: '',
    category: '',
    income: '',
    occupation: '',
    state: '',
    isMarried: '',
    hasChildren: '',
    isDisabled: '',
    education: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Housing': return <Home className="w-5 h-5" />;
      case 'Healthcare': return <Heart className="w-5 h-5" />;
      case 'Agriculture': return <Tractor className="w-5 h-5" />;
      case 'Education': return <GraduationCap className="w-5 h-5" />;
      case 'Financial': return <Banknote className="w-5 h-5" />;
      case 'Women & Child': return <Baby className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const calculateEligibility = () => {
    const age = parseInt(formData.age) || 0;
    const matched: MatchedScheme[] = [];

    schemes.forEach(scheme => {
      let matchScore = 0;
      const matchReasons: string[] = [];

      // Check each scheme's eligibility based on user input
      switch (scheme.id) {
        case 'pmay':
          // PMAY - Housing for low/medium income
          if (formData.income === 'none' || formData.income === 'low' || formData.income === 'medium') {
            matchScore += 40;
            matchReasons.push(language === 'hi' ? 'आय मानदंड पूर्ण' : 'Income criteria met');
          }
          if (age >= 21 && age <= 55) {
            matchScore += 30;
            matchReasons.push(language === 'hi' ? 'आयु सीमा में' : 'Within age limit');
          }
          if (formData.category === 'sc' || formData.category === 'st' || formData.category === 'obc') {
            matchScore += 20;
            matchReasons.push(language === 'hi' ? 'श्रेणी लाभ' : 'Category benefit');
          }
          if (formData.isMarried === 'yes') {
            matchScore += 10;
            matchReasons.push(language === 'hi' ? 'परिवार प्राथमिकता' : 'Family priority');
          }
          break;

        case 'ayushman':
          // Ayushman Bharat - Healthcare for low income
          if (formData.income === 'none' || formData.income === 'low') {
            matchScore += 50;
            matchReasons.push(language === 'hi' ? 'आय पात्रता पूर्ण' : 'Income eligibility met');
          }
          if (formData.category === 'sc' || formData.category === 'st') {
            matchScore += 25;
            matchReasons.push(language === 'hi' ? 'प्राथमिकता श्रेणी' : 'Priority category');
          }
          if (formData.occupation === 'farmer' || formData.occupation === 'unemployed' || formData.occupation === 'homemaker') {
            matchScore += 25;
            matchReasons.push(language === 'hi' ? 'व्यवसाय पात्र' : 'Occupation eligible');
          }
          break;

        case 'pmkisan':
          // PM Kisan - For farmers
          if (formData.occupation === 'farmer') {
            matchScore += 60;
            matchReasons.push(language === 'hi' ? 'किसान श्रेणी' : 'Farmer category');
          }
          if (formData.income === 'none' || formData.income === 'low' || formData.income === 'medium') {
            matchScore += 25;
            matchReasons.push(language === 'hi' ? 'आय सीमा में' : 'Within income limit');
          }
          if (age >= 18) {
            matchScore += 15;
            matchReasons.push(language === 'hi' ? 'वयस्क किसान' : 'Adult farmer');
          }
          break;

        case 'nsp':
          // National Scholarship Portal - For students
          if (formData.occupation === 'student') {
            matchScore += 50;
            matchReasons.push(language === 'hi' ? 'छात्र श्रेणी' : 'Student category');
          }
          if (formData.income === 'none' || formData.income === 'low' || formData.income === 'medium') {
            matchScore += 25;
            matchReasons.push(language === 'hi' ? 'आर्थिक पात्रता' : 'Economic eligibility');
          }
          if (formData.category === 'sc' || formData.category === 'st' || formData.category === 'obc') {
            matchScore += 15;
            matchReasons.push(language === 'hi' ? 'श्रेणी छात्रवृत्ति' : 'Category scholarship');
          }
          if (age >= 16 && age <= 35) {
            matchScore += 10;
            matchReasons.push(language === 'hi' ? 'आयु पात्र' : 'Age eligible');
          }
          break;

        case 'apy':
          // Atal Pension Yojana - For unorganized sector
          if (age >= 18 && age <= 40) {
            matchScore += 40;
            matchReasons.push(language === 'hi' ? 'आयु सीमा 18-40' : 'Age between 18-40');
          }
          if (formData.occupation === 'self' || formData.occupation === 'farmer' || formData.occupation === 'unemployed' || formData.occupation === 'homemaker') {
            matchScore += 35;
            matchReasons.push(language === 'hi' ? 'असंगठित क्षेत्र' : 'Unorganized sector');
          }
          if (formData.income === 'none' || formData.income === 'low' || formData.income === 'medium') {
            matchScore += 25;
            matchReasons.push(language === 'hi' ? 'आय पात्रता' : 'Income eligibility');
          }
          break;

        case 'pmmvy':
          // PMMVY - For pregnant women
          if (formData.gender === 'female') {
            matchScore += 40;
            matchReasons.push(language === 'hi' ? 'महिला लाभार्थी' : 'Female beneficiary');
          }
          if (formData.isMarried === 'yes') {
            matchScore += 30;
            matchReasons.push(language === 'hi' ? 'विवाहित महिला' : 'Married woman');
          }
          if (age >= 18 && age <= 45) {
            matchScore += 20;
            matchReasons.push(language === 'hi' ? 'प्रजनन आयु में' : 'Within reproductive age');
          }
          if (formData.income === 'none' || formData.income === 'low') {
            matchScore += 10;
            matchReasons.push(language === 'hi' ? 'आर्थिक सहायता' : 'Financial support');
          }
          break;
      }

      // Add bonus for disability
      if (formData.isDisabled === 'yes') {
        matchScore += 10;
        matchReasons.push(language === 'hi' ? 'विकलांगता प्राथमिकता' : 'Disability priority');
      }

      // Only include schemes with score > 30
      if (matchScore > 30) {
        matched.push({
          scheme,
          matchScore: Math.min(matchScore, 100),
          matchReasons
        });
      }
    });

    // Sort by match score
    matched.sort((a, b) => b.matchScore - a.matchScore);
    setMatchedSchemes(matched);
    setShowResults(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    calculateEligibility();
  };

  const resetForm = () => {
    setFormData({
      age: '',
      gender: '',
      category: '',
      income: '',
      occupation: '',
      state: '',
      isMarried: '',
      hasChildren: '',
      isDisabled: '',
      education: ''
    });
    setStep(1);
    setShowResults(false);
    setMatchedSchemes([]);
  };

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu & Kashmir', 'Ladakh'
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-[#FF9933] bg-orange-100';
    return 'text-blue-600 bg-blue-100';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return language === 'hi' ? 'उत्कृष्ट मिलान' : 'Excellent Match';
    if (score >= 60) return language === 'hi' ? 'अच्छा मिलान' : 'Good Match';
    return language === 'hi' ? 'संभावित मिलान' : 'Possible Match';
  };

  return (
    <div className="bg-gradient-to-b from-orange-50 via-white to-green-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF9933] to-[#138808] text-white px-4 py-2 rounded-full text-sm font-medium mb-4"
                >
                  <Sparkles className="w-4 h-4" />
                  {language === 'hi' ? 'व्यक्तिगत योजना खोजक' : 'Personalized Scheme Finder'}
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{t('eligibility.pageTitle')}</h1>
                <p className="text-gray-600 mt-2 max-w-2xl mx-auto">{t('eligibility.pageSubtitle')}</p>
              </div>

              {/* Step Indicators */}
              <div className="flex justify-center mb-8">
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                        step >= s 
                          ? 'bg-[#000080] text-white' 
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        {step > s ? <CheckCircle className="w-5 h-5" /> : s}
                      </div>
                      {s < 4 && (
                        <div className={`w-8 md:w-16 h-1 mx-1 rounded ${
                          step > s ? 'bg-[#000080]' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Form Card */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                {/* Progress Bar */}
                <div className="bg-gray-100 h-2 w-full">
                  <motion.div 
                    className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(step / 4) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                <form onSubmit={handleSubmit} className="p-6 md:p-8">
                  <AnimatePresence mode="wait">
                    {/* Step 1: Basic Details */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="bg-[#FF9933] text-white p-3 rounded-xl">
                            <User className="w-6 h-6" />
                          </div>
                          <div>
                            <h2 className="text-xl font-semibold text-gray-800">{t('eligibility.basicDetails')}</h2>
                            <p className="text-sm text-gray-500">{language === 'hi' ? 'अपनी मूल जानकारी दर्ज करें' : 'Enter your basic information'}</p>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t('eligibility.age')} <span className="text-red-500">*</span>
                            </label>
                            <input 
                              type="number" 
                              name="age" 
                              value={formData.age}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933] outline-none transition-all ${
                                formData.age === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              placeholder={t('eligibility.enterAge')}
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t('eligibility.gender')} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="gender" 
                              value={formData.gender}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933] outline-none transition-all ${
                                formData.gender === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{t('eligibility.selectGender')}</option>
                              <option value="male">{t('eligibility.male')}</option>
                              <option value="female">{t('eligibility.female')}</option>
                              <option value="other">{t('eligibility.other')}</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {language === 'hi' ? 'राज्य' : 'State'} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="state" 
                              value={formData.state}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933] outline-none transition-all ${
                                formData.state === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{language === 'hi' ? 'राज्य चुनें' : 'Select State'}</option>
                              {states.map(state => (
                                <option key={state} value={state}>{state}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {language === 'hi' ? 'शिक्षा' : 'Education'} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="education" 
                              value={formData.education}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933] outline-none transition-all ${
                                formData.education === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{language === 'hi' ? 'शिक्षा चुनें' : 'Select Education'}</option>
                              <option value="none">{language === 'hi' ? 'कोई नहीं' : 'No formal education'}</option>
                              <option value="primary">{language === 'hi' ? 'प्राथमिक' : 'Primary (1-5)'}</option>
                              <option value="secondary">{language === 'hi' ? 'माध्यमिक' : 'Secondary (6-10)'}</option>
                              <option value="higher">{language === 'hi' ? 'उच्च माध्यमिक' : 'Higher Secondary (11-12)'}</option>
                              <option value="graduate">{language === 'hi' ? 'स्नातक' : 'Graduate'}</option>
                              <option value="postgraduate">{language === 'hi' ? 'स्नातकोत्तर' : 'Post Graduate'}</option>
                            </select>
                          </div>
                        </div>

                        {/* Validation Message */}
                        {!isStep1Valid(formData) && (
                          <div className="flex items-center gap-2 text-red-600 text-sm mt-4">
                            <AlertCircle className="w-4 h-4" />
                            {language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : 'Please fill all required fields'}
                          </div>
                        )}

                        <div className="flex justify-end pt-4">
                          <button 
                            type="button" 
                            onClick={nextStep}
                            disabled={!isStep1Valid(formData)}
                            className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg ${
                              isStep1Valid(formData)
                                ? 'bg-[#000080] text-white hover:bg-blue-900 hover:shadow-xl cursor-pointer'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            {t('eligibility.next')}
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Economic Status */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="bg-[#138808] text-white p-3 rounded-xl">
                            <Wallet className="w-6 h-6" />
                          </div>
                          <div>
                            <h2 className="text-xl font-semibold text-gray-800">{t('eligibility.economicStatus')}</h2>
                            <p className="text-sm text-gray-500">{language === 'hi' ? 'आर्थिक जानकारी दर्ज करें' : 'Enter your economic details'}</p>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t('eligibility.annualIncome')} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="income" 
                              value={formData.income}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#138808] focus:border-[#138808] outline-none transition-all ${
                                formData.income === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{t('eligibility.selectIncome')}</option>
                              <option value="none">{language === 'hi' ? 'कोई आय नहीं' : 'No Income'}</option>
                              <option value="low">{t('eligibility.below2_5Lakh')}</option>
                              <option value="medium">{t('eligibility.2_5To8Lakh')}</option>
                              <option value="high">{t('eligibility.above8Lakh')}</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t('eligibility.socialCategory')} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="category" 
                              value={formData.category}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#138808] focus:border-[#138808] outline-none transition-all ${
                                formData.category === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{t('eligibility.selectCategory')}</option>
                              <option value="general">{t('eligibility.general')}</option>
                              <option value="obc">{t('eligibility.obc')}</option>
                              <option value="sc">{t('eligibility.sc')}</option>
                              <option value="st">{t('eligibility.st')}</option>
                            </select>
                          </div>
                        </div>

                        {/* Validation Message */}
                        {!isStep2Valid(formData) && (
                          <div className="flex items-center gap-2 text-red-600 text-sm mt-4">
                            <AlertCircle className="w-4 h-4" />
                            {language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : 'Please fill all required fields'}
                          </div>
                        )}

                        <div className="flex justify-between pt-4">
                          <button 
                            type="button" 
                            onClick={prevStep}
                            className="text-gray-600 font-semibold px-6 py-3 hover:bg-gray-100 rounded-xl transition-all"
                          >
                            {t('eligibility.back')}
                          </button>
                          <button 
                            type="button" 
                            onClick={nextStep}
                            disabled={!isStep2Valid(formData)}
                            className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg ${
                              isStep2Valid(formData)
                                ? 'bg-[#000080] text-white hover:bg-blue-900 hover:shadow-xl cursor-pointer'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            {t('eligibility.next')}
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Occupation */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="bg-[#000080] text-white p-3 rounded-xl">
                            <Briefcase className="w-6 h-6" />
                          </div>
                          <div>
                            <h2 className="text-xl font-semibold text-gray-800">{t('eligibility.occupationMore')}</h2>
                            <p className="text-sm text-gray-500">{language === 'hi' ? 'अपना व्यवसाय बताएं' : 'Tell us about your occupation'}</p>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t('eligibility.occupation')} <span className="text-red-500">*</span>
                          </label>
                          <select 
                            name="occupation" 
                            value={formData.occupation}
                            onChange={handleChange}
                            className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#000080] focus:border-[#000080] outline-none transition-all ${
                              formData.occupation === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                            }`}
                            required
                          >
                            <option value="">{t('eligibility.selectOccupation')}</option>
                            <option value="student">{t('eligibility.student')}</option>
                            <option value="farmer">{t('eligibility.farmer')}</option>
                            <option value="unemployed">{t('eligibility.unemployed')}</option>
                            <option value="employed">{t('eligibility.employedPrivate')}</option>
                            <option value="govt">{t('eligibility.govtEmployee')}</option>
                            <option value="self">{t('eligibility.selfEmployed')}</option>
                            <option value="homemaker">{language === 'hi' ? 'गृहिणी' : 'Homemaker'}</option>
                            <option value="retired">{language === 'hi' ? 'सेवानिवृत्त' : 'Retired'}</option>
                          </select>
                        </div>

                        {/* Validation Message */}
                        {!isStep3Valid(formData) && (
                          <div className="flex items-center gap-2 text-red-600 text-sm mt-4">
                            <AlertCircle className="w-4 h-4" />
                            {language === 'hi' ? 'कृपया व्यवसाय चुनें' : 'Please select your occupation'}
                          </div>
                        )}

                        <div className="flex justify-between pt-4">
                          <button 
                            type="button" 
                            onClick={prevStep}
                            className="text-gray-600 font-semibold px-6 py-3 hover:bg-gray-100 rounded-xl transition-all"
                          >
                            {t('eligibility.back')}
                          </button>
                          <button 
                            type="button" 
                            onClick={nextStep}
                            disabled={!isStep3Valid(formData)}
                            className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg ${
                              isStep3Valid(formData)
                                ? 'bg-[#000080] text-white hover:bg-blue-900 hover:shadow-xl cursor-pointer'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            {t('eligibility.next')}
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 4: Additional Info */}
                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="bg-gradient-to-r from-[#FF9933] to-[#138808] text-white p-3 rounded-xl">
                            <MapPin className="w-6 h-6" />
                          </div>
                          <div>
                            <h2 className="text-xl font-semibold text-gray-800">{language === 'hi' ? 'अतिरिक्त जानकारी' : 'Additional Information'}</h2>
                            <p className="text-sm text-gray-500">{language === 'hi' ? 'बेहतर मिलान के लिए' : 'For better matching'}</p>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {language === 'hi' ? 'वैवाहिक स्थिति' : 'Marital Status'} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="isMarried" 
                              value={formData.isMarried}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933] outline-none transition-all ${
                                formData.isMarried === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{language === 'hi' ? 'चुनें' : 'Select'}</option>
                              <option value="yes">{language === 'hi' ? 'विवाहित' : 'Married'}</option>
                              <option value="no">{language === 'hi' ? 'अविवाहित' : 'Unmarried'}</option>
                              <option value="widow">{language === 'hi' ? 'विधवा/विधुर' : 'Widow/Widower'}</option>
                              <option value="divorced">{language === 'hi' ? 'तलाकशुदा' : 'Divorced'}</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {language === 'hi' ? 'बच्चे हैं?' : 'Have Children?'} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="hasChildren" 
                              value={formData.hasChildren}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933] outline-none transition-all ${
                                formData.hasChildren === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{language === 'hi' ? 'चुनें' : 'Select'}</option>
                              <option value="yes">{language === 'hi' ? 'हाँ' : 'Yes'}</option>
                              <option value="no">{language === 'hi' ? 'नहीं' : 'No'}</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {language === 'hi' ? 'विकलांगता' : 'Disability'} <span className="text-red-500">*</span>
                            </label>
                            <select 
                              name="isDisabled" 
                              value={formData.isDisabled}
                              onChange={handleChange}
                              className={`w-full p-3 border-2 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-[#FF9933] outline-none transition-all ${
                                formData.isDisabled === '' ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'
                              }`}
                              required
                            >
                              <option value="">{language === 'hi' ? 'चुनें' : 'Select'}</option>
                              <option value="yes">{language === 'hi' ? 'हाँ' : 'Yes'}</option>
                              <option value="no">{language === 'hi' ? 'नहीं' : 'No'}</option>
                            </select>
                          </div>
                        </div>

                        {/* Validation Message */}
                        {!isStep4Valid(formData) && (
                          <div className="flex items-center gap-2 text-red-600 text-sm mt-4">
                            <AlertCircle className="w-4 h-4" />
                            {language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : 'Please fill all required fields'}
                          </div>
                        )}

                        <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-100 p-4 rounded-xl flex gap-3 text-sm text-blue-800">
                          <Shield className="w-5 h-5 flex-shrink-0 text-[#000080]" />
                          <p>{t('eligibility.disclaimer')}</p>
                        </div>

                        <div className="flex justify-between pt-4">
                          <button 
                            type="button" 
                            onClick={prevStep}
                            className="text-gray-600 font-semibold px-6 py-3 hover:bg-gray-100 rounded-xl transition-all"
                          >
                            {t('eligibility.back')}
                          </button>
                          <button 
                            type="submit"
                            disabled={!isStep4Valid(formData)}
                            className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg border-2 ${
                              isStep4Valid(formData)
                                ? 'bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#138808] text-[#000080] border-[#000080] hover:shadow-xl cursor-pointer'
                                : 'bg-gray-300 text-gray-500 border-gray-300 cursor-not-allowed'
                            }`}
                          >
                            <Sparkles className="w-5 h-5" />
                            {t('eligibility.findSchemes')}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </motion.div>
          ) : (
            /* Results Section */
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Results Header */}
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#FF9933] to-[#138808] rounded-full mb-4"
                >
                  <CheckCircle className="w-10 h-10 text-white" />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {language === 'hi' ? 'आपके लिए व्यक्तिगत योजनाएं' : 'Personalized Schemes for You'}
                </h1>
                <p className="text-gray-600">
                  {language === 'hi' 
                    ? `आपकी जानकारी के आधार पर ${matchedSchemes.length} योजनाएं मिली हैं`
                    : `Found ${matchedSchemes.length} schemes based on your information`
                  }
                </p>
              </div>

              {/* User Summary Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
              >
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#000080]" />
                  {language === 'hi' ? 'आपकी प्रोफाइल' : 'Your Profile Summary'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-gray-500">{language === 'hi' ? 'आयु' : 'Age'}</p>
                    <p className="font-semibold text-gray-800">{formData.age} {language === 'hi' ? 'वर्ष' : 'years'}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-gray-500">{language === 'hi' ? 'लिंग' : 'Gender'}</p>
                    <p className="font-semibold text-gray-800 capitalize">{formData.gender}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-gray-500">{language === 'hi' ? 'श्रेणी' : 'Category'}</p>
                    <p className="font-semibold text-gray-800 uppercase">{formData.category}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-gray-500">{language === 'hi' ? 'व्यवसाय' : 'Occupation'}</p>
                    <p className="font-semibold text-gray-800 capitalize">{formData.occupation}</p>
                  </div>
                </div>
              </motion.div>

              {/* Matched Schemes */}
              {matchedSchemes.length > 0 ? (
                <div className="space-y-4">
                  {matchedSchemes.map((match, index) => {
                    const schemeData = getSchemeInLanguage(match.scheme, language);
                    return (
                      <motion.div
                        key={match.scheme.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all"
                      >
                        <div className="p-6">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <div className={`p-2 rounded-lg ${
                                  match.matchScore >= 80 ? 'bg-green-100 text-green-600' :
                                  match.matchScore >= 60 ? 'bg-orange-100 text-[#FF9933]' :
                                  'bg-blue-100 text-blue-600'
                                }`}>
                                  {getCategoryIcon(match.scheme.category)}
                                </div>
                                <div>
                                  <span className="text-xs font-medium text-gray-500 uppercase">
                                    {getCategoryInLanguage(match.scheme.category, language)}
                                  </span>
                                  <h3 className="text-lg font-bold text-gray-900">{schemeData.title}</h3>
                                </div>
                              </div>
                              
                              <p className="text-gray-600 text-sm mb-4">{schemeData.description}</p>
                              
                              {/* Match Reasons */}
                              <div className="flex flex-wrap gap-2 mb-4">
                                {match.matchReasons.map((reason, idx) => (
                                  <span 
                                    key={idx}
                                    className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full"
                                  >
                                    <CheckCircle className="w-3 h-3" />
                                    {reason}
                                  </span>
                                ))}
                              </div>

                              {/* Benefits Preview */}
                              <div className="flex flex-wrap gap-2">
                                {schemeData.benefits.slice(0, 2).map((benefit, idx) => (
                                  <span 
                                    key={idx}
                                    className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                                  >
                                    <Star className="w-3 h-3 text-[#FF9933]" />
                                    {benefit}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Match Score */}
                            <div className="flex md:flex-col items-center gap-3">
                              <div className={`w-20 h-20 rounded-full flex flex-col items-center justify-center ${getScoreColor(match.matchScore)}`}>
                                <span className="text-2xl font-bold">{match.matchScore}%</span>
                              </div>
                              <span className={`text-xs font-medium px-2 py-1 rounded-full ${getScoreColor(match.matchScore)}`}>
                                {getScoreLabel(match.matchScore)}
                              </span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100">
                            <Link 
                              to={`/schemes/${match.scheme.id}`}
                              className="flex-1 md:flex-none bg-[#000080] text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-900 transition-all text-center flex items-center justify-center gap-2"
                            >
                              <FileText className="w-4 h-4" />
                              {language === 'hi' ? 'विवरण देखें' : 'View Details'}
                            </Link>
                            <button className="flex-1 md:flex-none border-2 border-[#138808] text-[#138808] px-6 py-2 rounded-lg font-semibold hover:bg-green-50 transition-all flex items-center justify-center gap-2">
                              <CheckCircle className="w-4 h-4" />
                              {language === 'hi' ? 'आवेदन करें' : 'Apply Now'}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                /* No Schemes Found */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl shadow-lg p-8 text-center"
                >
                  <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {language === 'hi' ? 'कोई योजना नहीं मिली' : 'No Matching Schemes Found'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {language === 'hi' 
                      ? 'आपकी जानकारी के आधार पर कोई योजना नहीं मिली। कृपया सभी योजनाएं देखें।'
                      : 'No schemes matched your profile. Please browse all available schemes.'
                    }
                  </p>
                  <Link 
                    to="/schemes"
                    className="inline-flex items-center gap-2 bg-[#000080] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-all"
                  >
                    {language === 'hi' ? 'सभी योजनाएं देखें' : 'Browse All Schemes'}
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              )}

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button 
                  onClick={resetForm}
                  className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                >
                  <RefreshCw className="w-5 h-5" />
                  {language === 'hi' ? 'फिर से जांचें' : 'Check Again'}
                </button>
                <Link 
                  to="/schemes"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#FF9933] to-[#138808] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  {language === 'hi' ? 'सभी योजनाएं ब्राउज़ करें' : 'Browse All Schemes'}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
