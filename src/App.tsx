import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import StartPage from './pages/StartPage';
import TableSelectionPage from './pages/TableSelectionPage';
import DifficultyPage from './pages/DifficultyPage';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import ResultsPage from './pages/ResultsPage';
import FinishPage from './pages/FinishPage';

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StartPage />} />
          <Route path="/select-table" element={<TableSelectionPage />} />
          <Route path="/difficulty" element={<DifficultyPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/finish" element={<FinishPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}
