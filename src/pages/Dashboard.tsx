import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import {
  FileText,
  Bell,
  BookmarkCheck,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  Edit3,
  Upload,
  Download,
  Eye,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Shield,
  Award,
  TrendingUp,
  Settings,
  Home,
  Briefcase,
  Heart,
  Wallet
} from 'lucide-react';

// Mock user data
const mockUser = {
  name: 'Rajesh Kumar',
  nameHi: 'राजेश कुमार',
  email: 'rajesh.kumar@email.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  location: 'Mumbai, Maharashtra',
  locationHi: 'मुंबई, महाराष्ट्र',
  aadhaar: 'XXXX-XXXX-1234',
  memberSince: '2024',
  verified: true,
  completionPercentage: 75
};

// Mock applications data
const mockApplications = [
  {
    id: 1,
    schemeId: 'pmay',
    scheme: 'PM Awas Yojana',
    schemeHi: 'प्रधानमंत्री आवास योजना',
    status: 'approved',
    appliedDate: '2024-01-15',
    lastUpdate: '2024-02-20',
    progress: 100,
    amount: '₹2,50,000'
  },
  {
    id: 2,
    schemeId: 'pmkisan',
    scheme: 'PM Kisan Samman Nidhi',
    schemeHi: 'पीएम किसान सम्मान निधि',
    status: 'in-progress',
    appliedDate: '2024-02-01',
    lastUpdate: '2024-03-10',
    progress: 60,
    currentStep: 'Document Verification',
    currentStepHi: 'दस्तावेज़ सत्यापन'
  },
  {
    id: 3,
    schemeId: 'nsp',
    scheme: 'National Scholarship Portal',
    schemeHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल',
    status: 'pending',
    appliedDate: '2024-03-05',
    lastUpdate: '2024-03-05',
    progress: 20,
    currentStep: 'Application Submitted',
    currentStepHi: 'आवेदन जमा'
  },
  {
    id: 4,
    schemeId: 'ayushman',
    scheme: 'Ayushman Bharat',
    schemeHi: 'आयुष्मान भारत',
    status: 'rejected',
    appliedDate: '2024-01-20',
    lastUpdate: '2024-02-15',
    progress: 0,
    reason: 'Income exceeds limit',
    reasonHi: 'आय सीमा से अधिक है'
  }
];

// Mock saved schemes
const mockSavedSchemes = [
  {
    id: 'apy',
    name: 'Atal Pension Yojana',
    nameHi: 'अटल पेंशन योजना',
    category: 'Finance',
    categoryHi: 'वित्त',
    icon: Wallet
  },
  {
    id: 'pmmvy',
    name: 'PM Matru Vandana Yojana',
    nameHi: 'प्रधानमंत्री मातृ वंदना योजना',
    category: 'Women & Child',
    categoryHi: 'महिला एवं बाल',
    icon: Heart
  }
];

// Mock documents
const mockDocuments = [
  { id: 1, name: 'Aadhaar Card', nameHi: 'आधार कार्ड', status: 'verified', uploadDate: '2024-01-10' },
  { id: 2, name: 'PAN Card', nameHi: 'पैन कार्ड', status: 'verified', uploadDate: '2024-01-10' },
  { id: 3, name: 'Income Certificate', nameHi: 'आय प्रमाण पत्र', status: 'pending', uploadDate: '2024-02-15' },
  { id: 4, name: 'Bank Passbook', nameHi: 'बैंक पासबुक', status: 'verified', uploadDate: '2024-01-12' },
  { id: 5, name: 'Residence Proof', nameHi: 'निवास प्रमाण', status: 'not-uploaded', uploadDate: null }
];

// Mock notifications
const mockNotifications = [
  {
    id: 1,
    type: 'success',
    message: 'Your PM Awas Yojana application has been approved!',
    messageHi: 'आपका पीएम आवास योजना आवेदन स्वीकृत हो गया है!',
    date: '2024-02-20',
    read: false
  },
  {
    id: 2,
    type: 'info',
    message: 'Document verification in progress for PM Kisan',
    messageHi: 'पीएम किसान के लिए दस्तावेज़ सत्यापन जारी है',
    date: '2024-03-10',
    read: false
  },
  {
    id: 3,
    type: 'warning',
    message: 'Please upload Residence Proof to complete your profile',
    messageHi: 'कृपया अपनी प्रोफ़ाइल पूरी करने के लिए निवास प्रमाण अपलोड करें',
    date: '2024-03-01',
    read: true
  },
  {
    id: 4,
    type: 'error',
    message: 'Ayushman Bharat application was rejected',
    messageHi: 'आयुष्मान भारत आवेदन अस्वीकृत हो गया',
    date: '2024-02-15',
    read: true
  }
];

