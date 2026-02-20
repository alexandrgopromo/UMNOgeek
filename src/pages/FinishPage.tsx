import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function FinishPage() {
  const { state } = useGame();
  const navigate = useNavigate();

  useEffect(() => {
    // If no results, probably refreshed or accessed directly, go to start
    if (state.results.length === 0) {
      navigate('/');
      return;
    }

    const isPerfect = state.results.every(r => r.isCorrect);
    
    if (isPerfect) {
      navigate('/result');
    } else {
      navigate('/results');
    }
  }, [state.results, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <span className="material-symbols-outlined text-6xl text-primary animate-spin">settings</span>
        <p className="text-slate-500 font-bold">Checking results...</p>
      </div>
    </div>
  );
}
