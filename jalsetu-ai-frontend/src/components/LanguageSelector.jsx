import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ChevronDown } from 'lucide-react';

export const LanguageSelector = () => {
  const { language: currentLanguage, languages, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLang = languages.find(lang => lang.code === currentLanguage) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg bg-white/10 border border-white/20 hover:bg-white/15 transition-colors duration-200"
      >
        <span className="text-white">{currentLang.name}</span>
        <ChevronDown size={16} className="text-gray-300" />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-32 rounded-lg bg-[#1a1a1a] border border-white/10 shadow-lg z-50 overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                changeLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors duration-150 ${
                currentLanguage === lang.code ? 'text-cyan-400' : 'text-gray-200'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      )}
      
      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};
