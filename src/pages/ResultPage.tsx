import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function ResultPage() {
  const { state, resetQuiz } = useGame();
  const navigate = useNavigate();

  const handleContinue = () => {
    resetQuiz();
    if (state.difficulty === 'pro') {
      navigate('/difficulty');
    } else {
      navigate('/select-table');
    }
  };

  const handleRetry = () => {
    resetQuiz();
    navigate('/quiz');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-4 h-4 rounded-full bg-primary/30 transform rotate-45"></div>
        <div className="absolute top-40 right-20 w-6 h-6 rounded-md bg-yellow-400/40 transform -rotate-12"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 rounded-full bg-blue-400/30"></div>
        <div className="absolute top-1/3 left-10 w-8 h-8 text-primary/10">
          <span className="material-symbols-outlined text-4xl">star</span>
        </div>
        <div className="absolute bottom-20 right-10 w-5 h-5 rounded-full bg-green-400/30"></div>
        <div className="absolute top-10 left-1/2 w-2 h-2 rounded-full bg-primary"></div>
        <div className="absolute top-1/4 right-1/3 w-4 h-4 rounded-sm bg-purple-400/30 transform rotate-12"></div>
      </div>

      <header className="relative z-10 flex items-center justify-between border-b border-solid border-b-primary/10 px-6 py-4 md:px-10 bg-white/50 dark:bg-background-dark/50 backdrop-blur-sm">
        <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">school</span>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">UMNO</h2>
        </div>
        <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
          <nav className="flex items-center gap-6">
            <button onClick={() => navigate('/')} className="text-slate-900 dark:text-slate-100 text-sm font-medium hover:text-primary transition-colors cursor-pointer">Главная</button>
          </nav>
          <button onClick={() => navigate('/')} className="flex items-center gap-2 rounded-xl h-10 px-4 bg-white border border-slate-200 text-slate-900 text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700 cursor-pointer">
            <span className="material-symbols-outlined text-lg">logout</span>
            <span>Выход</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-3xl flex flex-col items-center gap-8 animate-fade-in-up">
          <div className="w-full bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden relative">
            <div className="relative bg-gradient-to-b from-primary/10 to-transparent pt-12 pb-8 flex flex-col items-center text-center px-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 text-sm font-bold mb-6">
                <span className="material-symbols-outlined text-lg">check_circle</span>
                Уровень пройден!
              </div>
              <div className="relative mb-6">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 rounded-full blur-2xl"></div>
                <div className="relative w-40 h-40 md:w-56 md:h-56 bg-contain bg-center bg-no-repeat flex items-center justify-center">
                   {/* Placeholder for trophy image if URL fails, using icon as fallback */}
                   <span className="material-symbols-outlined text-[120px] text-yellow-400 drop-shadow-lg">emoji_events</span>
                </div>
              </div>
              <h1 className="text-slate-900 dark:text-white text-3xl md:text-5xl font-extrabold tracking-tight mb-2">
                Молодец, {state.userName || 'Саша'}!
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-md">
                Ты отлично справился с заданиями. Так держать!
              </p>
            </div>

            <div className="px-6 md:px-12 pb-10">
              <div className="grid grid-cols-1 justify-center gap-4 mb-10 max-w-xs mx-auto">
                <div className="bg-background-light dark:bg-slate-700/50 rounded-xl p-5 flex flex-col items-center justify-center gap-1 border border-slate-100 dark:border-slate-600 transition-transform hover:-translate-y-1 duration-300">
                  <div className="p-2 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-full mb-1">
                    <span className="material-symbols-outlined text-2xl">check</span>
                  </div>
                  <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Правильно</span>
                  <span className="text-slate-900 dark:text-white text-2xl font-bold">{state.score}/{state.totalQuestions}</span>
                </div>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={handleContinue}
                  className="group relative w-full md:w-auto min-w-[280px] bg-primary hover:bg-orange-600 active:bg-orange-700 text-white text-lg font-bold py-4 px-10 rounded-xl shadow-lg shadow-orange-500/30 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>Продолжить</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>

              <div className="flex justify-center mt-6">
                <button 
                  onClick={handleRetry}
                  className="text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 text-sm font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">replay</span>
                  Попробовать снова
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full text-center pb-6">
        <p className="text-slate-400 dark:text-slate-600 text-sm font-medium">© UMNO 2026</p>
      </footer>
    </div>
  );
}
