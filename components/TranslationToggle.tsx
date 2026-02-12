import React, { useState } from 'react';
import { Languages, Loader2 } from 'lucide-react';
import { translateText } from '../services/geminiService';

interface TranslationToggleProps {
  originalText: string;
  className?: string;
}

const TranslationToggle: React.FC<TranslationToggleProps> = ({ originalText, className = "" }) => {
  const [showTranslation, setShowTranslation] = useState(false);
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async () => {
    if (showTranslation) {
      setShowTranslation(false);
      return;
    }

    if (translatedText) {
      setShowTranslation(true);
      return;
    }

    setIsLoading(true);
    // Assume original is English, translate to Hindi, or auto-detect logic via prompt
    const result = await translateText(originalText, 'Hindi (or English if original is Hindi)');
    setTranslatedText(result);
    setIsLoading(false);
    setShowTranslation(true);
  };

  return (
    <div className={`mt-2 ${className}`}>
      <button 
        onClick={handleToggle}
        className="flex items-center text-xs font-semibold text-gray-500 hover:text-gray-800 focus:outline-none mb-1 transition-colors"
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="h-3 w-3 mr-1 animate-spin" />
        ) : (
          <Languages className="h-3 w-3 mr-1" />
        )}
        {showTranslation ? 'See Original' : 'See Translation'}
      </button>
      
      <div className={`transition-all duration-300 ease-in-out ${showTranslation ? 'opacity-100' : 'opacity-100'}`}>
        {showTranslation ? (
          <p className="text-gray-700 italic border-l-2 border-emerald-500 pl-2 text-sm leading-relaxed">
             {translatedText}
          </p>
        ) : (
          <p className="text-gray-700 text-sm leading-relaxed">
            {originalText}
          </p>
        )}
      </div>
    </div>
  );
};

export default TranslationToggle;