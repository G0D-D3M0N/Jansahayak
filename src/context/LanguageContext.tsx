import { createContext, useContext, useState, ReactNode } from 'react';
import translationsData from '../data/translations.json';

// Types
interface Language {
  code: string;
  name: string;
  nativeName: string;
}

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
  languages: Language[];
  currentLanguage: Language;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Get nested value from object using dot notation
const getNestedValue = (obj: Record<string, unknown>, path: string): string => {
  const keys = path.split('.');
  let current: unknown = obj;
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path; // Return the key itself if translation not found
    }
  }
  
  return typeof current === 'string' ? current : path;
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<string>('en');
  
  const languages: Language[] = translationsData.languages;
  
  const currentLanguage = languages.find(l => l.code === language) || languages[0];
  
  // Translation function - gets text in current language, falls back to English
  const t = (key: string): string => {
    const translations = translationsData.translations as Record<string, Record<string, unknown>>;
    
    // Try current language first
    if (translations[language]) {
      const value = getNestedValue(translations[language], key);
      if (value !== key) return value;
    }
    
    // Fallback to English
    if (translations['en']) {
      const value = getNestedValue(translations['en'], key);
      if (value !== key) return value;
    }
    
    // Return key if nothing found
    return key;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      t, 
      languages,
      currentLanguage 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
