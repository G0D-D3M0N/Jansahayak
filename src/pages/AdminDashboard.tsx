import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Plus, Edit2, Trash2, Save, X, Image, Link as LinkIcon,
  FileText, List, Users, Eye, Search, Filter, ChevronDown, ChevronUp,
  AlertCircle, CheckCircle, Loader2, Home, Settings, LogOut, BarChart3,
  Languages, Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { translateText, translateArray, LANGUAGE_NAMES } from '../services/translateService';

interface SchemeData {
  id: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  category: string;
  thumbnail: string;
  benefits: string[];
  benefitsHi: string[];
  eligibility: string[];
  eligibilityHi: string[];
  documents: string[];
  documentsHi: string[];
  applicationProcess: string[];
  applicationProcessHi: string[];
  applyLink: string;
  tags: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

const CATEGORIES = [
  { value: 'housing', label: 'Housing', labelHi: 'आवास' },
  { value: 'healthcare', label: 'Healthcare', labelHi: 'स्वास्थ्य' },
  { value: 'agriculture', label: 'Agriculture', labelHi: 'कृषि' },
  { value: 'education', label: 'Education', labelHi: 'शिक्षा' },
  { value: 'pension', label: 'Pension', labelHi: 'पेंशन' },
  { value: 'women', label: 'Women & Child', labelHi: 'महिला एवं बाल' },
  { value: 'employment', label: 'Employment', labelHi: 'रोजगार' },
  { value: 'finance', label: 'Finance', labelHi: 'वित्त' }
];

// Get initial schemes from localStorage or use defaults
const getInitialSchemes = (): SchemeData[] => {
  const saved = localStorage.getItem('jansahayak_schemes');
  if (saved) {
    return JSON.parse(saved);
  }
  return [
    {
      id: '1',
      title: 'Pradhan Mantri Awas Yojana (PMAY)',
      titleHi: 'प्रधानमंत्री आवास योजना (PMAY)',
      description: 'Affordable housing scheme for urban and rural poor',
      descriptionHi: 'शहरी और ग्रामीण गरीबों के लिए किफायती आवास योजना',
      category: 'housing',
      thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400',
      benefits: ['Financial assistance up to ₹2.67 Lakh', 'Interest subsidy on home loans', 'Affordable housing construction'],
      benefitsHi: ['₹2.67 लाख तक की वित्तीय सहायता', 'गृह ऋण पर ब्याज सब्सिडी', 'किफायती आवास निर्माण'],
      eligibility: ['Annual family income up to ₹18 Lakh', 'No pucca house in family', 'First-time home buyer'],
      eligibilityHi: ['वार्षिक पारिवारिक आय ₹18 लाख तक', 'परिवार में कोई पक्का मकान नहीं', 'पहली बार घर खरीदने वाला'],
      documents: ['Aadhaar Card', 'Income Certificate', 'Bank Account Details'],
      documentsHi: ['आधार कार्ड', 'आय प्रमाण पत्र', 'बैंक खाता विवरण'],
      applicationProcess: ['Visit official PMAY website', 'Fill application form', 'Submit documents', 'Track application status'],
      applicationProcessHi: ['आधिकारिक PMAY वेबसाइट पर जाएं', 'आवेदन पत्र भरें', 'दस्तावेज जमा करें', 'आवेदन स्थिति ट्रैक करें'],
      applyLink: 'https://pmaymis.gov.in/',
      tags: ['housing', 'subsidy'],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Ayushman Bharat Yojana',
      titleHi: 'आयुष्मान भारत योजना',
      description: 'Health insurance cover of ₹5 Lakh per family per year',
      descriptionHi: 'प्रति परिवार प्रति वर्ष ₹5 लाख का स्वास्थ्य बीमा कवर',
      category: 'healthcare',
      thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
      benefits: ['₹5 Lakh health cover', 'Cashless treatment', '1,500+ treatment packages'],
      benefitsHi: ['₹5 लाख स्वास्थ्य कवर', 'कैशलेस उपचार', '1,500+ उपचार पैकेज'],
      eligibility: ['BPL families', 'No existing health insurance', 'SECC database listed'],
      eligibilityHi: ['बीपीएल परिवार', 'कोई मौजूदा स्वास्थ्य बीमा नहीं', 'SECC डेटाबेस में सूचीबद्ध'],
      documents: ['Aadhaar Card', 'Ration Card', 'BPL Certificate'],
      documentsHi: ['आधार कार्ड', 'राशन कार्ड', 'बीपीएल प्रमाण पत्र'],
      applicationProcess: ['Check eligibility on mera.pmjay.gov.in', 'Visit nearest CSC', 'Submit documents', 'Get Ayushman Card'],
      applicationProcessHi: ['mera.pmjay.gov.in पर पात्रता जांचें', 'निकटतम CSC पर जाएं', 'दस्तावेज जमा करें', 'आयुष्मान कार्ड प्राप्त करें'],
      applyLink: 'https://pmjay.gov.in/',
      tags: ['health', 'insurance'],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '3',
      title: 'PM Kisan Samman Nidhi',
      titleHi: 'पीएम किसान सम्मान निधि',
      description: 'Direct income support of ₹6,000 per year to farmers',
      descriptionHi: 'किसानों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता',
      category: 'agriculture',
      thumbnail: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
      benefits: ['₹6,000 annual support', '₹2,000 every 4 months', 'Direct bank transfer'],
      benefitsHi: ['₹6,000 वार्षिक सहायता', 'हर 4 महीने में ₹2,000', 'सीधे बैंक ट्रांसफर'],
      eligibility: ['Landholding farmer families', 'Valid land records', 'Not a government employee'],
      eligibilityHi: ['भूमिधारक किसान परिवार', 'वैध भूमि रिकॉर्ड', 'सरकारी कर्मचारी नहीं'],
      documents: ['Aadhaar Card', 'Land Records', 'Bank Passbook'],
      documentsHi: ['आधार कार्ड', 'भूमि रिकॉर्ड', 'बैंक पासबुक'],
      applicationProcess: ['Visit pmkisan.gov.in', 'Click on New Farmer Registration', 'Fill details', 'Submit and track'],
      applicationProcessHi: ['pmkisan.gov.in पर जाएं', 'नया किसान पंजीकरण क्लिक करें', 'विवरण भरें', 'सबमिट करें और ट्रैक करें'],
      applyLink: 'https://pmkisan.gov.in/',
      tags: ['agriculture', 'farmers'],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
};

export default function AdminDashboard() {
  const { user, isAdmin, logout } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();

  const [schemes, setSchemes] = useState<SchemeData[]>(getInitialSchemes);
  const [editingScheme, setEditingScheme] = useState<SchemeData | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'schemes' | 'stats'>('schemes');
  const [expandedSection, setExpandedSection] = useState<string>('basic');
  const [translating, setTranslating] = useState<string | null>(null);
  const [targetLang, setTargetLang] = useState('hi');

  // Auto-translate function
  const handleAutoTranslate = async (sourceField: string, targetField: string, isArray: boolean = false) => {
    if (!editingScheme) return;
    
    setTranslating(sourceField);
    
    try {
      if (isArray) {
        const sourceArray = editingScheme[sourceField as keyof SchemeData] as string[];
        const translated = await translateArray(sourceArray.filter(s => s.trim()), targetLang);
        setEditingScheme({ ...editingScheme, [targetField]: translated });
      } else {
        const sourceText = editingScheme[sourceField as keyof SchemeData] as string;
        const result = await translateText(sourceText, targetLang);
        if (result.success) {
          setEditingScheme({ ...editingScheme, [targetField]: result.translatedText });
        }
      }
    } catch (error) {
      console.error('Translation failed:', error);
    }
    
    setTranslating(null);
  };

  // Translate all fields at once
  const handleTranslateAll = async () => {
    if (!editingScheme) return;
    
    setTranslating('all');
    
    try {
      // Translate single fields
      const titleResult = await translateText(editingScheme.title, targetLang);
      const descResult = await translateText(editingScheme.description, targetLang);
      
      // Translate arrays
      const benefitsTranslated = await translateArray(editingScheme.benefits.filter(s => s.trim()), targetLang);
      const eligibilityTranslated = await translateArray(editingScheme.eligibility.filter(s => s.trim()), targetLang);
      const documentsTranslated = await translateArray(editingScheme.documents.filter(s => s.trim()), targetLang);
      const processTranslated = await translateArray(editingScheme.applicationProcess.filter(s => s.trim()), targetLang);
      
      setEditingScheme({
        ...editingScheme,
        titleHi: titleResult.success ? titleResult.translatedText : editingScheme.titleHi,
        descriptionHi: descResult.success ? descResult.translatedText : editingScheme.descriptionHi,
        benefitsHi: benefitsTranslated.length ? benefitsTranslated : editingScheme.benefitsHi,
        eligibilityHi: eligibilityTranslated.length ? eligibilityTranslated : editingScheme.eligibilityHi,
        documentsHi: documentsTranslated.length ? documentsTranslated : editingScheme.documentsHi,
        applicationProcessHi: processTranslated.length ? processTranslated : editingScheme.applicationProcessHi
      });
      
      setMessage({ type: 'success', text: 'All fields translated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Translation failed. Please try again.' });
    }
    
    setTranslating(null);
  };

  // Redirect if not admin
  useEffect(() => {
    if (!isAdmin) {
      navigate('/login');
    }
  }, [isAdmin, navigate]);

  // Save schemes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('jansahayak_schemes', JSON.stringify(schemes));
  }, [schemes]);

  const emptyScheme: SchemeData = {
    id: '',
    title: '',
    titleHi: '',
    description: '',
    descriptionHi: '',
    category: 'housing',
    thumbnail: '',
    benefits: [''],
    benefitsHi: [''],
    eligibility: [''],
    eligibilityHi: [''],
    documents: [''],
    documentsHi: [''],
    applicationProcess: [''],
    applicationProcessHi: [''],
    applyLink: '',
    tags: [],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const handleAddNew = () => {
    setEditingScheme({ ...emptyScheme, id: `scheme-${Date.now()}` });
    setIsAddingNew(true);
    setExpandedSection('basic');
  };

  const handleEdit = (scheme: SchemeData) => {
    setEditingScheme({ ...scheme });
    setIsAddingNew(false);
    setExpandedSection('basic');
  };

  const handleSave = async () => {
    if (!editingScheme) return;

    // Validation
    if (!editingScheme.title || !editingScheme.titleHi) {
      setMessage({ type: 'error', text: 'Please fill in both English and Hindi titles' });
      return;
    }
    if (!editingScheme.description || !editingScheme.descriptionHi) {
      setMessage({ type: 'error', text: 'Please fill in both English and Hindi descriptions' });
      return;
    }

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    const updatedScheme = { ...editingScheme, updatedAt: new Date().toISOString() };

    if (isAddingNew) {
      setSchemes([...schemes, updatedScheme]);
      setMessage({ type: 'success', text: 'Scheme added successfully!' });
    } else {
      setSchemes(schemes.map(s => s.id === updatedScheme.id ? updatedScheme : s));
      setMessage({ type: 'success', text: 'Scheme updated successfully!' });
    }

    setEditingScheme(null);
    setIsAddingNew(false);
    setSaving(false);

    setTimeout(() => setMessage(null), 3000);
  };

  const handleDelete = async (id: string) => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setSchemes(schemes.filter(s => s.id !== id));
    setShowDeleteConfirm(null);
    setSaving(false);
    setMessage({ type: 'success', text: 'Scheme deleted successfully!' });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleArrayChange = (field: string, index: number, value: string) => {
    if (!editingScheme) return;
    const arr = [...(editingScheme[field as keyof SchemeData] as string[])];
    arr[index] = value;
    setEditingScheme({ ...editingScheme, [field]: arr });
  };

  const handleAddArrayItem = (field: string) => {
    if (!editingScheme) return;
    const arr = [...(editingScheme[field as keyof SchemeData] as string[]), ''];
    setEditingScheme({ ...editingScheme, [field]: arr });
  };

  const handleRemoveArrayItem = (field: string, index: number) => {
    if (!editingScheme) return;
    const arr = (editingScheme[field as keyof SchemeData] as string[]).filter((_, i) => i !== index);
    setEditingScheme({ ...editingScheme, [field]: arr.length ? arr : [''] });
  };

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.titleHi.includes(searchQuery);
    const matchesCategory = filterCategory === 'all' || scheme.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: schemes.length,
    active: schemes.filter(s => s.isActive).length,
    inactive: schemes.filter(s => !s.isActive).length,
    byCategory: CATEGORIES.map(cat => ({
      ...cat,
      count: schemes.filter(s => s.category === cat.value).length
    }))
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 bottom-0 w-64 bg-[#000080] text-white p-4 z-50">
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/20">
          <div className="w-12 h-12 bg-gradient-to-br from-[#FF9933] via-white to-[#138808] rounded-lg flex items-center justify-center">
            <span className="text-[#000080] font-bold text-lg">जन</span>
          </div>
          <div>
            <h1 className="font-bold text-lg">JANSAHAYAK</h1>
            <p className="text-xs text-white/70">Admin Panel</p>
          </div>
        </div>

        <nav className="space-y-2">
          <button
            onClick={() => setActiveTab('schemes')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'schemes' ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10'
            }`}
          >
            <List size={20} />
            Manage Schemes
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'stats' ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10'
            }`}
          >
            <BarChart3 size={20} />
            Statistics
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 transition-all"
          >
            <Home size={20} />
            View Website
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 transition-all"
          >
            <Settings size={20} />
            User Dashboard
          </button>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white/10 rounded-lg p-3 mb-3">
            <div className="flex items-center gap-2">
              <Shield className="text-[#FF9933]" size={18} />
              <span className="text-sm font-medium">{user?.name}</span>
            </div>
            <p className="text-xs text-white/60 mt-1">{user?.email}</p>
          </div>
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {activeTab === 'schemes' ? 'Manage Schemes' : 'Statistics'}
            </h1>
            <p className="text-gray-600">
              {activeTab === 'schemes' 
                ? 'Add, edit, or remove government schemes' 
                : 'Overview of all schemes and categories'}
            </p>
          </div>
          {activeTab === 'schemes' && (
            <button
              onClick={handleAddNew}
              className="flex items-center gap-2 px-6 py-3 bg-[#138808] text-white rounded-lg hover:bg-[#0f6b06] transition-all shadow-lg"
            >
              <Plus size={20} />
              Add New Scheme
            </button>
          )}
        </div>

        {/* Messages */}
        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`mb-4 px-4 py-3 rounded-lg flex items-center gap-2 ${
                message.type === 'success' 
                  ? 'bg-green-100 text-green-700 border border-green-200' 
                  : 'bg-red-100 text-red-700 border border-red-200'
              }`}
            >
              {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              {message.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#000080]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Schemes</p>
                    <p className="text-3xl font-bold text-[#000080]">{stats.total}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="text-[#000080]" size={24} />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#138808]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Active Schemes</p>
                    <p className="text-3xl font-bold text-[#138808]">{stats.active}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="text-[#138808]" size={24} />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#FF9933]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Inactive Schemes</p>
                    <p className="text-3xl font-bold text-[#FF9933]">{stats.inactive}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="text-[#FF9933]" size={24} />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Schemes by Category</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.byCategory.map(cat => (
                  <div key={cat.value} className="bg-gray-50 rounded-lg p-4 text-center">
                    <p className="text-2xl font-bold text-[#000080]">{cat.count}</p>
                    <p className="text-gray-600 text-sm">{language === 'hi' ? cat.labelHi : cat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Schemes Tab */}
        {activeTab === 'schemes' && !editingScheme && (
          <>
            {/* Filters */}
            <div className="bg-white rounded-xl p-4 mb-6 shadow-lg flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search schemes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080] focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080] focus:border-transparent appearance-none bg-white"
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Schemes List */}
            <div className="space-y-4">
              {filteredSchemes.length === 0 ? (
                <div className="bg-white rounded-xl p-12 text-center shadow-lg">
                  <FileText className="mx-auto text-gray-300 mb-4" size={48} />
                  <p className="text-gray-500">No schemes found</p>
                </div>
              ) : (
                filteredSchemes.map(scheme => (
                  <motion.div
                    key={scheme.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={scheme.thumbnail || 'https://via.placeholder.com/80'}
                        alt={scheme.title}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-800">{scheme.title}</h3>
                          <span className={`px-2 py-0.5 text-xs rounded-full ${
                            scheme.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {scheme.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm">{scheme.titleHi}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            {CATEGORIES.find(c => c.value === scheme.category)?.label}
                          </span>
                          <span className="text-xs text-gray-400">
                            Updated: {new Date(scheme.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/schemes/${scheme.id}`)}
                          className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-all"
                          title="View"
                        >
                          <Eye size={20} />
                        </button>
                        <button
                          onClick={() => handleEdit(scheme)}
                          className="p-2 text-[#000080] hover:bg-blue-50 rounded-lg transition-all"
                          title="Edit"
                        >
                          <Edit2 size={20} />
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(scheme.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>

                    {/* Delete Confirmation */}
                    {showDeleteConfirm === scheme.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 pt-4 border-t border-gray-200"
                      >
                        <p className="text-red-600 mb-3">Are you sure you want to delete this scheme?</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDelete(scheme.id)}
                            disabled={saving}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all flex items-center gap-2"
                          >
                            {saving ? <Loader2 className="animate-spin" size={16} /> : <Trash2 size={16} />}
                            Yes, Delete
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(null)}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </>
        )}

        {/* Edit/Add Form */}
        {editingScheme && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            {/* Form Header */}
            <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
              <div className="bg-[#000080] px-6 py-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-bold text-white">
                    {isAddingNew ? 'Add New Scheme' : 'Edit Scheme'}
                  </h2>
                  <button
                    onClick={() => { setEditingScheme(null); setIsAddingNew(false); }}
                    className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                  >
                    <X size={24} />
                  </button>
                </div>
                
                {/* Auto-Translate Bar */}
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                  <Languages size={20} className="text-[#FF9933]" />
                  <span className="text-white text-sm">Auto-Translate to:</span>
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="px-3 py-1 rounded bg-white/20 text-white text-sm border-0 focus:ring-2 focus:ring-[#FF9933]"
                  >
                    {Object.entries(LANGUAGE_NAMES).filter(([code]) => code !== 'en').map(([code, name]) => (
                      <option key={code} value={code} className="text-gray-800">{name}</option>
                    ))}
                  </select>
                  <button
                    onClick={handleTranslateAll}
                    disabled={translating === 'all'}
                    className="ml-auto flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF9933] to-[#FF6600] text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 text-sm font-medium"
                  >
                    {translating === 'all' ? (
                      <>
                        <Loader2 className="animate-spin" size={16} />
                        Translating...
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        Translate All
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {/* Section: Basic Info */}
              <div className="mb-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'basic' ? '' : 'basic')}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <span className="font-semibold text-gray-700 flex items-center gap-2">
                    <FileText size={20} className="text-[#000080]" />
                    Basic Information
                  </span>
                  {expandedSection === 'basic' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'basic' && (
                  <div className="mt-4 space-y-4 pl-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Title (English) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={editingScheme.title}
                          onChange={(e) => setEditingScheme({ ...editingScheme, title: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080]"
                          placeholder="e.g., Pradhan Mantri Awas Yojana"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center justify-between">
                          <span>Title (Hindi) <span className="text-red-500">*</span></span>
                          <button
                            type="button"
                            onClick={() => handleAutoTranslate('title', 'titleHi')}
                            disabled={translating === 'title' || !editingScheme.title}
                            className="text-xs flex items-center gap-1 px-2 py-1 bg-[#FF9933]/10 text-[#FF9933] rounded hover:bg-[#FF9933]/20 disabled:opacity-50"
                          >
                            {translating === 'title' ? <Loader2 className="animate-spin" size={12} /> : <Languages size={12} />}
                            Auto-Translate
                          </button>
                        </label>
                        <input
                          type="text"
                          value={editingScheme.titleHi}
                          onChange={(e) => setEditingScheme({ ...editingScheme, titleHi: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080]"
                          placeholder="e.g., प्रधानमंत्री आवास योजना"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description (English) <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          value={editingScheme.description}
                          onChange={(e) => setEditingScheme({ ...editingScheme, description: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080]"
                          placeholder="Brief description of the scheme..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center justify-between">
                          <span>Description (Hindi) <span className="text-red-500">*</span></span>
                          <button
                            type="button"
                            onClick={() => handleAutoTranslate('description', 'descriptionHi')}
                            disabled={translating === 'description' || !editingScheme.description}
                            className="text-xs flex items-center gap-1 px-2 py-1 bg-[#FF9933]/10 text-[#FF9933] rounded hover:bg-[#FF9933]/20 disabled:opacity-50"
                          >
                            {translating === 'description' ? <Loader2 className="animate-spin" size={12} /> : <Languages size={12} />}
                            Auto-Translate
                          </button>
                        </label>
                        <textarea
                          value={editingScheme.descriptionHi}
                          onChange={(e) => setEditingScheme({ ...editingScheme, descriptionHi: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080]"
                          placeholder="योजना का संक्षिप्त विवरण..."
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                          value={editingScheme.category}
                          onChange={(e) => setEditingScheme({ ...editingScheme, category: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080]"
                        >
                          {CATEGORIES.map(cat => (
                            <option key={cat.value} value={cat.value}>{cat.label} ({cat.labelHi})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                          <Image size={16} /> Thumbnail URL
                        </label>
                        <input
                          type="url"
                          value={editingScheme.thumbnail}
                          onChange={(e) => setEditingScheme({ ...editingScheme, thumbnail: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080]"
                          placeholder="https://example.com/image.jpg"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                          <LinkIcon size={16} /> Apply Link
                        </label>
                        <input
                          type="url"
                          value={editingScheme.applyLink}
                          onChange={(e) => setEditingScheme({ ...editingScheme, applyLink: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#000080]"
                          placeholder="https://official-website.gov.in"
                        />
                      </div>
                      <div className="flex items-center gap-4 pt-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingScheme.isActive}
                            onChange={(e) => setEditingScheme({ ...editingScheme, isActive: e.target.checked })}
                            className="w-5 h-5 text-[#138808] rounded focus:ring-[#138808]"
                          />
                          <span className="text-sm font-medium text-gray-700">Active (visible to users)</span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Section: Benefits */}
              <div className="mb-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'benefits' ? '' : 'benefits')}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <span className="font-semibold text-gray-700 flex items-center gap-2">
                    <CheckCircle size={20} className="text-[#138808]" />
                    Benefits
                  </span>
                  {expandedSection === 'benefits' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'benefits' && (
                  <div className="mt-4 space-y-4 pl-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Benefits (English)</label>
                        {editingScheme.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={benefit}
                              onChange={(e) => handleArrayChange('benefits', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="Enter benefit..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('benefits', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('benefits')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1"
                        >
                          <Plus size={16} /> Add Benefit
                        </button>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center justify-between">
                          <span>Benefits (Hindi)</span>
                          <button
                            type="button"
                            onClick={() => handleAutoTranslate('benefits', 'benefitsHi', true)}
                            disabled={translating === 'benefits' || !editingScheme.benefits.some(b => b.trim())}
                            className="text-xs flex items-center gap-1 px-2 py-1 bg-[#138808]/10 text-[#138808] rounded hover:bg-[#138808]/20 disabled:opacity-50"
                          >
                            {translating === 'benefits' ? <Loader2 className="animate-spin" size={12} /> : <Languages size={12} />}
                            Translate All
                          </button>
                        </label>
                        {editingScheme.benefitsHi.map((benefit, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={benefit}
                              onChange={(e) => handleArrayChange('benefitsHi', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="लाभ दर्ज करें..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('benefitsHi', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('benefitsHi')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1"
                        >
                          <Plus size={16} /> लाभ जोड़ें
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Section: Eligibility */}
              <div className="mb-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'eligibility' ? '' : 'eligibility')}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <span className="font-semibold text-gray-700 flex items-center gap-2">
                    <Users size={20} className="text-[#FF9933]" />
                    Eligibility Criteria
                  </span>
                  {expandedSection === 'eligibility' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'eligibility' && (
                  <div className="mt-4 space-y-4 pl-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Eligibility (English)</label>
                        {editingScheme.eligibility.map((item, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={item}
                              onChange={(e) => handleArrayChange('eligibility', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="Enter criteria..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('eligibility', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('eligibility')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1"
                        >
                          <Plus size={16} /> Add Criteria
                        </button>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center justify-between">
                          <span>Eligibility (Hindi)</span>
                          <button
                            type="button"
                            onClick={() => handleAutoTranslate('eligibility', 'eligibilityHi', true)}
                            disabled={translating === 'eligibility' || !editingScheme.eligibility.some(e => e.trim())}
                            className="text-xs flex items-center gap-1 px-2 py-1 bg-[#FF9933]/10 text-[#FF9933] rounded hover:bg-[#FF9933]/20 disabled:opacity-50"
                          >
                            {translating === 'eligibility' ? <Loader2 className="animate-spin" size={12} /> : <Languages size={12} />}
                            Translate All
                          </button>
                        </label>
                        {editingScheme.eligibilityHi.map((item, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={item}
                              onChange={(e) => handleArrayChange('eligibilityHi', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="मानदंड दर्ज करें..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('eligibilityHi', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('eligibilityHi')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1"
                        >
                          <Plus size={16} /> मानदंड जोड़ें
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Section: Documents */}
              <div className="mb-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'documents' ? '' : 'documents')}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <span className="font-semibold text-gray-700 flex items-center gap-2">
                    <FileText size={20} className="text-[#000080]" />
                    Required Documents
                  </span>
                  {expandedSection === 'documents' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'documents' && (
                  <div className="mt-4 space-y-4 pl-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Documents (English)</label>
                        {editingScheme.documents.map((doc, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={doc}
                              onChange={(e) => handleArrayChange('documents', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="Enter document..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('documents', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('documents')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1"
                        >
                          <Plus size={16} /> Add Document
                        </button>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center justify-between">
                          <span>Documents (Hindi)</span>
                          <button
                            type="button"
                            onClick={() => handleAutoTranslate('documents', 'documentsHi', true)}
                            disabled={translating === 'documents' || !editingScheme.documents.some(d => d.trim())}
                            className="text-xs flex items-center gap-1 px-2 py-1 bg-[#000080]/10 text-[#000080] rounded hover:bg-[#000080]/20 disabled:opacity-50"
                          >
                            {translating === 'documents' ? <Loader2 className="animate-spin" size={12} /> : <Languages size={12} />}
                            Translate All
                          </button>
                        </label>
                        {editingScheme.documentsHi.map((doc, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={doc}
                              onChange={(e) => handleArrayChange('documentsHi', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="दस्तावेज़ दर्ज करें..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('documentsHi', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('documentsHi')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1"
                        >
                          <Plus size={16} /> दस्तावेज़ जोड़ें
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Section: Application Process */}
              <div className="mb-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'process' ? '' : 'process')}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <span className="font-semibold text-gray-700 flex items-center gap-2">
                    <List size={20} className="text-purple-600" />
                    Application Process
                  </span>
                  {expandedSection === 'process' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'process' && (
                  <div className="mt-4 space-y-4 pl-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Steps (English)</label>
                        {editingScheme.applicationProcess.map((step, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <span className="w-6 h-6 bg-[#000080] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-2">
                              {idx + 1}
                            </span>
                            <input
                              type="text"
                              value={step}
                              onChange={(e) => handleArrayChange('applicationProcess', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="Enter step..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('applicationProcess', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('applicationProcess')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1 ml-8"
                        >
                          <Plus size={16} /> Add Step
                        </button>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center justify-between">
                          <span>Steps (Hindi)</span>
                          <button
                            type="button"
                            onClick={() => handleAutoTranslate('applicationProcess', 'applicationProcessHi', true)}
                            disabled={translating === 'applicationProcess' || !editingScheme.applicationProcess.some(s => s.trim())}
                            className="text-xs flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-600 rounded hover:bg-purple-200 disabled:opacity-50"
                          >
                            {translating === 'applicationProcess' ? <Loader2 className="animate-spin" size={12} /> : <Languages size={12} />}
                            Translate All
                          </button>
                        </label>
                        {editingScheme.applicationProcessHi.map((step, idx) => (
                          <div key={idx} className="flex gap-2 mb-2">
                            <span className="w-6 h-6 bg-[#FF9933] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-2">
                              {idx + 1}
                            </span>
                            <input
                              type="text"
                              value={step}
                              onChange={(e) => handleArrayChange('applicationProcessHi', idx, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                              placeholder="चरण दर्ज करें..."
                            />
                            <button
                              onClick={() => handleRemoveArrayItem('applicationProcessHi', idx)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => handleAddArrayItem('applicationProcessHi')}
                          className="text-sm text-[#000080] hover:underline flex items-center gap-1 ml-8"
                        >
                          <Plus size={16} /> चरण जोड़ें
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Form Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-4">
              <button
                onClick={() => { setEditingScheme(null); setIsAddingNew(false); }}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-8 py-2 bg-[#138808] text-white rounded-lg hover:bg-[#0f6b06] transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    {isAddingNew ? 'Add Scheme' : 'Save Changes'}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