export default function Dashboard() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
      case 'verified':
        return 'text-green-600 bg-green-100';
      case 'in-progress':
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'rejected':
      case 'not-uploaded':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'verified':
        return <CheckCircle className="w-4 h-4" />;
      case 'in-progress':
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'rejected':
      case 'not-uploaded':
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusText = (status: string) => {
    const statusTexts: { [key: string]: { en: string; hi: string } } = {
      'approved': { en: 'Approved', hi: 'स्वीकृत' },
      'in-progress': { en: 'In Progress', hi: 'प्रगति में' },
      'pending': { en: 'Pending', hi: 'लंबित' },
      'rejected': { en: 'Rejected', hi: 'अस्वीकृत' },
      'verified': { en: 'Verified', hi: 'सत्यापित' },
      'not-uploaded': { en: 'Not Uploaded', hi: 'अपलोड नहीं किया' }
    };
    return language === 'hi' ? statusTexts[status]?.hi : statusTexts[status]?.en;
  };

  const tabs = [
    { id: 'overview', label: language === 'hi' ? 'अवलोकन' : 'Overview', icon: Home },
    { id: 'applications', label: language === 'hi' ? 'आवेदन' : 'Applications', icon: FileText },
    { id: 'documents', label: language === 'hi' ? 'दस्तावेज़' : 'Documents', icon: Upload },
    { id: 'saved', label: language === 'hi' ? 'सहेजी गई योजनाएं' : 'Saved Schemes', icon: BookmarkCheck },
    { id: 'notifications', label: language === 'hi' ? 'सूचनाएं' : 'Notifications', icon: Bell }
  ];

  const stats = [
    { 
      label: language === 'hi' ? 'कुल आवेदन' : 'Total Applications', 
      value: '4', 
      icon: FileText, 
      color: 'bg-blue-500' 
    },
    { 
      label: language === 'hi' ? 'स्वीकृत' : 'Approved', 
      value: '1', 
      icon: CheckCircle, 
      color: 'bg-green-500' 
    },
    { 
      label: language === 'hi' ? 'प्रगति में' : 'In Progress', 
      value: '2', 
      icon: Clock, 
      color: 'bg-yellow-500' 
    },
    { 
      label: language === 'hi' ? 'सहेजी गई योजनाएं' : 'Saved Schemes', 
      value: '2', 
      icon: BookmarkCheck, 
      color: 'bg-purple-500' 
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] py-1">
        <div className="bg-[#000080] text-white py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Profile Picture */}
              <div className="relative">
                <img 
                  src={mockUser.avatar} 
                  alt="Profile" 
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg object-cover"
                />
                {mockUser.verified && (
                  <div className="absolute bottom-0 right-0 bg-green-500 text-white p-1 rounded-full">
                    <Shield className="w-5 h-5" />
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <h1 className="text-2xl md:text-3xl font-bold">
                    {language === 'hi' ? mockUser.nameHi : mockUser.name}
                  </h1>
                  {mockUser.verified && (
                    <span className="inline-flex items-center gap-1 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      <CheckCircle className="w-3 h-3" />
                      {language === 'hi' ? 'सत्यापित' : 'Verified'}
                    </span>
                  )}
                </div>
                <div className="mt-2 flex flex-col md:flex-row gap-2 md:gap-4 text-gray-300 text-sm">
                  <span className="flex items-center justify-center md:justify-start gap-1">
                    <Mail className="w-4 h-4" /> {mockUser.email}
                  </span>
                  <span className="flex items-center justify-center md:justify-start gap-1">
                    <Phone className="w-4 h-4" /> {mockUser.phone}
                  </span>
                  <span className="flex items-center justify-center md:justify-start gap-1">
                    <MapPin className="w-4 h-4" /> {language === 'hi' ? mockUser.locationHi : mockUser.location}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-center md:justify-start gap-2">
                  <span className="text-gray-300 text-sm">
                    {language === 'hi' ? 'प्रोफ़ाइल पूर्णता:' : 'Profile Completion:'}
                  </span>
                  <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#FF9933] to-[#138808] rounded-full"
                      style={{ width: `${mockUser.completionPercentage}%` }}
                    />
                  </div>
                  <span className="text-white font-semibold">{mockUser.completionPercentage}%</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors">
                  <Edit3 className="w-4 h-4" />
                  <span className="hidden md:inline">{language === 'hi' ? 'संपादित करें' : 'Edit'}</span>
                </button>
                <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors">
                  <Settings className="w-4 h-4" />
                  <span className="hidden md:inline">{language === 'hi' ? 'सेटिंग्स' : 'Settings'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-4 md:p-6"
            >
              <div className={`inline-flex p-3 rounded-lg ${stat.color} text-white mb-3`}>
                <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md mb-6 overflow-x-auto">
          <div className="flex border-b min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 md:px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-[#FF9933] border-b-2 border-[#FF9933] bg-orange-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-sm md:text-base">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Applications */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-md p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {language === 'hi' ? 'हाल के आवेदन' : 'Recent Applications'}
                  </h3>
                  <button 
                    onClick={() => setActiveTab('applications')}
                    className="text-[#FF9933] hover:underline text-sm flex items-center gap-1"
                  >
                    {language === 'hi' ? 'सभी देखें' : 'View All'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {mockApplications.slice(0, 3).map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-800">
                          {language === 'hi' ? app.schemeHi : app.scheme}
                        </p>
                        <p className="text-sm text-gray-500">
                          {language === 'hi' ? 'आवेदन तिथि:' : 'Applied:'} {app.appliedDate}
                        </p>
                      </div>
                      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                        {getStatusIcon(app.status)}
                        {getStatusText(app.status)}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Notifications */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-md p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {language === 'hi' ? 'सूचनाएं' : 'Notifications'}
                  </h3>
                  <button 
                    onClick={() => setActiveTab('notifications')}
                    className="text-[#FF9933] hover:underline text-sm flex items-center gap-1"
                  >
                    {language === 'hi' ? 'सभी देखें' : 'View All'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {mockNotifications.slice(0, 3).map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-3 rounded-lg border-l-4 ${
                        notif.type === 'success' ? 'bg-green-50 border-green-500' :
                        notif.type === 'error' ? 'bg-red-50 border-red-500' :
                        notif.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                        'bg-blue-50 border-blue-500'
                      }`}
                    >
                      <p className="text-sm text-gray-800">
                        {language === 'hi' ? notif.messageHi : notif.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{notif.date}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-md p-6 lg:col-span-2"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {language === 'hi' ? 'त्वरित कार्य' : 'Quick Actions'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Link
                    to="/schemes"
                    className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="p-3 bg-[#FF9933] text-white rounded-lg">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center">
                      {language === 'hi' ? 'योजनाएं खोजें' : 'Browse Schemes'}
                    </span>
                  </Link>
                  <Link
                    to="/eligibility"
                    className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="p-3 bg-[#138808] text-white rounded-lg">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center">
                      {language === 'hi' ? 'पात्रता जांचें' : 'Check Eligibility'}
                    </span>
                  </Link>
                  <button
                    onClick={() => setActiveTab('documents')}
                    className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="p-3 bg-blue-500 text-white rounded-lg">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center">
                      {language === 'hi' ? 'दस्तावेज़ अपलोड' : 'Upload Documents'}
                    </span>
                  </button>
                  <Link
                    to="/feedback"
                    className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="p-3 bg-purple-500 text-white rounded-lg">
                      <Award className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center">
                      {language === 'hi' ? 'प्रतिक्रिया दें' : 'Give Feedback'}
                    </span>
                  </Link>
                </div>
              </motion.div>
            </div>
          )}

          {/* Applications Tab */}
          {activeTab === 'applications' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-6">
                {language === 'hi' ? 'आपके आवेदन' : 'Your Applications'}
              </h3>
              <div className="space-y-4">
                {mockApplications.map((app) => (
                  <div key={app.id} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-gray-800">
                            {language === 'hi' ? app.schemeHi : app.scheme}
                          </h4>
                          <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                            {getStatusIcon(app.status)}
                            {getStatusText(app.status)}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {language === 'hi' ? 'आवेदन:' : 'Applied:'} {app.appliedDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {language === 'hi' ? 'अपडेट:' : 'Updated:'} {app.lastUpdate}
                          </span>
                          {app.amount && (
                            <span className="flex items-center gap-1 text-green-600 font-medium">
                              <TrendingUp className="w-4 h-4" />
                              {app.amount}
                            </span>
                          )}
                        </div>
                        {app.currentStep && (
                          <p className="text-sm text-[#FF9933] mt-2">
                            {language === 'hi' ? 'वर्तमान चरण:' : 'Current Step:'} {language === 'hi' ? app.currentStepHi : app.currentStep}
                          </p>
                        )}
                        {app.reason && (
                          <p className="text-sm text-red-600 mt-2">
                            {language === 'hi' ? 'कारण:' : 'Reason:'} {language === 'hi' ? app.reasonHi : app.reason}
                          </p>
                        )}
                      </div>
                      {/* Progress Bar */}
                      <div className="w-full md:w-48">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-500">{language === 'hi' ? 'प्रगति' : 'Progress'}</span>
                          <span className="font-medium">{app.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              app.status === 'approved' ? 'bg-green-500' :
                              app.status === 'rejected' ? 'bg-red-500' :
                              'bg-[#FF9933]'
                            }`}
                            style={{ width: `${app.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4 pt-4 border-t">
                      <Link
                        to={`/schemes/${app.schemeId}`}
                        className="flex items-center gap-1 text-sm text-[#000080] hover:underline"
                      >
                        <Eye className="w-4 h-4" />
                        {language === 'hi' ? 'विवरण देखें' : 'View Details'}
                      </Link>
                      <button className="flex items-center gap-1 text-sm text-gray-600 hover:underline ml-4">
                        <Download className="w-4 h-4" />
                        {language === 'hi' ? 'रसीद डाउनलोड' : 'Download Receipt'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  {language === 'hi' ? 'आपके दस्तावेज़' : 'Your Documents'}
                </h3>
                <button className="flex items-center gap-2 bg-[#FF9933] hover:bg-[#e88a2d] text-white px-4 py-2 rounded-lg transition-colors">
                  <Upload className="w-4 h-4" />
                  {language === 'hi' ? 'अपलोड करें' : 'Upload New'}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockDocuments.map((doc) => (
                  <div 
                    key={doc.id} 
                    className={`flex items-center justify-between p-4 rounded-xl border-2 ${
                      doc.status === 'verified' ? 'border-green-200 bg-green-50' :
                      doc.status === 'pending' ? 'border-yellow-200 bg-yellow-50' :
                      'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        doc.status === 'verified' ? 'bg-green-500' :
                        doc.status === 'pending' ? 'bg-yellow-500' :
                        'bg-gray-400'
                      } text-white`}>
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {language === 'hi' ? doc.nameHi : doc.name}
                        </p>
                        {doc.uploadDate && (
                          <p className="text-xs text-gray-500">
                            {language === 'hi' ? 'अपलोड:' : 'Uploaded:'} {doc.uploadDate}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                        {getStatusIcon(doc.status)}
                        {getStatusText(doc.status)}
                      </span>
                      {doc.status === 'not-uploaded' ? (
                        <button className="p-2 text-[#FF9933] hover:bg-orange-100 rounded-lg">
                          <Upload className="w-4 h-4" />
                        </button>
                      ) : (
                        <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg">
                          <Download className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Saved Schemes Tab */}
          {activeTab === 'saved' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-6">
                {language === 'hi' ? 'सहेजी गई योजनाएं' : 'Saved Schemes'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockSavedSchemes.map((scheme) => (
                  <Link
                    key={scheme.id}
                    to={`/schemes/${scheme.id}`}
                    className="flex items-center gap-4 p-4 border rounded-xl hover:shadow-md transition-all hover:border-[#FF9933]"
                  >
                    <div className="p-3 bg-gradient-to-br from-[#FF9933] to-[#138808] text-white rounded-lg">
                      <scheme.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">
                        {language === 'hi' ? scheme.nameHi : scheme.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {language === 'hi' ? scheme.categoryHi : scheme.category}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </Link>
                ))}
              </div>
              {mockSavedSchemes.length === 0 && (
                <div className="text-center py-12">
                  <BookmarkCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    {language === 'hi' ? 'कोई सहेजी गई योजना नहीं' : 'No saved schemes yet'}
                  </p>
                  <Link to="/schemes" className="text-[#FF9933] hover:underline mt-2 inline-block">
                    {language === 'hi' ? 'योजनाएं ब्राउज़ करें' : 'Browse Schemes'}
                  </Link>
                </div>
              )}
            </motion.div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">
                  {language === 'hi' ? 'सभी सूचनाएं' : 'All Notifications'}
                </h3>
                <button className="text-sm text-[#FF9933] hover:underline">
                  {language === 'hi' ? 'सभी पढ़ा हुआ चिह्नित करें' : 'Mark all as read'}
                </button>
              </div>
              <div className="space-y-3">
                {mockNotifications.map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`p-4 rounded-xl border-l-4 ${
                      notif.type === 'success' ? 'bg-green-50 border-green-500' :
                      notif.type === 'error' ? 'bg-red-50 border-red-500' :
                      notif.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                      'bg-blue-50 border-blue-500'
                    } ${!notif.read ? 'ring-2 ring-offset-2 ring-blue-200' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-full ${
                          notif.type === 'success' ? 'bg-green-500' :
                          notif.type === 'error' ? 'bg-red-500' :
                          notif.type === 'warning' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        } text-white`}>
                          {notif.type === 'success' ? <CheckCircle className="w-4 h-4" /> :
                           notif.type === 'error' ? <XCircle className="w-4 h-4" /> :
                           notif.type === 'warning' ? <AlertCircle className="w-4 h-4" /> :
                           <Bell className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="text-gray-800">
                            {language === 'hi' ? notif.messageHi : notif.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{notif.date}</p>
                        </div>
                      </div>
                      {!notif.read && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
