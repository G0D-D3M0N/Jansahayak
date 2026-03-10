import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Mic, MicOff, X, Settings, ChevronUp, ChevronDown, Home, FileText, CheckCircle, HelpCircle, Play, Pause, Square, Globe, Volume1 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { speak, stopSpeaking, pauseSpeaking, resumeSpeaking, getAvailableLanguages, languageConfig } from '../services/ttsService';

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [selectedLang, setSelectedLang] = useState('hi');
  const [statusMessage, setStatusMessage] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const languages = getAvailableLanguages();

  // UI Text translations
  const uiText: Record<string, Record<string, string>> = {
    en: {
      title: 'Voice Assistant',
      readPage: 'Read Page',
      readSelected: 'Read Selected',
      speak: 'Speak',
      stop: 'Stop',
      pause: 'Pause',
      resume: 'Resume',
      speed: 'Speed',
      volume: 'Volume',
      slow: 'Slow',
      fast: 'Fast',
      low: 'Low',
      high: 'High',
      commands: 'Voice Commands',
      home: 'Home',
      schemes: 'Schemes',
      eligibility: 'Eligibility',
      help: 'Help',
      selectLang: 'Select Language',
      listening: 'Listening...',
      reading: 'Reading...',
      tip: 'Click Read Page to hear content'
    },
    hi: {
      title: 'आवाज़ सहायक',
      readPage: 'पेज पढ़ें',
      readSelected: 'चयनित पढ़ें',
      speak: 'बोलें',
      stop: 'रुकें',
      pause: 'रोकें',
      resume: 'जारी रखें',
      speed: 'गति',
      volume: 'आवाज़',
      slow: 'धीमा',
      fast: 'तेज़',
      low: 'कम',
      high: 'ज़्यादा',
      commands: 'वॉइस कमांड',
      home: 'होम',
      schemes: 'योजनाएं',
      eligibility: 'पात्रता',
      help: 'मदद',
      selectLang: 'भाषा चुनें',
      listening: 'सुन रहे हैं...',
      reading: 'पढ़ रहे हैं...',
      tip: 'पेज सुनने के लिए "पेज पढ़ें" दबाएं'
    }
  };

  const getText = (key: string): string => {
    const langTexts = uiText[selectedLang] || uiText['hi'];
    return langTexts[key] || uiText['en'][key] || key;
  };

  // Speech recognition setup
  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      console.log('Speech recognition not supported');
    }
  }, []);

  const scrollContent = (direction: 'up' | 'down') => {
    if (contentRef.current) {
      const scrollAmount = 100;
      contentRef.current.scrollBy({
        top: direction === 'up' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const readPageContent = () => {
    const mainContent = document.querySelector('main');
    let text = mainContent?.innerText || document.body.innerText;
    text = text.substring(0, 3000); // Limit text length

    setIsReading(true);
    setIsPaused(false);
    setStatusMessage(getText('reading'));

    speak({
      text,
      lang: selectedLang,
      rate: speed,
      volume,
      onStart: () => {
        setIsReading(true);
        setStatusMessage(getText('reading'));
      },
      onEnd: () => {
        setIsReading(false);
        setIsPaused(false);
        setStatusMessage('');
      },
      onError: (error) => {
        setStatusMessage(error);
        setTimeout(() => setStatusMessage(''), 3000);
      }
    });
  };

  const readSelectedText = () => {
    const selection = window.getSelection();
    const text = selection?.toString().trim();
    
    if (!text) {
      setStatusMessage(selectedLang === 'hi' ? 'कोई टेक्स्ट चयनित नहीं' : 'No text selected');
      setTimeout(() => setStatusMessage(''), 2000);
      return;
    }

    setIsReading(true);
    setIsPaused(false);

    speak({
      text,
      lang: selectedLang,
      rate: speed,
      volume,
      onEnd: () => {
        setIsReading(false);
        setIsPaused(false);
      }
    });
  };

  const handleStop = () => {
    stopSpeaking();
    setIsReading(false);
    setIsPaused(false);
    setStatusMessage('');
  };

  const handlePauseResume = () => {
    if (isPaused) {
      resumeSpeaking();
      setIsPaused(false);
    } else {
      pauseSpeaking();
      setIsPaused(true);
    }
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    
    if (!SpeechRecognition) {
      setStatusMessage('Voice commands not supported');
      setTimeout(() => setStatusMessage(''), 2000);
      return;
    }

    const recognition = new SpeechRecognition();
    const config = languageConfig[selectedLang];
    recognition.lang = config?.webSpeechCode || 'hi-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setStatusMessage(getText('listening'));
    };

    recognition.onresult = (event: any) => {
      const command = event.results[0][0].transcript.toLowerCase();
      handleVoiceCommand(command);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setStatusMessage('');
    };

    recognition.onend = () => {
      setIsListening(false);
      setStatusMessage('');
    };

    recognition.start();
  };

  const handleVoiceCommand = (command: string) => {
    const commands: Record<string, () => void> = {
      // English commands
      'home': () => navigate('/'),
      'go home': () => navigate('/'),
      'schemes': () => navigate('/schemes'),
      'show schemes': () => navigate('/schemes'),
      'eligibility': () => navigate('/eligibility'),
      'check eligibility': () => navigate('/eligibility'),
      'help': () => navigate('/feedback'),
      'read': () => readPageContent(),
      'read page': () => readPageContent(),
      'stop': () => handleStop(),
      // Hindi commands
      'होम': () => navigate('/'),
      'घर': () => navigate('/'),
      'योजना': () => navigate('/schemes'),
      'योजनाएं': () => navigate('/schemes'),
      'पात्रता': () => navigate('/eligibility'),
      'मदद': () => navigate('/feedback'),
      'पढ़ो': () => readPageContent(),
      'पढ़ें': () => readPageContent(),
      'रुको': () => handleStop(),
      'बंद करो': () => handleStop(),
    };

    for (const [key, action] of Object.entries(commands)) {
      if (command.includes(key)) {
        action();
        return;
      }
    }

    setStatusMessage(selectedLang === 'hi' ? 'कमांड नहीं पहचाना' : 'Command not recognized');
    setTimeout(() => setStatusMessage(''), 2000);
  };

  const quickNav = [
    { icon: Home, label: getText('home'), path: '/' },
    { icon: FileText, label: getText('schemes'), path: '/schemes' },
    { icon: CheckCircle, label: getText('eligibility'), path: '/eligibility' },
    { icon: HelpCircle, label: getText('help'), path: '/feedback' },
  ];

  return (
    <>
      {/* Main Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed left-3 sm:left-4 bottom-3 sm:bottom-4 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg flex items-center justify-center ${
          isReading ? 'bg-green-500 animate-pulse' : 'bg-gradient-to-br from-[#FF9933] via-white to-[#138808]'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Voice Assistant"
      >
        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#000080] flex items-center justify-center ${isReading ? 'animate-pulse' : ''}`}>
          {isReading ? (
            <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          ) : (
            <Volume1 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          )}
        </div>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed left-2 sm:left-4 bottom-[70px] sm:bottom-[80px] z-50 w-[280px] sm:w-[320px] bg-white rounded-2xl shadow-2xl border-2 border-[#FF9933] overflow-hidden"
            style={{ maxHeight: 'min(500px, calc(100vh - 100px))' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-2.5 sm:p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#000080] flex items-center justify-center">
                    <Volume2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#000080] text-sm">{getText('title')}</h3>
                    <p className="text-[10px] text-gray-600">{languageConfig[selectedLang]?.nativeName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => { setShowLanguages(!showLanguages); setShowSettings(false); }}
                    className={`p-1.5 rounded-full ${showLanguages ? 'bg-[#000080] text-white' : 'bg-white/80 text-[#000080]'}`}
                    aria-label="Select Language"
                  >
                    <Globe className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => { setShowSettings(!showSettings); setShowLanguages(false); }}
                    className={`p-1.5 rounded-full ${showSettings ? 'bg-[#000080] text-white' : 'bg-white/80 text-[#000080]'}`}
                    aria-label="Settings"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-full bg-white/80 text-[#000080] hover:bg-red-100"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Status Message */}
              {statusMessage && (
                <div className="mt-2 text-xs text-center py-1 px-2 bg-white/80 rounded-full text-[#000080] font-medium">
                  {statusMessage}
                </div>
              )}
            </div>

            {/* Scroll Up Button */}
            <button
              onClick={() => scrollContent('up')}
              className="w-full py-1 bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <ChevronUp className="w-4 h-4 text-gray-500" />
            </button>

            {/* Scrollable Content */}
            <div
              ref={contentRef}
              className="overflow-y-auto p-3"
              style={{ maxHeight: '300px' }}
            >
              {/* Language Selector */}
              {showLanguages && (
                <div className="mb-3 p-2 bg-blue-50 rounded-xl border border-blue-200">
                  <p className="text-xs font-semibold text-[#000080] mb-2 text-center">{getText('selectLang')}</p>
                  <div className="grid grid-cols-2 gap-1 max-h-[180px] overflow-y-auto">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setSelectedLang(lang.code);
                          setShowLanguages(false);
                        }}
                        className={`p-1.5 rounded-lg text-xs transition-all ${
                          selectedLang === lang.code
                            ? 'bg-[#000080] text-white font-bold'
                            : 'bg-white hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <span className="block font-medium">{lang.nativeName}</span>
                        <span className="block text-[10px] opacity-70">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Settings */}
              {showSettings && (
                <div className="mb-3 p-2 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{getText('speed')}</span>
                        <span className="text-gray-500">{speed}x</span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="2"
                        step="0.25"
                        value={speed}
                        onChange={(e) => setSpeed(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF9933]"
                      />
                      <div className="flex justify-between text-[10px] text-gray-400">
                        <span>{getText('slow')}</span>
                        <span>{getText('fast')}</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{getText('volume')}</span>
                        <span className="text-gray-500">{Math.round(volume * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={volume}
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#138808]"
                      />
                      <div className="flex justify-between text-[10px] text-gray-400">
                        <span>{getText('low')}</span>
                        <span>{getText('high')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Main Controls */}
              <div className="space-y-2 mb-3">
                {/* Read Page Button */}
                <button
                  onClick={readPageContent}
                  disabled={isReading && !isPaused}
                  className="w-full py-2.5 bg-gradient-to-r from-[#FF9933] to-orange-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50"
                >
                  <Volume2 className="w-4 h-4" />
                  {getText('readPage')}
                </button>

                {/* Playback Controls (show when reading) */}
                {isReading && (
                  <div className="flex gap-2">
                    <button
                      onClick={handlePauseResume}
                      className="flex-1 py-2 bg-blue-500 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-1"
                    >
                      {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                      {isPaused ? getText('resume') : getText('pause')}
                    </button>
                    <button
                      onClick={handleStop}
                      className="flex-1 py-2 bg-red-500 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-1"
                    >
                      <Square className="w-4 h-4" />
                      {getText('stop')}
                    </button>
                  </div>
                )}

                {/* Voice Command & Read Selected */}
                <div className="flex gap-2">
                  <button
                    onClick={startListening}
                    disabled={isListening}
                    className={`flex-1 py-2 rounded-xl font-medium text-sm flex items-center justify-center gap-1 ${
                      isListening
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'bg-gradient-to-r from-[#138808] to-green-600 text-white'
                    }`}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    {getText('speak')}
                  </button>
                  <button
                    onClick={readSelectedText}
                    className="flex-1 py-2 bg-[#000080] text-white rounded-xl font-medium text-sm flex items-center justify-center gap-1"
                  >
                    <FileText className="w-4 h-4" />
                    {getText('readSelected')}
                  </button>
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-2 text-center font-medium">Quick Navigation</p>
                <div className="grid grid-cols-4 gap-1">
                  {quickNav.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => navigate(item.path)}
                      className="p-2 bg-gray-100 hover:bg-[#FF9933] hover:text-white rounded-xl flex flex-col items-center gap-1 transition-all"
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="text-[10px]">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice Commands Help */}
              <div className="p-2 bg-gray-50 rounded-xl">
                <p className="text-xs font-semibold text-gray-600 mb-1">{getText('commands')}:</p>
                <div className="grid grid-cols-2 gap-1 text-[10px] text-gray-500">
                  <span>"Home" / "होम"</span>
                  <span>"Schemes" / "योजनाएं"</span>
                  <span>"Read page" / "पढ़ो"</span>
                  <span>"Stop" / "रुको"</span>
                </div>
              </div>
            </div>

            {/* Scroll Down Button */}
            <button
              onClick={() => scrollContent('down')}
              className="w-full py-1 bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {/* Footer Tip */}
            <div className="p-2 bg-gradient-to-r from-gray-100 to-gray-50 text-center">
              <p className="text-[10px] text-gray-500">🎧 {getText('tip')}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceAssistant;
