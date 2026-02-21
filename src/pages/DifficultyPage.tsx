import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function DifficultyPage() {
  const { setDifficulty, setSelectedTable } = useGame();
  const navigate = useNavigate();

  const handleSelect = (level: 'novice' | 'botanist' | 'pro') => {
    setDifficulty(level);
    if (level === 'pro') {
      setSelectedTable(0); // Using 0 or null to indicate no specific table
      navigate('/quiz');
    } else {
      navigate('/select-table');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col text-slate-900 dark:text-slate-100 overflow-x-hidden selection:bg-primary selection:text-white relative">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-64 h-64 rounded-full bg-primary/10 blur-3xl"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-80 h-80 rounded-full bg-secondary-yellow/20 blur-3xl"></div>
        <div className="absolute top-[20%] right-[15%] w-40 h-40 rounded-full bg-secondary-green/10 blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full grow">
        <header className="flex items-center justify-between px-6 py-4 md:px-10 lg:px-20 border-b border-primary/10 bg-white/50 dark:bg-black/20 backdrop-blur-sm sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white shadow-lg">
              <span className="material-symbols-outlined">calculate</span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              UMNO
            </h1>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-10 lg:p-20 w-full max-w-7xl mx-auto">
          <div className="text-center mb-12 max-w-2xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Выбери <span className="text-primary">сложность</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium">
              Привет! Готов считать? Выбери свой уровень, чтобы начать игру.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {/* Novice */}
            <button 
              onClick={() => handleSelect('novice')}
              className="group relative flex flex-col items-center p-8 bg-white dark:bg-slate-800 border-2 border-transparent hover:border-secondary-green/50 rounded-2xl shadow-card hover:shadow-bouncy transition-all duration-300 bouncy-hover text-left md:text-center h-full cursor-pointer"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-secondary-green rounded-t-2xl"></div>
              <div className="w-24 h-24 mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-secondary-green group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-[48px]">potted_plant</span>
              </div>
              <h3 className="text-2xl font-black mb-2 text-slate-900 dark:text-white group-hover:text-secondary-green transition-colors">Новичок</h3>
              <div className="flex items-center gap-1 mb-4 justify-center">
                <span className="material-symbols-outlined text-secondary-green text-sm filled">star</span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-sm">star</span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-sm">star</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Учусь считать до 10. Самые простые примеры для старта.
              </p>
              <div className="mt-auto pt-6 w-full">
                <span className="block w-full py-3 px-4 rounded-xl bg-green-50 dark:bg-green-900/20 text-secondary-green font-bold text-sm group-hover:bg-secondary-green group-hover:text-white transition-colors">
                  Погнали!
                </span>
              </div>
            </button>

            {/* Botanist */}
            <button 
              onClick={() => handleSelect('botanist')}
              className="group relative flex flex-col items-center p-8 bg-white dark:bg-slate-800 border-2 border-transparent hover:border-secondary-yellow/50 rounded-2xl shadow-card hover:shadow-bouncy transition-all duration-300 bouncy-hover text-left md:text-center h-full cursor-pointer"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-secondary-yellow rounded-t-2xl"></div>
              <div className="w-24 h-24 mb-6 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-secondary-yellow group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-[48px]">school</span>
              </div>
              <h3 className="text-2xl font-black mb-2 text-slate-900 dark:text-white group-hover:text-secondary-yellow transition-colors">Ботаник</h3>
              <div className="flex items-center gap-1 mb-4 justify-center">
                <span className="material-symbols-outlined text-secondary-yellow text-sm filled">star</span>
                <span className="material-symbols-outlined text-secondary-yellow text-sm filled">star</span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-sm">star</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Таблица умножения. Для тех, кто уже знает основы.
              </p>
              <div className="mt-auto pt-6 w-full">
                <span className="block w-full py-3 px-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 text-secondary-yellow font-bold text-sm group-hover:bg-secondary-yellow group-hover:text-white transition-colors">
                  Начать
                </span>
              </div>
            </button>

            {/* Pro */}
            <button 
              onClick={() => handleSelect('pro')}
              className="group relative flex flex-col items-center p-8 bg-white dark:bg-slate-800 border-2 border-transparent hover:border-primary/50 rounded-2xl shadow-card hover:shadow-bouncy transition-all duration-300 bouncy-hover text-left md:text-center h-full ring-2 ring-primary/10 ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark cursor-pointer"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-primary rounded-t-2xl"></div>
              <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Pro</div>
              <div className="w-24 h-24 mb-6 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-[48px]">emoji_events</span>
              </div>
              <h3 className="text-2xl font-black mb-2 text-slate-900 dark:text-white group-hover:text-primary transition-colors">Я всё знаю!</h3>
              <div className="flex items-center gap-1 mb-4 justify-center">
                <span className="material-symbols-outlined text-primary text-sm filled">star</span>
                <span className="material-symbols-outlined text-primary text-sm filled">star</span>
                <span className="material-symbols-outlined text-primary text-sm filled">star</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Сложные примеры на время. Только для настоящих профи!
              </p>
              <div className="mt-auto pt-6 w-full">
                <span className="block w-full py-3 px-4 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-primary font-bold text-sm group-hover:bg-primary group-hover:text-white transition-colors">
                  В бой!
                </span>
              </div>
            </button>
          </div>

          <div className="mt-12 w-full flex justify-start md:justify-center">
            <button 
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition-colors shadow-sm border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
              <span>Назад</span>
            </button>
          </div>
        </main>

        <footer className="py-8 text-center px-4">
          <p className="text-xs text-slate-400">© UMNO 2026</p>
        </footer>
      </div>
    </div>
  );
}
