import { useCallback, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/AppShell';
import { ErrorBoundary } from './components/ErrorBoundary';
import { DashboardPage } from './pages/DashboardPage';
import { KnowledgePage } from './pages/KnowledgePage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { FlashcardPage } from './pages/FlashcardPage';
import { GameCenterPage } from './pages/GameCenterPage';
import { PracticePage } from './pages/PracticePage';
import { PathPage } from './pages/PathPage';
import { ToolsPage } from './pages/ToolsPage';
import { TutorPage } from './pages/TutorPage';
import { GuidePage } from './pages/GuidePage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const [calcOpen, setCalcOpen] = useState(false);
  const toggleCalc = useCallback(() => setCalcOpen((v) => !v), []);
  const openCalc = useCallback(() => setCalcOpen(true), []);
  const closeCalc = useCallback(() => setCalcOpen(false), []);

  return (
    <ErrorBoundary>
      <HashRouter>
        <AppProvider>
          <AppShell calcOpen={calcOpen} onToggleCalc={toggleCalc} onCloseCalc={closeCalc}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/knowledge" element={<KnowledgePage />} />
              <Route path="/bai/:topicId" element={<LessonDetailPage />} />
              <Route path="/flashcards" element={<FlashcardPage />} />
              <Route path="/games" element={<GameCenterPage />} />
              <Route path="/path" element={<PathPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/tools" element={<ToolsPage onOpenCalculator={openCalc} />} />
              <Route path="/tutor" element={<TutorPage />} />
              <Route path="/guide" element={<GuidePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppShell>
        </AppProvider>
      </HashRouter>
    </ErrorBoundary>
  );
}
