import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

const tables = [
  { num: 2, color: 'bg-[#FF6B6B]', shadow: 'shadow-[0_8px_0_#c92a2a]', hover: 'hover:bg-[#ff5252]', icon: 'sentiment_satisfied' },
  { num: 3, color: 'bg-[#4ECDC4]', shadow: 'shadow-[0_8px_0_#29a19c]', hover: 'hover:bg-[#3dbdb5]', icon: 'star' },
  { num: 4, color: 'bg-[#FFCC5C]', shadow: 'shadow-[0_8px_0_#d4a01c]', hover: 'hover:bg-[#ffc13b]', icon: 'pets', text: 'text-slate-800' },
  { num: 5, color: 'bg-[#45B7D1]', shadow: 'shadow-[0_8px_0_#2a8fa5]', hover: 'hover:bg-[#36a9c4]', icon: 'rocket_launch' },
  { num: 6, color: 'bg-[#96CEB4]', shadow: 'shadow-[0_8px_0_#6ca88d]', hover: 'hover:bg-[#85c2a5]', icon: 'eco', text: 'text-slate-800' },
  { num: 7, color: 'bg-[#D4A5A5]', shadow: 'shadow-[0_8px_0_#a87676]', hover: 'hover:bg-[#c79494]', icon: 'favorite' },
  { num: 8, color: 'bg-[#9B59B6]', shadow: 'shadow-[0_8px_0_#71388a]', hover: 'hover:bg-[#8e44ad]', icon: 'wb_sunny' },
  { num: 9, color: 'bg-[#ec8013]', shadow: 'shadow-[0_8px_0_#b5620e]', hover: 'hover:bg-[#db7510]', icon: 'trophy' },
];

export default function TableSelectionPage() {
  const { state, setSelectedTable } = useGame();
  const navigate = useNavigate();

  const handleSelect = (num: number) => {
    setSelectedTable(num);
    navigate('/quiz');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f3ede7] dark:border-b-neutral-800 px-6 py-4 md:px-10">
        <div className="flex items-center gap-4 text-[#1b140d] dark:text-white">
          <div className="size-8 text-primary">
            <span className="material-symbols-outlined text-3xl">school</span>
          </div>
          <h2 className="text-[#1b140d] dark:text-white text-xl md:text-2xl font-extrabold leading-tight tracking-tight">UMNO</h2>
        </div>
        <div className="flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{state.userName || 'Гость'}</span>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 rounded-xl h-10 px-4 bg-white border border-slate-200 text-slate-900 text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">logout</span>
              <span className="hidden sm:inline">Выход</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12">
        <div className="max-w-5xl w-full flex flex-col gap-8 md:gap-12">
          <div className="text-center flex flex-col gap-3 animate-fade-in-up">
            <div className="inline-flex items-center justify-center mx-auto bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-2">
              <span className="material-symbols-outlined text-sm mr-2">bolt</span>
              Тренировка
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
              Выбери число для тренировки!
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-medium max-w-xl mx-auto mt-2">
              Выбери цифру, чтобы начать увлекательное путешествие в мир умножения!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 p-2">
            {tables.map((t) => (
              <button
                key={t.num}
                onClick={() => handleSelect(t.num)}
                className={`group relative flex flex-col items-center justify-center h-40 md:h-56 w-full rounded-2xl md:rounded-3xl ${t.color} ${t.text || 'text-white'} ${t.shadow} active:shadow-none active:translate-y-[8px] transition-all duration-150 ${t.hover} overflow-hidden cursor-pointer`}
              >
                {/* Patterns/Decorations based on number - simplified for React */}
                <div className="absolute inset-0 opacity-10 bg-white/20"></div>
                
                <span className="relative z-10 text-6xl md:text-8xl font-black drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                  {t.num}
                </span>
                <div className={`absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${t.text || 'text-white'}`}>
                  <span className="material-symbols-outlined text-3xl">{t.icon}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="w-full flex justify-center mt-4">
            <button 
              onClick={() => navigate('/difficulty')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition-colors shadow-sm border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
              <span>Назад</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="mt-auto bg-[#fcfaf8] dark:bg-[#221910] border-t border-[#f3ede7] dark:border-neutral-800 py-6 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">© UMNO 2026</p>
      </footer>
    </div>
  );
}
