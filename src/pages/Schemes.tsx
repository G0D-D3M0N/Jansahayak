import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, ChevronRight, Grid, List, BookOpen, Heart, Tractor, Home as HomeIcon, Briefcase, Zap, Users, Wallet } from 'lucide-react';
import { schemes, getSchemeInLanguage, getCategoryInLanguage, getTagInLanguage } from '../data/schemes';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

export default function Schemes() {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  useEffect(() => {
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || 'All';
    setSearchTerm(search);
    setSelectedCategory(category);
  }, [searchParams]);

  const categories = [
    { id: 'All', name: language === 'hi' ? 'सभी योजनाएं' : 'All Schemes', icon: Grid, color: 'from-gray-400 to-gray-600' },
    { id: 'Education', name: language === 'hi' ? 'शिक्षा' : 'Education', icon: BookOpen, color: 'from-orange-400 to-orange-600' },
    { id: 'Health', name: language === 'hi' ? 'स्वास्थ्य' : 'Health', icon: Heart, color: 'from-red-400 to-red-600' },
    { id: 'Agriculture', name: language === 'hi' ? 'कृषि' : 'Agriculture', icon: Tractor, color: 'from-green-400 to-green-600' },
    { id: 'Housing', name: language === 'hi' ? 'आवास' : 'Housing', icon: HomeIcon, color: 'from-purple-400 to-purple-600' },
    { id: 'Employment', name: language === 'hi' ? 'रोज़गार' : 'Employment', icon: Zap, color: 'from-yellow-400 to-yellow-600' },
    { id: 'Women & Child', name: language === 'hi' ? 'महिला एवं बाल' : 'Women & Child', icon: Users, color: 'from-pink-400 to-pink-600' },
    { id: 'Pension', name: language === 'hi' ? 'पेंशन' : 'Pension', icon: Wallet, color: 'from-indigo-400 to-indigo-600' },
    { id: 'Financial Inclusion', name: language === 'hi' ? 'वित्तीय समावेशन' : 'Financial Inclusion', icon: Briefcase, color: 'from-blue-400 to-blue-600' },
  ];

  const statuses = [
    { id: 'All', name: language === 'hi' ? 'सभी' : 'All' },
    { id: 'active', name: language === 'hi' ? 'सक्रिय' : 'Active' },
    { id: 'upcoming', name: language === 'hi' ? 'आगामी' : 'Upcoming' },
    { id: 'expired', name: language === 'hi' ? 'समाप्त' : 'Expired' },
  ];

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryId);
    }
    setSearchParams(searchParams);
  };

  const filteredSchemes = schemes.filter(scheme => {
    const schemeData = getSchemeInLanguage(scheme, language);
    const matchesSearch = schemeData.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          schemeData.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || scheme.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Get scheme count per category
  const getCategoryCount = (categoryId: string) => {
    if (categoryId === 'All') return schemes.length;
    return schemes.filter(s => s.category === categoryId).length;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#FF9933]/10 via-white to-[#138808]/10 py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{t('schemes.pageTitle')}</h1>
            <p className="text-gray-600">{language === 'hi' ? 'अपनी ज़रूरत के अनुसार योजना खोजें' : 'Find schemes as per your needs'}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Category Cards */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {language === 'hi' ? '📂 श्रेणी द्वारा ब्राउज़ करें' : '📂 Browse by Category'}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
            {categories.map((cat) => {
              const count = getCategoryCount(cat.id);
              const isSelected = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`relative p-3 rounded-xl text-center transition-all ${
                    isSelected 
                      ? 'bg-gradient-to-br from-[#000080] to-blue-700 text-white shadow-lg' 
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-[#FF9933] hover:shadow-md'
                  }`}
                >
                  <div className={`w-10 h-10 mx-auto mb-2 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-white/20' : `bg-gradient-to-r ${cat.color} text-white`
                  }`}>
                    <cat.icon size={20} />
                  </div>
                  <p className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-gray-700'}`}>
                    {cat.name}
                  </p>
                  <span className={`text-[10px] ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                    ({count})
                  </span>
                  {isSelected && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF9933] rounded-full flex items-center justify-center">
                      <span className="text-white text-[10px]">✓</span>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-grow w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text"
                placeholder={t('schemes.searchPlaceholder')}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#FF9933] focus:border-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-500 font-medium">{language === 'hi' ? 'स्थिति:' : 'Status:'}</span>
              {statuses.map(status => (
                <button
                  key={status.id}
                  onClick={() => setSelectedStatus(status.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedStatus === status.id 
                      ? status.id === 'active' ? 'bg-green-500 text-white' 
                        : status.id === 'upcoming' ? 'bg-blue-500 text-white'
                        : status.id === 'expired' ? 'bg-red-500 text-white'
                        : 'bg-[#000080] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status.name}
                </button>
              ))}
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow text-[#000080]' : 'text-gray-500'}`}
              >
                <List size={18} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow text-[#000080]' : 'text-gray-500'}`}
              >
                <Grid size={18} />
              </button>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className="text-xs text-gray-500">{language === 'hi' ? 'परिणाम:' : 'Results:'}</span>
            <span className="text-xs font-bold text-[#000080]">{filteredSchemes.length} {language === 'hi' ? 'योजनाएं' : 'schemes'}</span>
            {selectedCategory !== 'All' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#FF9933]/10 text-[#FF9933] rounded-full text-xs">
                {getCategoryInLanguage(selectedCategory, language)}
                <button onClick={() => handleCategoryClick('All')} className="hover:text-red-500">×</button>
              </span>
            )}
            {selectedStatus !== 'All' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs">
                {statuses.find(s => s.id === selectedStatus)?.name}
                <button onClick={() => setSelectedStatus('All')} className="hover:text-red-500">×</button>
              </span>
            )}
          </div>
        </div>

        {/* Results */}
        {viewMode === 'list' ? (
          <div className="space-y-4">
            {filteredSchemes.length > 0 ? (
              filteredSchemes.map((scheme, index) => {
                const schemeData = getSchemeInLanguage(scheme, language);
                return (
                  <motion.div 
                    key={scheme.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#FF9933]/30 transition-all flex flex-col md:flex-row gap-4"
                  >
                    {/* Thumbnail */}
                    <div className="flex-shrink-0 w-full md:w-40 h-32 md:h-28 rounded-lg overflow-hidden">
                      <img 
                        src={scheme.thumbnail} 
                        alt={schemeData.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#000080]/10 text-[#000080]">
                          {getCategoryInLanguage(scheme.category, language)}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          scheme.status === 'active' ? 'bg-green-100 text-green-700' :
                          scheme.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {scheme.status === 'active' ? (language === 'hi' ? '✓ सक्रिय' : '✓ Active') :
                           scheme.status === 'upcoming' ? (language === 'hi' ? '⏳ आगामी' : '⏳ Upcoming') :
                           (language === 'hi' ? '✗ समाप्त' : '✗ Expired')}
                        </span>
                        {scheme.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-xs text-gray-500 border border-gray-200 px-2 py-0.5 rounded">
                            {getTagInLanguage(tag, language)}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 hover:text-[#FF9933] transition-colors">
                        {schemeData.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{schemeData.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="text-green-600 font-medium">
                          ✓ {schemeData.benefits[0]}
                        </span>
                      </div>
                    </div>
                    
                    {/* Action */}
                    <div className="flex-shrink-0 flex items-center">
                      <Link 
                        to={`/schemes/${scheme.id}`}
                        className="w-full md:w-auto text-center px-5 py-2.5 bg-gradient-to-r from-[#FF9933] to-orange-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        {language === 'hi' ? 'विवरण देखें' : 'View Details'} <ChevronRight size={18} />
                      </Link>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">{t('schemes.noSchemesFound')}</h3>
                <p className="text-gray-500 mb-4">{t('schemes.tryAdjusting')}</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSelectedStatus('All'); setSearchTerm(''); }}
                  className="px-4 py-2 bg-[#000080] text-white rounded-lg hover:bg-blue-900"
                >
                  {language === 'hi' ? 'फ़िल्टर साफ़ करें' : 'Clear Filters'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSchemes.length > 0 ? (
              filteredSchemes.map((scheme, index) => {
                const schemeData = getSchemeInLanguage(scheme, language);
                return (
                  <motion.div 
                    key={scheme.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group"
                  >
                    <div className="h-40 relative overflow-hidden">
                      <img 
                        src={scheme.thumbnail} 
                        alt={schemeData.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="text-xs font-bold bg-[#FF9933] text-white px-2 py-1 rounded">
                          {getCategoryInLanguage(scheme.category, language)}
                        </span>
                        <span className={`text-xs font-bold px-2 py-1 rounded ${
                          scheme.status === 'active' ? 'bg-green-500 text-white' :
                          scheme.status === 'upcoming' ? 'bg-blue-500 text-white' :
                          'bg-red-500 text-white'
                        }`}>
                          {scheme.status === 'active' ? (language === 'hi' ? 'सक्रिय' : 'Active') :
                           scheme.status === 'upcoming' ? (language === 'hi' ? 'आगामी' : 'Upcoming') :
                           (language === 'hi' ? 'समाप्त' : 'Expired')}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <h4 className="font-bold text-lg line-clamp-2">{schemeData.title}</h4>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{schemeData.description}</p>
                      <p className="text-green-600 text-xs font-medium mb-3">✓ {schemeData.benefits[0]}</p>
                      <Link 
                        to={`/schemes/${scheme.id}`}
                        className="block w-full text-center py-2 border-2 border-[#000080] text-[#000080] rounded-lg font-medium hover:bg-[#000080] hover:text-white transition-colors"
                      >
                        {language === 'hi' ? 'विवरण देखें' : 'View Details'}
                      </Link>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="col-span-full text-center py-16 bg-white rounded-xl border border-gray-200">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">{t('schemes.noSchemesFound')}</h3>
                <p className="text-gray-500 mb-4">{t('schemes.tryAdjusting')}</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSelectedStatus('All'); setSearchTerm(''); }}
                  className="px-4 py-2 bg-[#000080] text-white rounded-lg hover:bg-blue-900"
                >
                  {language === 'hi' ? 'फ़िल्टर साफ़ करें' : 'Clear Filters'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
