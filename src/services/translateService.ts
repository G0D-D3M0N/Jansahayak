// Free Translation Service using MyMemory API
// Limit: 1000 words/day per IP (enough for demo)
// Alternative: LibreTranslate (self-hosted)

interface TranslationResult {
  success: boolean;
  translatedText: string;
  error?: string;
}

// Language codes for MyMemory API
const LANGUAGE_CODES: { [key: string]: string } = {
  en: 'en',
  hi: 'hi',
  bn: 'bn',
  te: 'te',
  mr: 'mr',
  ta: 'ta',
  gu: 'gu',
  kn: 'kn',
  ml: 'ml',
  pa: 'pa',
  or: 'or',
  as: 'as',
  ur: 'ur'
};

const LANGUAGE_NAMES: { [key: string]: string } = {
  en: 'English',
  hi: 'हिन्दी',
  bn: 'বাংলা',
  te: 'తెలుగు',
  mr: 'मराठी',
  ta: 'தமிழ்',
  gu: 'ગુજરાતી',
  kn: 'ಕನ್ನಡ',
  ml: 'മലയാളം',
  pa: 'ਪੰਜਾਬੀ',
  or: 'ଓଡ଼ିଆ',
  as: 'অসমীয়া',
  ur: 'اردو'
};

// MyMemory API (Free - 1000 words/day)
async function translateWithMyMemory(text: string, sourceLang: string, targetLang: string): Promise<TranslationResult> {
  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`
    );
    
    if (!response.ok) {
      throw new Error('Translation API error');
    }
    
    const data = await response.json();
    
    if (data.responseStatus === 200 && data.responseData?.translatedText) {
      return {
        success: true,
        translatedText: data.responseData.translatedText
      };
    } else {
      throw new Error(data.responseDetails || 'Translation failed');
    }
  } catch (error) {
    return {
      success: false,
      translatedText: '',
      error: error instanceof Error ? error.message : 'Translation failed'
    };
  }
}

// LibreTranslate API (Free alternative - self-hosted or public instances)
async function translateWithLibreTranslate(text: string, sourceLang: string, targetLang: string): Promise<TranslationResult> {
  try {
    // Using a public LibreTranslate instance
    const response = await fetch('https://libretranslate.de/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text'
      })
    });
    
    if (!response.ok) {
      throw new Error('LibreTranslate API error');
    }
    
    const data = await response.json();
    
    if (data.translatedText) {
      return {
        success: true,
        translatedText: data.translatedText
      };
    } else {
      throw new Error('Translation failed');
    }
  } catch (error) {
    return {
      success: false,
      translatedText: '',
      error: error instanceof Error ? error.message : 'Translation failed'
    };
  }
}

// Main translation function - tries MyMemory first, falls back to LibreTranslate
export async function translateText(
  text: string, 
  targetLang: string, 
  sourceLang: string = 'en'
): Promise<TranslationResult> {
  if (!text || text.trim() === '') {
    return { success: true, translatedText: '' };
  }
  
  if (sourceLang === targetLang) {
    return { success: true, translatedText: text };
  }
  
  const sourceCode = LANGUAGE_CODES[sourceLang] || 'en';
  const targetCode = LANGUAGE_CODES[targetLang] || targetLang;
  
  // Try MyMemory first
  let result = await translateWithMyMemory(text, sourceCode, targetCode);
  
  // If MyMemory fails, try LibreTranslate
  if (!result.success) {
    result = await translateWithLibreTranslate(text, sourceCode, targetCode);
  }
  
  return result;
}

// Translate multiple texts at once
export async function translateMultiple(
  texts: { [key: string]: string },
  targetLang: string,
  sourceLang: string = 'en'
): Promise<{ [key: string]: string }> {
  const results: { [key: string]: string } = {};
  
  for (const [key, text] of Object.entries(texts)) {
    const result = await translateText(text, targetLang, sourceLang);
    results[key] = result.success ? result.translatedText : text;
    
    // Add small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  return results;
}

// Translate array of strings
export async function translateArray(
  texts: string[],
  targetLang: string,
  sourceLang: string = 'en'
): Promise<string[]> {
  const results: string[] = [];
  
  for (const text of texts) {
    const result = await translateText(text, targetLang, sourceLang);
    results.push(result.success ? result.translatedText : text);
    
    // Add small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  return results;
}

export { LANGUAGE_CODES, LANGUAGE_NAMES };
