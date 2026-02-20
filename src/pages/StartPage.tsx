import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function StartPage() {
  const [name, setName] = useState('');
  const { setUserName } = useGame();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setUserName(name);
      navigate('/select-table');
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden">
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 pointer-events-auto">
          <span className="material-symbols-outlined text-primary">calculate</span>
          <span className="text-slate-900 dark:text-white font-bold tracking-tight">UMNO</span>
        </div>
      </nav>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 -z-20"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-[10%] w-32 h-32 bg-accent-blue/20 rounded-full blur-3xl animate-float -z-10"></div>
      <div className="absolute bottom-20 right-[10%] w-48 h-48 bg-primary/20 rounded-full blur-3xl animate-float-delayed -z-10"></div>
      <div className="absolute top-1/2 left-[80%] w-24 h-24 bg-accent-purple/20 rounded-full blur-2xl animate-float-slow -z-10"></div>
      
      <span className="absolute top-[20%] left-[15%] text-accent-blue/40 material-symbols-outlined text-6xl animate-float rotate-12 select-none -z-10">star</span>
      <span className="absolute bottom-[25%] right-[20%] text-primary/30 material-symbols-outlined text-5xl animate-float-delayed -rotate-12 select-none -z-10">school</span>
      <span className="absolute top-[30%] right-[10%] text-accent-purple/40 material-symbols-outlined text-4xl animate-float-slow rotate-45 select-none -z-10">bolt</span>
      <span className="absolute bottom-[15%] left-[20%] text-orange-300/50 material-symbols-outlined text-7xl animate-float -rotate-6 select-none -z-10">emoji_events</span>

      <main className="w-full max-w-lg relative z-10 flex flex-col items-center">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-card border-4 border-white dark:border-slate-700 p-8 md:p-12 text-center transition-all duration-300 transform hover:scale-[1.01] w-full">
          <div className="mb-8 relative inline-block">
            <div className="absolute -top-6 -right-6 text-accent-blue transform rotate-12">
              <span className="material-symbols-outlined text-5xl animate-bounce">verified</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-primary tracking-tight playful-title select-none">
              <span className="text-primary">UMNO</span>
            </h1>
          </div>
          
          <p className="text-slate-600 dark:text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-10 px-4">
            Привет! 👋 <br/> Давай учить таблицу умножения вместе!
          </p>

          <form className="space-y-6 flex flex-col items-center w-full" onSubmit={handleSubmit}>
            <div className="w-full relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-primary/50 text-2xl group-focus-within:text-primary transition-colors">face</span>
              </div>
              <input 
                className="w-full h-16 pl-14 pr-6 rounded-2xl border-2 border-slate-100 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 text-xl font-bold shadow-input focus:border-primary focus:ring-4 focus:ring-primary/20 focus:outline-none transition-all" 
                placeholder="Твоё имя" 
                required 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <button type="submit" className="btn-press group relative w-full h-20 mt-4 bg-primary hover:bg-primary-hover text-white rounded-2xl shadow-bouncy transition-all duration-200 flex items-center justify-center overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors"></div>
              <span className="text-2xl font-extrabold tracking-wide uppercase flex items-center gap-3 relative z-10">
                Я готов
                <span className="material-symbols-outlined text-3xl group-hover:translate-x-1 transition-transform">rocket_launch</span>
              </span>
            </button>
          </form>
        </div>
        
        <div className="mt-6 text-slate-400 dark:text-slate-500 text-sm font-medium">
          © UMNO 2026
        </div>
        
        <div className="hidden md:block absolute -right-32 bottom-0 w-40 h-40 transform rotate-6 animate-float-delayed pointer-events-none">
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-accent-purple to-accent-blue opacity-20 blur-xl"></div>
        </div>
      </main>
    </div>
  );
}
