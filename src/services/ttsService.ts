// Text-to-Speech Service with multiple fallbacks for all Indian languages

export interface TTSOptions {
  text: string;
  lang: string;
  rate?: number;
  volume?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: string) => void;
}

// Language codes for different TTS services
export const languageConfig: Record<string, {
  name: string;
  nativeName: string;
  webSpeechCode: string;
  googleCode: string;
  supported: boolean;
}> = {
  en: { name: 'English', nativeName: 'English', webSpeechCode: 'en-IN', googleCode: 'en', supported: true },
  hi: { name: 'Hindi', nativeName: 'हिन्दी', webSpeechCode: 'hi-IN', googleCode: 'hi', supported: true },
  bn: { name: 'Bengali', nativeName: 'বাংলা', webSpeechCode: 'bn-IN', googleCode: 'bn', supported: true },
  te: { name: 'Telugu', nativeName: 'తెలుగు', webSpeechCode: 'te-IN', googleCode: 'te', supported: true },
  mr: { name: 'Marathi', nativeName: 'मराठी', webSpeechCode: 'mr-IN', googleCode: 'mr', supported: true },
  ta: { name: 'Tamil', nativeName: 'தமிழ்', webSpeechCode: 'ta-IN', googleCode: 'ta', supported: true },
  gu: { name: 'Gujarati', nativeName: 'ગુજરાતી', webSpeechCode: 'gu-IN', googleCode: 'gu', supported: true },
  kn: { name: 'Kannada', nativeName: 'ಕನ್ನಡ', webSpeechCode: 'kn-IN', googleCode: 'kn', supported: true },
  ml: { name: 'Malayalam', nativeName: 'മലയാളം', webSpeechCode: 'ml-IN', googleCode: 'ml', supported: true },
  pa: { name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', webSpeechCode: 'pa-IN', googleCode: 'pa', supported: true },
  or: { name: 'Odia', nativeName: 'ଓଡ଼ିଆ', webSpeechCode: 'or-IN', googleCode: 'or', supported: true },
  as: { name: 'Assamese', nativeName: 'অসমীয়া', webSpeechCode: 'as-IN', googleCode: 'as', supported: true },
  ur: { name: 'Urdu', nativeName: 'اردو', webSpeechCode: 'ur-IN', googleCode: 'ur', supported: true },
  sa: { name: 'Sanskrit', nativeName: 'संस्कृत', webSpeechCode: 'sa-IN', googleCode: 'sa', supported: true },
  ks: { name: 'Kashmiri', nativeName: 'कॉशुर', webSpeechCode: 'ks-IN', googleCode: 'ks', supported: true },
  ne: { name: 'Nepali', nativeName: 'नेपाली', webSpeechCode: 'ne-IN', googleCode: 'ne', supported: true },
  sd: { name: 'Sindhi', nativeName: 'سنڌي', webSpeechCode: 'sd-IN', googleCode: 'sd', supported: true },
  kok: { name: 'Konkani', nativeName: 'कोंकणी', webSpeechCode: 'kok-IN', googleCode: 'kok', supported: true },
  doi: { name: 'Dogri', nativeName: 'डोगरी', webSpeechCode: 'doi-IN', googleCode: 'doi', supported: true },
  mai: { name: 'Maithili', nativeName: 'मैथिली', webSpeechCode: 'mai-IN', googleCode: 'mai', supported: true },
  sat: { name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', webSpeechCode: 'sat-IN', googleCode: 'sat', supported: true },
  bho: { name: 'Bhojpuri', nativeName: 'भोजपुरी', webSpeechCode: 'bho-IN', googleCode: 'bho', supported: true },
};

// Audio element for Google TTS
let audioElement: HTMLAudioElement | null = null;

// Check if Web Speech API supports a language
export const checkWebSpeechSupport = (langCode: string): boolean => {
  if (!('speechSynthesis' in window)) return false;
  
  const voices = window.speechSynthesis.getVoices();
  const config = languageConfig[langCode];
  if (!config) return false;
  
  return voices.some(voice => 
    voice.lang.startsWith(langCode) || 
    voice.lang.includes(config.webSpeechCode)
  );
};

// Method 1: Web Speech API (built-in, works for supported languages)
export const speakWithWebSpeech = (options: TTSOptions): boolean => {
  if (!('speechSynthesis' in window)) return false;
  
  const { text, lang, rate = 1, volume = 1, onStart, onEnd, onError } = options;
  const config = languageConfig[lang];
  if (!config) return false;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = config.webSpeechCode;
  utterance.rate = rate;
  utterance.volume = volume;

  // Find best matching voice
  const voices = window.speechSynthesis.getVoices();
  const matchingVoice = voices.find(v => v.lang.startsWith(lang) || v.lang.includes(config.webSpeechCode));
  if (matchingVoice) {
    utterance.voice = matchingVoice;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = (e) => onError?.(e.error);

  window.speechSynthesis.speak(utterance);
  return true;
};

// Method 2: Google Translate TTS (free, supports many languages)
export const speakWithGoogleTTS = async (options: TTSOptions): Promise<boolean> => {
  const { text, lang, volume = 1, onStart, onEnd, onError } = options;
  const config = languageConfig[lang];
  if (!config) return false;

  try {
    // Stop any previous audio
    if (audioElement) {
      audioElement.pause();
      audioElement = null;
    }

    // Split text into chunks (Google TTS has a limit of ~200 characters)
    const chunks = splitTextIntoChunks(text, 200);
    
    onStart?.();

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      const encodedText = encodeURIComponent(chunk);
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${config.googleCode}&client=tw-ob&q=${encodedText}`;

      audioElement = new Audio(url);
      audioElement.volume = volume;

      await new Promise<void>((resolve, reject) => {
        audioElement!.onended = () => resolve();
        audioElement!.onerror = () => reject(new Error('Audio playback failed'));
        audioElement!.play().catch(reject);
      });
    }

    onEnd?.();
    return true;
  } catch (error) {
    onError?.(error instanceof Error ? error.message : 'TTS failed');
    return false;
  }
};

// Method 3: VoiceRSS API (free tier: 350 requests/day)
export const speakWithVoiceRSS = async (options: TTSOptions): Promise<boolean> => {
  const { text, lang, volume = 1, onStart, onEnd, onError } = options;
  
  // VoiceRSS language mapping
  const voiceRSSLangs: Record<string, string> = {
    en: 'en-in', hi: 'hi-in', bn: 'bn-in', te: 'te-in', ta: 'ta-in',
    mr: 'mr-in', gu: 'gu-in', kn: 'kn-in', ml: 'ml-in', pa: 'pa-in'
  };

  const voiceLang = voiceRSSLangs[lang];
  if (!voiceLang) return false;

  try {
    if (audioElement) {
      audioElement.pause();
      audioElement = null;
    }

    // Note: Replace with your own API key from voicerss.org (free tier available)
    const apiKey = 'demo'; // Get free key from voicerss.org
    const encodedText = encodeURIComponent(text.substring(0, 500)); // Limit text
    const url = `https://api.voicerss.org/?key=${apiKey}&hl=${voiceLang}&src=${encodedText}&c=MP3`;

    onStart?.();
    
    audioElement = new Audio(url);
    audioElement.volume = volume;

    await new Promise<void>((resolve, reject) => {
      audioElement!.onended = () => resolve();
      audioElement!.onerror = () => reject(new Error('VoiceRSS failed'));
      audioElement!.play().catch(reject);
    });

    onEnd?.();
    return true;
  } catch (error) {
    onError?.(error instanceof Error ? error.message : 'VoiceRSS failed');
    return false;
  }
};

// Helper: Split text into chunks
const splitTextIntoChunks = (text: string, maxLength: number): string[] => {
  const chunks: string[] = [];
  const sentences = text.split(/[।.!?]/);
  let currentChunk = '';

  for (const sentence of sentences) {
    if ((currentChunk + sentence).length <= maxLength) {
      currentChunk += sentence + '। ';
    } else {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = sentence + '। ';
    }
  }

  if (currentChunk) chunks.push(currentChunk.trim());
  return chunks.filter(c => c.length > 0);
};

// Main TTS function with automatic fallback
export const speak = async (options: TTSOptions): Promise<void> => {
  const { lang, onError } = options;
  
  // Try Web Speech API first (best quality)
  if (checkWebSpeechSupport(lang)) {
    const success = speakWithWebSpeech(options);
    if (success) return;
  }

  // Fallback to Google Translate TTS
  try {
    const success = await speakWithGoogleTTS(options);
    if (success) return;
  } catch {
    // Continue to next fallback
  }

  // Final fallback: Try Web Speech with Hindi/English
  const fallbackLang = lang === 'en' ? 'en' : 'hi';
  speakWithWebSpeech({ ...options, lang: fallbackLang });
  
  onError?.(`Limited support for ${languageConfig[lang]?.nativeName || lang}. Using fallback.`);
};

// Stop speaking
export const stopSpeaking = (): void => {
  window.speechSynthesis?.cancel();
  if (audioElement) {
    audioElement.pause();
    audioElement.currentTime = 0;
    audioElement = null;
  }
};

// Check if currently speaking
export const isSpeaking = (): boolean => {
  return window.speechSynthesis?.speaking || (audioElement?.paused === false);
};

// Pause speaking
export const pauseSpeaking = (): void => {
  window.speechSynthesis?.pause();
  audioElement?.pause();
};

// Resume speaking
export const resumeSpeaking = (): void => {
  window.speechSynthesis?.resume();
  audioElement?.play();
};

// Get all available languages
export const getAvailableLanguages = () => {
  return Object.entries(languageConfig).map(([code, config]) => ({
    code,
    ...config
  }));
};
