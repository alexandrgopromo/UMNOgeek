import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function QuizPage() {
  const { state, addResult, resetQuiz } = useGame();
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Array<{ a: number; b: number; options: number[] }>>([]);

  const TOTAL_QUESTIONS = 8;

  useEffect(() => {
    if (!state.difficulty) {
      navigate('/difficulty');
      return;
    }
    resetQuiz();
    generateQuestions();
  }, [state.selectedTable, state.difficulty]);

  const generateQuestions = () => {
    const newQuestions = [];
    
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      let a, b;
      
      if (state.difficulty === 'pro') {
        // Pro: Random 2-9 * Random 2-9
        a = Math.floor(Math.random() * 8) + 2;
        b = Math.floor(Math.random() * 8) + 2;
      } else {
        // Novice/Botanist: Selected Table * Random 1-10 (or 1-5 for easier start?)
        // Let's stick to standard 1-10 for now, or maybe 2-9 to avoid trivial ones?
        // The prompt says "Novice - user selects number... quiz passes in the form of examples where the selected number is the first in the product"
        // "Botanist - user selects number... selected number can be both first and second"
        
        a = state.selectedTable || 2;
        b = Math.floor(Math.random() * 9) + 1; // 1-9 or 1-10? Let's do 1-10
        // Actually let's do 2-9 to be consistent with "multiplication table" usually excluding 1 and 10 in some contexts, but 1-10 is standard.
        b = Math.floor(Math.random() * 10) + 1;

        if (state.difficulty === 'botanist' && Math.random() > 0.5) {
          // Swap for Botanist
          const temp = a;
          a = b;
          b = temp;
        }
      }

      const correctAnswer = a * b;
      
      // Generate wrong options
      const options = new Set<number>();
      options.add(correctAnswer);
      
      while (options.size < 3) {
        let wrong = correctAnswer + (Math.floor(Math.random() * 10) - 5);
        if (wrong <= 0) wrong = correctAnswer + Math.floor(Math.random() * 5) + 1;
        if (wrong !== correctAnswer && wrong > 0) {
          options.add(wrong);
        }
      }
      
      newQuestions.push({
        a,
        b,
        options: Array.from(options).sort(() => Math.random() - 0.5),
      });
    }
    setQuestions(newQuestions);
  };

  const handleAnswer = (answer: number) => {
    const currentQ = questions[currentQuestionIndex];
    const isCorrect = answer === currentQ.a * currentQ.b;
    
    addResult({
      question: `${currentQ.a} × ${currentQ.b} = ${currentQ.a * currentQ.b}`,
      userAnswer: answer,
      correctAnswer: currentQ.a * currentQ.b,
      isCorrect,
    });

    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (questions.length > 0 && state.results.length === questions.length) {
      navigate('/finish');
    }
  }, [state.results, questions.length, navigate]);

  if (questions.length === 0) return <div>Loading...</div>;

  const currentQ = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / TOTAL_QUESTIONS) * 100;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="w-full max-w-4xl min-h-screen flex flex-col p-4 md:p-8">
        <header className="w-full flex items-center justify-between py-4 mb-8">
          <button 
            onClick={() => navigate('/')}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm hover:bg-primary/10 hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 group-hover:text-primary">
              arrow_back_ios_new
            </span>
            <span className="hidden sm:inline font-display font-bold text-slate-600 dark:text-slate-300 group-hover:text-primary">Выход</span>
          </button>
          
          <div className="flex-1 max-w-md mx-4 md:mx-12 flex flex-col gap-2">
            <div className="flex justify-between items-end px-1">
              <span className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Вопрос</span>
              <span className="text-lg font-extrabold text-primary">{currentQuestionIndex + 1} <span className="text-slate-400 dark:text-slate-600 font-semibold text-base">из {TOTAL_QUESTIONS}</span></span>
            </div>
            <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl mx-auto gap-10 md:gap-16">
          <div className="w-full flex justify-center mb-[-2rem] relative z-0 opacity-80">
            <div className="size-32 md:size-40 bg-gradient-to-tr from-orange-200 to-yellow-100 dark:from-slate-700 dark:to-slate-600 rounded-full blur-2xl absolute -top-10"></div>
          </div>
          
          <div className="relative z-10 w-full bg-white dark:bg-slate-800 rounded-3xl p-10 md:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-slate-100 dark:border-slate-700 flex flex-col items-center gap-2 text-center">
            <span className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Реши пример</span>
            <h1 className="font-display font-black text-6xl md:text-8xl tracking-tight text-slate-900 dark:text-white leading-none">
              {currentQ.a} <span className="text-primary mx-2">×</span> {currentQ.b} <span className="text-slate-300 dark:text-slate-600 mx-2">=</span> <span className="text-primary animate-pulse">?</span>
            </h1>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                className="group relative overflow-hidden bg-white dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-slate-700 active:bg-orange-100 dark:active:bg-slate-600 border-2 border-transparent hover:border-primary/30 active:border-primary rounded-2xl h-24 md:h-32 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex items-center justify-center cursor-pointer"
              >
                <span className="font-display font-black text-4xl md:text-5xl text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors">{opt}</span>
              </button>
            ))}
          </div>
        </main>

        <footer className="w-full py-6 flex justify-center opacity-40">
          <div className="flex gap-2">
            <div className={`size-2 rounded-full ${currentQuestionIndex % 3 === 0 ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
            <div className={`size-2 rounded-full ${currentQuestionIndex % 3 === 1 ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
            <div className={`size-2 rounded-full ${currentQuestionIndex % 3 === 2 ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
          </div>
        </footer>
      </div>
    </div>
  );
}
