import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function ResultsPage() {
  const { state, resetQuiz } = useGame();
  const navigate = useNavigate();
  const table = state.selectedTable;

  const handleRetry = () => {
    resetQuiz();
    navigate('/quiz');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased min-h-screen flex flex-col">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-[#2a2018] px-4 md:px-10 py-3 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="size-8 text-primary">
            <span className="material-symbols-outlined text-3xl">school</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white">UMNO</h2>
        </div>
        <div className="flex flex-1 justify-end gap-8 items-center">
          <button 
            onClick={() => navigate('/')}
            className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary hover:bg-orange-600 transition-colors text-white text-sm font-bold shadow-md shadow-orange-200 dark:shadow-none"
          >
            <span className="truncate">Выход</span>
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-start p-4 md:p-8 lg:p-12">
        <div className="w-full max-w-6xl flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              Повтори сейчас
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
              Посмотри, где ты ошибся, и попробуй снова! Ты молодец!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Results List */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {state.results.map((res, idx) => (
                <div 
                  key={idx}
                  className={`flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#2a2018] border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden ${
                    res.isCorrect 
                      ? 'border-slate-100 dark:border-slate-800' 
                      : 'border-red-100 dark:border-red-900/30'
                  }`}
                >
                  {!res.isCorrect && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-400"></div>}
                  
                  <div className={`flex items-center justify-center size-12 rounded-full shrink-0 ${
                    res.isCorrect ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 'bg-red-100 dark:bg-red-900/30 text-red-500'
                  }`}>
                    <span className="material-symbols-outlined text-[32px] filled">
                      {res.isCorrect ? 'check_circle' : 'cancel'}
                    </span>
                  </div>
                  
                  <div className="flex flex-col flex-1">
                    <h3 className={`text-xl font-bold text-slate-900 dark:text-white ${!res.isCorrect ? 'line-through decoration-red-400 decoration-2' : ''}`}>
                      {res.question}
                    </h3>
                    {res.isCorrect ? (
                      <p className="text-sm font-medium text-green-600 dark:text-green-400">Отлично! Всё верно.</p>
                    ) : (
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-sm font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded">Твой ответ: {res.userAnswer}</span>
                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">→ Правильно: <span className="font-bold text-slate-900 dark:text-white">{res.correctAnswer}</span></span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar Table - Only show if a specific table was selected */}
            {table ? (
              <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
                <div className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#2a2018] shadow-lg border border-slate-200 dark:border-slate-700">
                  <div className="relative h-32 bg-primary flex items-end p-6 overflow-hidden">
                    <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(255,255,255,0.8) 0%, transparent 20%), radial-gradient(circle at 90% 80%, rgba(255,255,255,0.8) 0%, transparent 20%)' }}></div>
                    <div className="relative z-10 flex flex-col w-full">
                      <h3 className="text-2xl font-black text-white">Таблица на {table}</h3>
                      <p className="text-orange-100 text-sm font-medium opacity-90">Запомни для следующего раза!</p>
                    </div>
                    <div className="absolute right-4 top-4 text-white opacity-20 rotate-12">
                      <span className="material-symbols-outlined text-[80px]">calculate</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 gap-y-2">
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                        <div key={num} className="flex items-center justify-center py-2 border-b border-dashed border-slate-200 dark:border-slate-700 last:border-0">
                          <span className="text-slate-900 dark:text-white font-bold text-lg">{table} × {num} = {table * num}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleRetry}
                  className="w-full bg-primary hover:bg-orange-600 text-white rounded-full py-4 text-xl font-bold shadow-lg shadow-orange-200 dark:shadow-none hover:translate-y-[-2px] hover:shadow-xl transition-all active:translate-y-[1px] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[28px]">replay</span>
                  Попробовать снова
                </button>
              </div>
            ) : (
              <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
                 <div className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#2a2018] shadow-lg border border-slate-200 dark:border-slate-700 p-8 text-center">
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">Случайные примеры</h3>
                    <p className="text-slate-500 dark:text-slate-400">Ты тренируешь всю таблицу умножения! Так держать!</p>
                 </div>
                 <button 
                  onClick={handleRetry}
                  className="w-full bg-primary hover:bg-orange-600 text-white rounded-full py-4 text-xl font-bold shadow-lg shadow-orange-200 dark:shadow-none hover:translate-y-[-2px] hover:shadow-xl transition-all active:translate-y-[1px] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[28px]">replay</span>
                  Попробовать снова
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-12 py-8 bg-white dark:bg-[#2a2018] border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 flex justify-center items-center">
          <p className="text-slate-400 text-sm font-medium">© UMNO 2026</p>
        </div>
      </footer>
    </div>
  );
}
