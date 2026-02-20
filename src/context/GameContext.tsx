import React, { createContext, useContext, useState, ReactNode } from 'react';

interface GameState {
  userName: string;
  selectedTable: number | null;
  difficulty: 'novice' | 'botanist' | 'pro' | null;
  score: number;
  totalQuestions: number;
  results: Array<{
    question: string;
    userAnswer: number;
    correctAnswer: number;
    isCorrect: boolean;
  }>;
}

interface GameContextType {
  state: GameState;
  setUserName: (name: string) => void;
  setSelectedTable: (table: number) => void;
  setDifficulty: (difficulty: 'novice' | 'botanist' | 'pro') => void;
  addResult: (result: { question: string; userAnswer: number; correctAnswer: number; isCorrect: boolean }) => void;
  resetGame: () => void;
  resetQuiz: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<GameState>({
    userName: '',
    selectedTable: null,
    difficulty: null,
    score: 0,
    totalQuestions: 8,
    results: [],
  });

  const setUserName = (name: string) => {
    setState((prev) => ({ ...prev, userName: name }));
  };

  const setSelectedTable = (table: number) => {
    setState((prev) => ({ ...prev, selectedTable: table }));
  };

  const setDifficulty = (difficulty: 'novice' | 'botanist' | 'pro') => {
    setState((prev) => ({ ...prev, difficulty }));
  };

  const addResult = (result: { question: string; userAnswer: number; correctAnswer: number; isCorrect: boolean }) => {
    setState((prev) => ({
      ...prev,
      results: [...prev.results, result],
      score: result.isCorrect ? prev.score + 1 : prev.score,
    }));
  };

  const resetGame = () => {
    setState({
      userName: '',
      selectedTable: null,
      difficulty: null,
      score: 0,
      totalQuestions: 10,
      results: [],
    });
  };

  const resetQuiz = () => {
    setState((prev) => ({
      ...prev,
      score: 0,
      results: [],
    }));
  };

  return (
    <GameContext.Provider
      value={{
        state,
        setUserName,
        setSelectedTable,
        setDifficulty,
        addResult,
        resetGame,
        resetQuiz,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
