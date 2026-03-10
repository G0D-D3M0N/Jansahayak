import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  X, 
  Send, 
  Volume2,
  Bot,
  User,
  ChevronUp,
  ChevronDown,
  Settings,
  Trash2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const Chatbot = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // FAQ responses
  const faqResponses: Record<string, { en: string; hi: string }> = {
    'hello': {
      en: 'Hello! Welcome to JANSAHAYAK. How can I help you today? You can ask about government schemes, eligibility, or how to apply.',
      hi: 'नमस्ते! JANSAHAYAK में आपका स्वागत है। मैं आज आपकी कैसे मदद कर सकता हूं? आप सरकारी योजनाओं, पात्रता, या आवेदन के बारे में पूछ सकते हैं।'
    },
    'scheme': {
      en: '📋 We have schemes in these categories:\n\n• 🎓 Education - Scholarships\n• 🏥 Healthcare - Medical aid\n• 🌾 Agriculture - Farmer support\n• 👩 Women & Child - Empowerment\n• 🏠 Housing - Affordable homes\n• 💼 Employment - Jobs & Skills\n\nWhich category interests you?',
      hi: '📋 हमारे पास इन श्रेणियों में योजनाएं हैं:\n\n• 🎓 शिक्षा - छात्रवृत्ति\n• 🏥 स्वास्थ्य - चिकित्सा सहायता\n• 🌾 कृषि - किसान सहायता\n• 👩 महिला एवं बाल - सशक्तिकरण\n• 🏠 आवास - सस्ते घर\n• 💼 रोजगार - नौकरी और कौशल\n\nआप किस श्रेणी में रुचि रखते हैं?'
    },
    'eligibility': {
      en: '✅ To check your eligibility:\n\n1. Click "Check Eligibility" button\n2. Fill in your basic details\n3. Get personalized scheme recommendations\n\nOr tell me your:\n• Age\n• Income\n• Occupation\n\nAnd I\'ll suggest suitable schemes!',
      hi: '✅ अपनी पात्रता जांचने के लिए:\n\n1. "पात्रता जांचें" बटन पर क्लिक करें\n2. अपनी बुनियादी जानकारी भरें\n3. व्यक्तिगत योजना सुझाव पाएं\n\nया मुझे बताएं:\n• आयु\n• आय\n• व्यवसाय\n\nऔर मैं उपयुक्त योजनाएं सुझाऊंगा!'
    },
    'apply': {
      en: '📝 How to apply for a scheme:\n\n1. Find the scheme on our portal\n2. Check eligibility criteria\n3. Gather required documents\n4. Visit official website or CSC center\n5. Fill the application form\n6. Submit and save the reference number\n\nNeed help with a specific scheme?',
      hi: '📝 योजना के लिए आवेदन कैसे करें:\n\n1. हमारे पोर्टल पर योजना खोजें\n2. पात्रता मापदंड जांचें\n3. आवश्यक दस्तावेज इकट्ठा करें\n4. आधिकारिक वेबसाइट या CSC केंद्र पर जाएं\n5. आवेदन पत्र भरें\n6. जमा करें और संदर्भ संख्या सहेजें\n\nकिसी विशेष योजना में मदद चाहिए?'
    },
    'document': {
      en: '📄 Common documents required:\n\n• Aadhaar Card\n• Income Certificate\n• Caste Certificate (if applicable)\n• Bank Passbook\n• Passport Photo\n• Residence Proof\n• Age Proof\n\nDocuments vary by scheme. Check scheme details for specific requirements.',
      hi: '📄 आमतौर पर आवश्यक दस्तावेज:\n\n• आधार कार्ड\n• आय प्रमाण पत्र\n• जाति प्रमाण पत्र (यदि लागू हो)\n• बैंक पासबुक\n• पासपोर्ट फोटो\n• निवास प्रमाण\n• आयु प्रमाण\n\nदस्तावेज योजना के अनुसार भिन्न होते हैं। विशिष्ट आवश्यकताओं के लिए योजना विवरण देखें।'
    },
    'contact': {
      en: '📞 Contact Us:\n\n• Helpline: 1800-XXX-XXXX (Toll Free)\n• Email: help@jansahayak.in\n• Hours: Mon-Sat, 9 AM - 6 PM\n\nVisit your nearest:\n• CSC Center\n• District Office\n• Gram Panchayat',
      hi: '📞 संपर्क करें:\n\n• हेल्पलाइन: 1800-XXX-XXXX (टोल फ्री)\n• ईमेल: help@jansahayak.in\n• समय: सोम-शनि, सुबह 9 - शाम 6\n\nअपने नजदीकी पर जाएं:\n• CSC केंद्र\n• जिला कार्यालय\n• ग्राम पंचायत'
    },
    'pmay': {
      en: '🏠 PM Awas Yojana:\n\n• For: Low-income families\n• Benefit: ₹1.2-2.5 Lakh subsidy\n• Income: Up to ₹18 Lakh/year\n\nApply at: pmaymis.gov.in',
      hi: '🏠 पीएम आवास योजना:\n\n• किसके लिए: कम आय वाले परिवार\n• लाभ: ₹1.2-2.5 लाख सब्सिडी\n• आय: ₹18 लाख/वर्ष तक\n\nआवेदन करें: pmaymis.gov.in'
    },
    'ayushman': {
      en: '🏥 Ayushman Bharat:\n\n• For: Poor families\n• Benefit: ₹5 Lakh health coverage\n• Covers: Hospitalization, surgery\n\nCheck eligibility: mera.pmjay.gov.in',
      hi: '🏥 आयुष्मान भारत:\n\n• किसके लिए: गरीब परिवार\n• लाभ: ₹5 लाख स्वास्थ्य कवरेज\n• शामिल: अस्पताल, सर्जरी\n\nपात्रता जांचें: mera.pmjay.gov.in'
    },
    'kisan': {
      en: '🌾 PM Kisan Samman Nidhi:\n\n• For: Small farmers\n• Benefit: ₹6,000/year\n• Payment: 3 installments of ₹2,000\n\nRegister at: pmkisan.gov.in',
      hi: '🌾 पीएम किसान सम्मान निधि:\n\n• किसके लिए: छोटे किसान\n• लाभ: ₹6,000/वर्ष\n• भुगतान: ₹2,000 की 3 किस्तें\n\nपंजीकरण करें: pmkisan.gov.in'
    },
    'default': {
      en: "I'm here to help! You can ask me about:\n\n• Government schemes\n• Eligibility criteria\n• How to apply\n• Required documents\n• Contact information\n\nWhat would you like to know?",
      hi: "मैं मदद के लिए यहां हूं! आप मुझसे पूछ सकते हैं:\n\n• सरकारी योजनाएं\n• पात्रता मापदंड\n• आवेदन कैसे करें\n• आवश्यक दस्तावेज\n• संपर्क जानकारी\n\nआप क्या जानना चाहते हैं?"
    }
  };

  // Quick suggestions
  const quickSuggestions = [
    { en: '📋 Schemes', hi: '📋 योजनाएं', key: 'scheme' },
    { en: '✅ Eligibility', hi: '✅ पात्रता', key: 'eligibility' },
    { en: '📝 Apply', hi: '📝 आवेदन', key: 'apply' },
    { en: '📄 Documents', hi: '📄 दस्तावेज', key: 'document' },
    { en: '📞 Contact', hi: '📞 संपर्क', key: 'contact' },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message
      setTimeout(() => {
        addBotMessage(faqResponses['hello'][language as 'en' | 'hi'] || faqResponses['hello']['en']);
      }, 500);
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollUp = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollBy({ top: -100, behavior: 'smooth' });
    }
  };

  const scrollDown = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollBy({ top: 100, behavior: 'smooth' });
    }
  };

  const addBotMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text,
      isBot: true,
      timestamp: new Date()
    }]);
  };

  const clearChat = () => {
    setMessages([]);
    setTimeout(() => {
      addBotMessage(faqResponses['hello'][language as 'en' | 'hi'] || faqResponses['hello']['en']);
    }, 300);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Check for keywords
    if (input.includes('hello') || input.includes('hi') || input.includes('नमस्ते') || input.includes('हेलो')) {
      return faqResponses['hello'][language as 'en' | 'hi'] || faqResponses['hello']['en'];
    }
    if (input.includes('scheme') || input.includes('योजना') || input.includes('yojana')) {
      return faqResponses['scheme'][language as 'en' | 'hi'] || faqResponses['scheme']['en'];
    }
    if (input.includes('eligib') || input.includes('पात्र') || input.includes('eligible')) {
      return faqResponses['eligibility'][language as 'en' | 'hi'] || faqResponses['eligibility']['en'];
    }
    if (input.includes('apply') || input.includes('आवेदन') || input.includes('avedan')) {
      return faqResponses['apply'][language as 'en' | 'hi'] || faqResponses['apply']['en'];
    }
    if (input.includes('document') || input.includes('दस्तावेज') || input.includes('dastavej')) {
      return faqResponses['document'][language as 'en' | 'hi'] || faqResponses['document']['en'];
    }
    if (input.includes('contact') || input.includes('संपर्क') || input.includes('phone') || input.includes('help')) {
      return faqResponses['contact'][language as 'en' | 'hi'] || faqResponses['contact']['en'];
    }
    if (input.includes('pmay') || input.includes('awas') || input.includes('आवास') || input.includes('housing')) {
      return faqResponses['pmay'][language as 'en' | 'hi'] || faqResponses['pmay']['en'];
    }
    if (input.includes('ayushman') || input.includes('आयुष्मान') || input.includes('health')) {
      return faqResponses['ayushman'][language as 'en' | 'hi'] || faqResponses['ayushman']['en'];
    }
    if (input.includes('kisan') || input.includes('किसान') || input.includes('farmer')) {
      return faqResponses['kisan'][language as 'en' | 'hi'] || faqResponses['kisan']['en'];
    }
    
    return faqResponses['default'][language as 'en' | 'hi'] || faqResponses['default']['en'];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages(prev => [...prev, {
      id: Date.now(),
      text: input,
      isBot: false,
      timestamp: new Date()
    }]);

    const userInput = input;
    setInput('');
    setIsTyping(true);

    // Simulate bot typing
    setTimeout(() => {
      setIsTyping(false);
      addBotMessage(getBotResponse(userInput));
    }, 1000);
  };

  const handleQuickSuggestion = (key: string) => {
    const suggestion = quickSuggestions.find(s => s.key === key);
    if (suggestion) {
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: suggestion[language as 'en' | 'hi'] || suggestion['en'],
        isBot: false,
        timestamp: new Date()
      }]);
      
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addBotMessage(faqResponses[key][language as 'en' | 'hi'] || faqResponses[key]['en']);
      }, 800);
    }
  };

  const speakMessage = (text: string) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    synth.speak(utterance);
  };

  return (
    <>
      {/* Floating Chat Button - positioned lower */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed right-3 sm:right-6 bottom-2 sm:bottom-4 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-lg flex items-center justify-center transition-all ${
          isOpen 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-gradient-to-r from-[#138808] to-[#0f6e06] hover:shadow-xl'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat Assistant"
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        ) : (
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        )}
      </motion.button>

      {/* Chat notification badge */}
      {!isOpen && messages.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed right-1 sm:right-4 bottom-14 sm:bottom-16 z-50 bg-[#FF9933] text-white text-[10px] sm:text-xs px-2 py-1 rounded-full shadow-lg"
        >
          {language === 'hi' ? 'मदद चाहिए?' : 'Need help?'}
        </motion.div>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed right-3 sm:right-6 bottom-16 sm:bottom-20 z-50 w-[calc(100vw-24px)] sm:w-80 md:w-96 bg-white rounded-xl sm:rounded-2xl shadow-2xl border-2 border-[#138808] flex flex-col overflow-hidden"
            style={{ maxHeight: 'min(420px, calc(100vh - 100px))', height: 'auto' }}
          >
            {/* Header - Fixed */}
            <div className="bg-gradient-to-r from-[#138808] to-[#0f6e06] p-2 sm:p-3 flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-[#138808]" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white text-xs sm:text-sm truncate">
                  {language === 'hi' ? 'सहायक बॉट' : 'JANSAHAYAK Bot'}
                </h3>
                <p className="text-[10px] sm:text-xs text-green-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-300 rounded-full animate-pulse"></span>
                  {language === 'hi' ? 'ऑनलाइन' : 'Online'}
                </p>
              </div>
              <div className="flex items-center gap-0.5 sm:gap-1">
                <button 
                  onClick={() => setShowSettings(!showSettings)}
                  className={`p-1 sm:p-1.5 rounded-full transition ${showSettings ? 'bg-white/30' : 'hover:bg-white/20'}`}
                >
                  <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </button>
                <button 
                  onClick={clearChat}
                  className="p-1 sm:p-1.5 rounded-full hover:bg-white/20 transition"
                  title={language === 'hi' ? 'चैट साफ़ करें' : 'Clear chat'}
                >
                  <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Settings Panel - Collapsible */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-green-50 border-b border-green-200 flex-shrink-0 overflow-hidden"
                >
                  <div className="p-3 space-y-3">
                    <h4 className="text-sm font-semibold text-[#138808] flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      {language === 'hi' ? 'सेटिंग्स' : 'Settings'}
                    </h4>
                    
                    {/* Font Size */}
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                      <label className="text-xs font-medium text-gray-600 flex items-center justify-between mb-2">
                        <span>{language === 'hi' ? '🔤 टेक्स्ट आकार' : '🔤 Text Size'}</span>
                        <span className="bg-[#138808] text-white px-2 py-0.5 rounded text-xs font-bold">{fontSize}px</span>
                      </label>
                      <input
                        type="range"
                        min="12"
                        max="20"
                        step="1"
                        value={fontSize}
                        onChange={(e) => setFontSize(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#138808]"
                      />
                      <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                        <span>{language === 'hi' ? 'छोटा' : 'Small'}</span>
                        <span>{language === 'hi' ? 'बड़ा' : 'Large'}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scroll Up Button */}
            <button 
              onClick={scrollUp}
              className="w-full py-0.5 bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition flex-shrink-0"
            >
              <ChevronUp className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
            </button>

            {/* Messages - Scrollable */}
            <div 
              ref={messagesContainerRef}
              className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-2 sm:space-y-3 bg-gray-50 min-h-[150px] max-h-[250px]"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[85%] flex gap-2 ${msg.isBot ? 'flex-row' : 'flex-row-reverse'}`}>
                    {/* Avatar */}
                    <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center ${
                      msg.isBot ? 'bg-[#138808]' : 'bg-[#FF9933]'
                    }`}>
                      {msg.isBot ? (
                        <Bot className="w-4 h-4 text-white" />
                      ) : (
                        <User className="w-4 h-4 text-white" />
                      )}
                    </div>
                    
                    {/* Message bubble */}
                    <div className={`rounded-2xl px-3 py-2 ${
                      msg.isBot 
                        ? 'bg-white border border-gray-200 rounded-tl-none' 
                        : 'bg-[#FF9933] text-white rounded-tr-none'
                    }`}>
                      <p className="whitespace-pre-line" style={{ fontSize: `${fontSize}px` }}>{msg.text}</p>
                      {msg.isBot && (
                        <button
                          onClick={() => speakMessage(msg.text)}
                          className="mt-1 text-[10px] text-gray-400 hover:text-[#138808] flex items-center gap-1"
                        >
                          <Volume2 className="w-3 h-3" />
                          {language === 'hi' ? 'सुनें' : 'Listen'}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-7 h-7 rounded-full bg-[#138808] flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-4 py-2">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Scroll Down Button */}
            <button 
              onClick={scrollDown}
              className="w-full py-0.5 bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition flex-shrink-0"
            >
              <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
            </button>

            {/* Quick Suggestions - Fixed */}
            <div className="p-1.5 sm:p-2 bg-white border-t flex-shrink-0">
              <div className="flex gap-1 sm:gap-1.5 overflow-x-auto pb-0.5 scrollbar-hide">
                {quickSuggestions.map((suggestion) => (
                  <button
                    key={suggestion.key}
                    onClick={() => handleQuickSuggestion(suggestion.key)}
                    className="flex-shrink-0 px-2 sm:px-3 py-1 sm:py-1.5 bg-gradient-to-r from-gray-100 to-gray-50 hover:from-[#138808] hover:to-[#0f6e06] hover:text-white text-[10px] sm:text-xs rounded-full transition whitespace-nowrap border border-gray-200 hover:border-transparent shadow-sm"
                  >
                    {suggestion[language as 'en' | 'hi'] || suggestion['en']}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area - Fixed */}
            <div className="p-2 sm:p-3 bg-gradient-to-r from-green-50 to-white border-t flex-shrink-0">
              <div className="flex gap-1.5 sm:gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={language === 'hi' ? 'सवाल लिखें...' : 'Type question...'}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-full text-xs sm:text-sm focus:outline-none focus:border-[#138808] focus:ring-2 focus:ring-[#138808]/20"
                />
                <motion.button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition shadow-md ${
                    input.trim() 
                      ? 'bg-gradient-to-r from-[#138808] to-[#0f6e06] text-white hover:shadow-lg' 
                      : 'bg-gray-200 text-gray-400'
                  }`}
                  whileHover={{ scale: input.trim() ? 1.05 : 1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
