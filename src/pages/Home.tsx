import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, ArrowRight, BookOpen, Heart, Briefcase, Tractor, Home as HomeIcon, Zap, Star, Phone, Mail, Facebook, Twitter, Instagram, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { schemes, getSchemeInLanguage, getCategoryInLanguage, getPopularSchemes } from '../data/schemes';

const HomePage = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const searchSectionRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle search - navigate to schemes page with query
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/schemes?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/schemes');
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Parallax scroll setup
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.95]);
  const heroY = useTransform(scrollY, [0, 400], [0, -50]);

  const scrollToSearch = () => {
    searchSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const categories = [
    { id: 'Education', name: t('categories.education'), icon: BookOpen, color: 'from-orange-400 to-orange-600', bg: 'bg-orange-50', schemeCount: schemes.filter(s => s.category === 'Education').length },
    { id: 'Health', name: t('categories.health'), icon: Heart, color: 'from-red-400 to-red-600', bg: 'bg-red-50', schemeCount: schemes.filter(s => s.category === 'Health').length },
    { id: 'Agriculture', name: t('categories.agriculture'), icon: Tractor, color: 'from-green-400 to-green-600', bg: 'bg-green-50', schemeCount: schemes.filter(s => s.category === 'Agriculture').length },
    { id: 'Financial Inclusion', name: t('categories.business'), icon: Briefcase, color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50', schemeCount: schemes.filter(s => s.category === 'Financial Inclusion').length },
    { id: 'Housing', name: t('categories.housing'), icon: HomeIcon, color: 'from-purple-400 to-purple-600', bg: 'bg-purple-50', schemeCount: schemes.filter(s => s.category === 'Housing').length },
    { id: 'Employment', name: t('categories.skills'), icon: Zap, color: 'from-yellow-400 to-yellow-600', bg: 'bg-yellow-50', schemeCount: schemes.filter(s => s.category === 'Employment').length },
    { id: 'Women & Child', name: language === 'hi' ? 'महिला एवं बाल' : 'Women & Child', icon: Heart, color: 'from-pink-400 to-pink-600', bg: 'bg-pink-50', schemeCount: schemes.filter(s => s.category === 'Women & Child').length },
    { id: 'Pension', name: language === 'hi' ? 'पेंशन योजनाएं' : 'Pension', icon: Star, color: 'from-indigo-400 to-indigo-600', bg: 'bg-indigo-50', schemeCount: schemes.filter(s => s.category === 'Pension').length },
  ];

  // Get popular schemes for floating banners
  const popularSchemes = getPopularSchemes().map(scheme => getSchemeInLanguage(scheme, language));

  // Get first 3 schemes for featured section
  const featuredSchemes = schemes.slice(0, 3).map(scheme => {
    const schemeData = getSchemeInLanguage(scheme, language);
    return {
      id: scheme.id,
      name: schemeData.title,
      category: getCategoryInLanguage(scheme.category, language),
      benefit: schemeData.benefits[0],
      image: scheme.thumbnail,
      status: scheme.status
    };
  });

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      
      {/* SECTION 1: HERO with Parallax Fade */}
      <section 
        className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden"
      >
        {/* Tricolor Gradient Background */}
        <div className="absolute inset-0 z-0">
          {/* Saffron Top */}
          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-orange-100/80 to-transparent" />
          {/* White Center */}
          <div className="absolute inset-0 bg-white/50" />
          {/* Green Bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-green-100/80 to-transparent" />
        </div>

        {/* Floating Clouds - Top */}
        <div className="absolute top-0 left-0 right-0 h-32 overflow-hidden z-10 pointer-events-none">
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="absolute top-4 left-0 w-64 h-16"
          >
            <div className="w-full h-full bg-gradient-to-r from-orange-200/60 via-orange-100/80 to-orange-200/60 rounded-full blur-2xl" />
          </motion.div>
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="absolute top-10 right-0 w-80 h-20"
          >
            <div className="w-full h-full bg-gradient-to-r from-orange-100/50 via-white/70 to-orange-100/50 rounded-full blur-2xl" />
          </motion.div>
        </div>

        {/* Floating Clouds - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden z-10 pointer-events-none">
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
            className="absolute bottom-4 right-0 w-72 h-16"
          >
            <div className="w-full h-full bg-gradient-to-r from-green-200/60 via-green-100/80 to-green-200/60 rounded-full blur-2xl" />
          </motion.div>
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
            className="absolute bottom-10 left-0 w-96 h-24"
          >
            <div className="w-full h-full bg-gradient-to-r from-green-100/50 via-white/70 to-green-100/50 rounded-full blur-2xl" />
          </motion.div>
        </div>

        {/* Hero Content - WITH PARALLAX (Title, Slogan, Buttons) */}
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm mb-6 border border-orange-200"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-xs sm:text-sm font-medium text-gray-600 tracking-wide">{t('tagline')}</span>
            </motion.div>
            
            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
            >
              <span className="text-[#FF9933]">JAN</span>
              <span className="text-[#000080]">SAHAYAK</span>
            </motion.h1>

            {/* Hindi Name */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-gray-600 mb-2 font-medium"
            >
              {t('siteNameHindi')}
            </motion.p>
            
            {/* Slogan */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg sm:text-xl md:text-2xl text-[#138808] font-semibold mb-4"
            >
              {t('hero.title')}
            </motion.p>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto px-4"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
            >
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToSearch}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#FF9933] to-orange-600 text-white rounded-full font-semibold shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 text-base sm:text-lg"
              >
                {t('hero.exploreSchemes')} <ArrowRight size={20} />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/eligibility')}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#000080] border-2 border-[#000080] rounded-full font-semibold shadow-sm hover:bg-blue-50 text-base sm:text-lg"
              >
                {t('hero.checkEligibility')}
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* FLOATING SCHEME BANNERS - Marquee Style */}
        <div className="relative z-30 w-full mt-6 mb-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-center text-gray-600 text-sm sm:text-base mb-4 font-medium">
              {language === 'hi' ? '🔥 लोकप्रिय योजनाएं' : '🔥 Popular Schemes'}
            </p>
            
            {/* First Row - Moving Left */}
            <div className="relative overflow-hidden py-2">
              <motion.div 
                animate={{ x: [0, -2000] }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="flex gap-4 whitespace-nowrap"
              >
                {[...popularSchemes, ...popularSchemes].map((scheme, index) => (
                  <div
                    key={`row1-${index}`}
                    onClick={() => navigate(`/schemes/${scheme.id}`)}
                    className="inline-flex items-center gap-3 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-gray-100 cursor-pointer hover:shadow-lg hover:border-[#FF9933] transition-all group min-w-max"
                  >
                    <img 
                      src={scheme.thumbnail} 
                      alt={scheme.title}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#FF9933]"
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-800 text-sm group-hover:text-[#FF9933] transition-colors">
                        {scheme.title.length > 30 ? scheme.title.substring(0, 30) + '...' : scheme.title}
                      </span>
                      <span className="text-xs text-gray-500">{getCategoryInLanguage(scheme.category, language)}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      scheme.status === 'active' ? 'bg-green-100 text-green-700' : 
                      scheme.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 
                      'bg-red-100 text-red-700'
                    }`}>
                      {scheme.status === 'active' ? (language === 'hi' ? 'सक्रिय' : 'Active') : 
                       scheme.status === 'upcoming' ? (language === 'hi' ? 'आगामी' : 'Upcoming') : 
                       (language === 'hi' ? 'समाप्त' : 'Expired')}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Second Row - Moving Right */}
            <div className="relative overflow-hidden py-2">
              <motion.div 
                animate={{ x: [-2000, 0] }}
                transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
                className="flex gap-4 whitespace-nowrap"
              >
                {[...popularSchemes.slice(5), ...popularSchemes.slice(5)].map((scheme, index) => (
                  <div
                    key={`row2-${index}`}
                    onClick={() => navigate(`/schemes/${scheme.id}`)}
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-[#000080]/5 to-[#138808]/5 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-[#000080]/20 cursor-pointer hover:shadow-lg hover:border-[#138808] transition-all group min-w-max"
                  >
                    <img 
                      src={scheme.thumbnail} 
                      alt={scheme.title}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#138808]"
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-800 text-sm group-hover:text-[#138808] transition-colors">
                        {scheme.title.length > 30 ? scheme.title.substring(0, 30) + '...' : scheme.title}
                      </span>
                      <span className="text-xs text-gray-500">{getCategoryInLanguage(scheme.category, language)}</span>
                    </div>
                    <ArrowRight size={16} className="text-gray-400 group-hover:text-[#138808]" />
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={scrollToSearch}
          className="relative z-30 mt-4 cursor-pointer"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center text-gray-400 hover:text-[#000080] transition-colors"
          >
            <span className="text-xs sm:text-sm mb-2">{t('hero.scrollToExplore')}</span>
            <ArrowRight size={24} className="rotate-90" />
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2: SEARCH & FILTERS */}
      <section ref={searchSectionRef} className="relative bg-white py-12 sm:py-20 z-10">
        {/* Top decorative border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Section Title */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-4">{t('search.title')}</h2>
              <p className="text-gray-500 text-sm sm:text-base">{t('search.subtitle')}</p>
              <div className="h-1 w-16 sm:w-20 bg-gradient-to-r from-[#FF9933] to-[#138808] mx-auto rounded-full mt-4"></div>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-8 sm:mb-12"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#FF9933] via-[#000080] to-[#138808] rounded-full blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative flex flex-col sm:flex-row items-center bg-white rounded-2xl sm:rounded-full shadow-xl p-2 border border-gray-100">
                  <div className="flex items-center w-full px-2 sm:px-4">
                    <Search className="text-gray-400 flex-shrink-0" size={24} />
                    <input 
                      type="text" 
                      placeholder={t('search.placeholder')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full px-3 sm:px-4 py-3 outline-none text-gray-700 text-sm sm:text-lg bg-transparent"
                    />
                  </div>
                  <button 
                    onClick={handleSearch}
                    className="w-full sm:w-auto bg-gradient-to-r from-[#000080] to-blue-700 text-white px-6 sm:px-8 py-3 rounded-xl sm:rounded-full font-medium hover:shadow-lg transition-all mt-2 sm:mt-0"
                  >
                    {t('search.button')}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Categories Grid */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-4 sm:mb-6 text-center">{t('search.browseByCategory')}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
                {categories.map((cat, index) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    onClick={() => navigate(`/schemes?category=${encodeURIComponent(cat.id)}`)}
                    className={`cursor-pointer ${cat.bg} rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group`}
                  >
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r ${cat.color} rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3 text-white shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all`}>
                      <cat.icon size={24} className="sm:w-7 sm:h-7" />
                    </div>
                    <h3 className="font-semibold text-gray-700 text-xs sm:text-sm mb-1">{cat.name}</h3>
                    <span className="text-[10px] sm:text-xs text-gray-500 bg-white px-2 py-0.5 rounded-full">
                      {cat.schemeCount} {language === 'hi' ? 'योजनाएं' : 'schemes'}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Featured Schemes */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 sm:mt-20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-8 gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{t('featured.title')}</h2>
                  <p className="text-gray-500 text-sm sm:text-base">{t('featured.subtitle')}</p>
                </div>
                <button onClick={() => navigate('/schemes')} className="text-[#000080] font-medium hover:underline flex items-center text-sm sm:text-base">
                  {t('featured.viewAll')} <ArrowRight size={16} className="ml-1" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {featuredSchemes.map((scheme, index) => (
                  <motion.div 
                    key={scheme.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden border border-gray-100 group cursor-pointer"
                    onClick={() => navigate(`/schemes/${scheme.id}`)}
                  >
                    <div className="h-36 sm:h-44 relative overflow-hidden">
                      <img src={scheme.image} alt={scheme.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="text-xs font-bold bg-[#FF9933] text-white px-2 py-1 rounded">{scheme.category}</span>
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
                        <h4 className="font-bold text-base sm:text-lg">{scheme.name}</h4>
                        <p className="text-xs sm:text-sm text-green-300 font-medium">{scheme.benefit}</p>
                      </div>
                    </div>
                    <div className="p-3 sm:p-4">
                      <button className="w-full py-2 border-2 border-[#000080] text-[#000080] rounded-lg font-medium hover:bg-[#000080] hover:text-white transition-colors text-sm sm:text-base">
                        {t('featured.viewDetails')}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PERSONALISED SCHEMES */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-[#000080]/10 text-[#000080] px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              <Star size={16} /> {t('personalised.badge')}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">{t('personalised.title')}</h2>
            <p className="text-gray-600 text-sm sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              {t('personalised.subtitle')}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/eligibility')}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#138808] to-green-600 text-white rounded-full font-semibold shadow-lg shadow-green-500/30 text-base sm:text-lg"
            >
              {t('personalised.button')}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: FOOTER */}
      <footer className="bg-gray-900 text-white">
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
                {t('footer.description')}
              </p>
              <div className="flex gap-4">
                <button className="text-gray-400 hover:text-[#FF9933] transition-colors"><Facebook size={20} /></button>
                <button className="text-gray-400 hover:text-[#FF9933] transition-colors"><Twitter size={20} /></button>
                <button className="text-gray-400 hover:text-[#FF9933] transition-colors"><Instagram size={20} /></button>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-[#FF9933]">{t('footer.quickLinks')}</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => navigate('/')} className="hover:text-white transition-colors">{t('nav.home')}</button></li>
                <li><button onClick={() => navigate('/schemes')} className="hover:text-white transition-colors">{t('footer.allSchemes')}</button></li>
                <li><button onClick={() => navigate('/eligibility')} className="hover:text-white transition-colors">{t('footer.checkEligibility')}</button></li>
                <li><button onClick={() => navigate('/feedback')} className="hover:text-white transition-colors">{t('footer.helpdesk')}</button></li>
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-[#138808]">{t('footer.helpdesk')}</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><Phone size={16} /> 1800-XXX-XXXX</li>
                <li className="flex items-center gap-2"><Mail size={16} /> help@jansahayak.in</li>
              </ul>
            </div>

            {/* Feedback Form */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">{t('footer.feedback')}</h3>
              <form className="space-y-2">
                <input 
                  type="email" 
                  placeholder={t('footer.yourEmail')}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF9933]"
                />
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder={t('footer.suggestionPlaceholder')}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF9933]"
                  />
                  <button 
                    type="submit" 
                    className="bg-[#000080] hover:bg-blue-900 text-white p-2 rounded transition-colors"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </form>
            </div>

          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>© 2025 JANSAHAYAK. {language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
