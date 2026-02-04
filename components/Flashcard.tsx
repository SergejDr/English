import React, { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { VocabularyItem, LearningMode } from '../types';
import { speakText } from '../utils/speech';

interface FlashcardProps {
  item: VocabularyItem;
  mode: LearningMode;
  onNext: () => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ item, mode, onNext }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when item changes
  useEffect(() => {
    setIsFlipped(false);
  }, [item]);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(item.word);
  };

  const isEnToLt = mode === LearningMode.EN_TO_LT;

  return (
    <div 
      className="w-full max-w-lg perspective-1000 h-96 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* FRONT OF CARD */}
        <div className="absolute w-full h-full bg-white rounded-2xl shadow-xl border-b-4 border-indigo-500 backface-hidden flex flex-col items-center justify-center p-8 text-center">
          <span className="text-sm uppercase tracking-wider text-indigo-400 font-bold mb-4">
            {isEnToLt ? 'English / Anglų' : 'Lithuanian / Lietuvių'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            {isEnToLt ? item.word : item.translation}
          </h2>
          {isEnToLt && (
             <button 
             onClick={handleSpeak}
             className="p-3 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
             aria-label="Listen"
           >
             <Volume2 size={32} />
           </button>
          )}
          <p className="mt-8 text-slate-400 text-sm">Tap to reveal / Palieskite</p>
        </div>

        {/* BACK OF CARD */}
        <div className="absolute w-full h-full bg-indigo-600 rounded-2xl shadow-xl rotate-y-180 backface-hidden flex flex-col p-6 text-white overflow-y-auto">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs uppercase tracking-wider text-indigo-200 font-bold">
              {isEnToLt ? 'Translation / Vertimas' : 'English / Anglų'}
            </span>
            <button 
              onClick={handleSpeak}
              className="p-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
            >
              <Volume2 size={20} />
            </button>
          </div>
          
          <h3 className="text-2xl font-bold mb-2">
            {isEnToLt ? item.translation : item.word}
          </h3>
          
          <div className="text-indigo-200 italic mb-4 text-sm font-mono">
             {item.transcription}
          </div>

          <div className="space-y-3 text-sm flex-1">
            <div className="bg-indigo-700/50 p-3 rounded-lg">
              <p className="font-semibold text-indigo-200 text-xs mb-1">Definition / Apibrėžimas</p>
              <p>{item.definition}</p>
            </div>
            
            <div className="bg-indigo-700/50 p-3 rounded-lg">
               <p className="font-semibold text-indigo-200 text-xs mb-1">Example / Pavyzdys</p>
               <p className="mb-1 italic">"{item.sentenceEn}"</p>
               <p className="text-indigo-300">"{item.sentenceLt}"</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Styles for 3D flip effect since Tailwind doesn't have all by default */}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default Flashcard;