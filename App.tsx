import React, { useState } from 'react';
import { Book, ArrowRight, ArrowLeft, RotateCcw, Home, GraduationCap, ArrowLeftRight } from 'lucide-react';
import { vocabularyList } from './data/vocabulary';
import { LearningMode, AppState } from './types';
import Flashcard from './components/Flashcard';

function App() {
  const [appState, setAppState] = useState<AppState>('HOME');
  const [learningMode, setLearningMode] = useState<LearningMode>(LearningMode.EN_TO_LT);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);

  // Shuffle deck helper
  const shuffleDeck = () => {
    const indices = vocabularyList.map((_, index) => index);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setShuffledIndices(indices);
    setCurrentIndex(0);
  };

  const startQuiz = (mode: LearningMode) => {
    setLearningMode(mode);
    shuffleDeck();
    setAppState('QUIZ');
  };

  const goHome = () => {
    setAppState('HOME');
  };

  const handleNext = () => {
    if (currentIndex < vocabularyList.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const currentItem = vocabularyList[shuffledIndices[currentIndex] || 0];
  const progress = Math.round(((currentIndex + 1) / vocabularyList.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={goHome}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
               <Book size={18} />
            </div>
            <h1 className="font-bold text-slate-800 text-lg hidden sm:block">LitEnglish Trainer</h1>
          </div>
          
          {appState === 'QUIZ' && (
             <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-500">
                  {currentIndex + 1} / {vocabularyList.length}
                </span>
                <button 
                  onClick={goHome}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <Home size={20} />
                </button>
             </div>
          )}
        </div>
        {appState === 'QUIZ' && (
          <div className="h-1 bg-slate-100 w-full">
            <div 
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full p-4 flex flex-col items-center justify-center">
        
        {appState === 'HOME' ? (
          <div className="w-full max-w-2xl animate-fade-in">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Vocabulary Master</h2>
              <p className="text-slate-500 text-lg">
                Master {vocabularyList.length} essential English words and phrases with their Lithuanian translations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* EN -> LT Mode */}
              <button 
                onClick={() => startQuiz(LearningMode.EN_TO_LT)}
                className="group relative bg-white p-8 rounded-2xl shadow-sm border-2 border-slate-100 hover:border-indigo-500 hover:shadow-md transition-all text-left overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <GraduationCap size={100} />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
                    <span className="font-bold text-xl">En</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">English to Lithuanian</h3>
                  <h4 className="text-md font-medium text-indigo-600 mb-2">Anglų į Lietuvių</h4>
                  <p className="text-slate-500 text-sm">See English, guess Lithuanian definition and translation.</p>
                </div>
              </button>

              {/* LT -> EN Mode */}
              <button 
                onClick={() => startQuiz(LearningMode.LT_TO_EN)}
                className="group relative bg-white p-8 rounded-2xl shadow-sm border-2 border-slate-100 hover:border-emerald-500 hover:shadow-md transition-all text-left overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <ArrowLeftRight size={100} />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-4">
                    <span className="font-bold text-xl">Lt</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">Lithuanian to English</h3>
                  <h4 className="text-md font-medium text-emerald-600 mb-2">Lietuvių į Anglų</h4>
                  <p className="text-slate-500 text-sm">See Lithuanian, guess English word and definition.</p>
                </div>
              </button>
            </div>
            
            <div className="mt-12 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-500 text-sm font-medium">
                <Book size={16} /> {vocabularyList.length} words in database
              </span>
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center gap-8 animate-fade-in py-4">
            
            {/* Flashcard Component */}
            <Flashcard 
              item={currentItem} 
              mode={learningMode} 
              onNext={handleNext}
            />

            {/* Controls */}
            <div className="flex items-center gap-6 w-full max-w-lg justify-center">
              <button 
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`p-4 rounded-full flex items-center justify-center transition-all ${
                  currentIndex === 0 
                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                    : 'bg-white text-slate-700 shadow-sm hover:bg-slate-50 border border-slate-200'
                }`}
                aria-label="Previous Word"
              >
                <ArrowLeft size={24} />
              </button>

              <button
                onClick={shuffleDeck}
                className="p-4 bg-white text-slate-700 shadow-sm hover:bg-slate-50 rounded-full border border-slate-200 transition-all"
                title="Shuffle Cards"
              >
                <RotateCcw size={20} />
              </button>

              <button 
                onClick={handleNext}
                disabled={currentIndex === vocabularyList.length - 1}
                className={`p-4 rounded-full flex items-center justify-center transition-all ${
                  currentIndex === vocabularyList.length - 1
                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                    : 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700 hover:shadow-lg transform active:scale-95'
                }`}
                aria-label="Next Word"
              >
                <ArrowRight size={24} />
              </button>
            </div>
          </div>
        )}
      </main>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;